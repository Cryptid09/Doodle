/**
 * Line boil: every `.ink` path is resampled into three slightly different
 * wobbly versions, and the page flips between them like hand-drawn animation.
 */
const FRAMES = 3;
const FRAME_MS = 150;
const STEP = 4.5;
const AMP = 1.5;

type Noise = (x: number, y: number) => number;

/** Smooth value noise in the range -1..1. */
function makeNoise(seed: number): Noise {
  const hash = (x: number, y: number) => {
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177);
    h = Math.imul(h ^ (h >>> 13), 1103515245);
    return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1;
  };
  const ease = (t: number) => t * t * (3 - 2 * t);
  return (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const u = ease(x - xi);
    const v = ease(y - yi);
    const top = hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u;
    const bottom = hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u;
    return top * (1 - v) + bottom * v;
  };
}

const FIELDS = Array.from({ length: FRAMES }, (_, i) => ({ x: makeNoise(11 + i * 7), y: makeNoise(97 + i * 13) }));

const cache = new Map<string, string[]>();

/** Distances along a stroke to sample. Crisp strokes also hit every authored point, so tips stay sharp. */
function stopsAlong(part: string, probe: SVGPathElement, unit: number, crisp: boolean): number[] {
  const length = probe.getTotalLength();
  const step = (crisp ? STEP / 3 : STEP) * unit;
  const marks = [0, length];
  if (crisp) {
    const prefix = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    let d = '';
    for (const command of part.match(/[A-Y][^A-Z]*/g) ?? []) {
      d += command;
      prefix.setAttribute('d', d);
      marks.push(prefix.getTotalLength());
    }
  }
  marks.sort((a, b) => a - b);
  const stops = [0];
  for (let m = 1; m < marks.length; m++) {
    const gap = marks[m] - marks[m - 1];
    if (gap < 0.01) continue;
    const count = Math.max(crisp ? 1 : 2, Math.ceil(gap / step));
    for (let i = 1; i <= count; i++) stops.push(marks[m - 1] + (gap * i) / count);
  }
  return stops;
}

function wobble(d: string, unit: number, crisp: boolean): string[] {
  const key = `${unit}|${crisp}|${d}`;
  const known = cache.get(key);
  if (known) return known;
  const out = Array.from({ length: FRAMES }, () => '');
  // Paths are authored with absolute M commands, so each M starts a new stroke.
  for (const part of d.split(/(?=M)/)) {
    if (!part.trim()) continue;
    const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    probe.setAttribute('d', part);
    const closed = /z\s*$/i.test(part);
    stopsAlong(part, probe, unit, crisp).forEach((stop, i) => {
      const p = probe.getPointAtLength(stop);
      const nx = p.x / unit / 34;
      const ny = p.y / unit / 34;
      FIELDS.forEach((field, f) => {
        const x = p.x + field.x(nx, ny) * AMP * unit;
        const y = p.y + field.y(nx, ny) * AMP * unit;
        out[f] += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      });
    });
    if (closed) FIELDS.forEach((_, f) => (out[f] += 'Z'));
  }
  cache.set(key, out);
  return out;
}

export function startBoil(root: ParentNode): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const drawings = [...root.querySelectorAll<SVGSVGElement>('svg.drawing')].map((svg) => ({
    svg,
    visible: false,
    paths: [...svg.querySelectorAll<SVGPathElement>('path.ink')].map((el) => {
      const base = el.getAttribute('d') ?? '';
      // data-unit: how many local units make one drawing unit, for scaled groups.
      const unit = Number(el.closest<SVGElement>('[data-unit]')?.dataset.unit ?? 1);
      return { el, base, frames: wobble(base, unit, el.classList.contains('crisp')) };
    }),
  }));

  const show = (paths: (typeof drawings)[number]['paths'], frame: number) => {
    for (const { el, frames } of paths) el.setAttribute('d', frames[frame]);
  };
  drawings.forEach((d) => show(d.paths, 0));

  // React may already have given a path a new shape. Only undo our own frames.
  const restore = () => {
    for (const { el, base, frames } of drawings.flatMap((d) => d.paths)) {
      if (frames.includes(el.getAttribute('d') ?? '')) el.setAttribute('d', base);
    }
  };
  if (reduced) return restore;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const drawing = drawings.find((d) => d.svg === entry.target);
      if (drawing) drawing.visible = entry.isIntersecting;
    }
  });
  drawings.forEach((d) => observer.observe(d.svg));

  let frame = 0;
  const timer = window.setInterval(() => {
    if (document.hidden) return;
    frame = (frame + 1) % FRAMES;
    for (const d of drawings) if (d.visible) show(d.paths, frame);
  }, FRAME_MS);

  return () => {
    window.clearInterval(timer);
    observer.disconnect();
    restore();
  };
}
