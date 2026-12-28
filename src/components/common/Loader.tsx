import { useEffect, useRef, useState } from 'react';
import { Ink } from '../art/Ink';
import { startBoil } from '../../lib/boil';

/** Pixel grid for the "deal with it" sunglasses (1 = ink, 2 = white glint). */
const SHADES_ROWS = [
  '111111111111111111111111111111',
  '000011212111111000112121111110',
  '000001121211110000011212111100',
  '000000112111100000001121111000',
  '000000011111000000000111110000',
];

const PX = 5.0;
const SHADES_X = 116;
const SHADES_Y = 139;

const SEGMENT_COUNT = 10;
const SEG_START = 12;
const SEG_W = 25.1;
const SEG_GAP = 5;
const SEG_STEP = SEG_W + SEG_GAP;
const BAR_TOP = 46;
const BAR_H = 26;

/** Hand-drawn pill paths for the 10 progress blocks; outer two hug the capsule ends. */
function segmentPath(index: number): string {
  const x = SEG_START + index * SEG_STEP;
  const r = x + SEG_W;
  const t = BAR_TOP;
  const b = BAR_TOP + BAR_H;
  if (index === 0) {
    return `M${x + 12} ${t}L${r - 4} ${t}C${r} ${t} ${r} ${t + 4} ${r} ${t + 5}L${r} ${b - 5}C${r} ${b - 4} ${r} ${b} ${r - 4} ${b}L${x + 12} ${b}C${x + 3} ${b} ${x} ${t + BAR_H / 2 + 6} ${x} ${t + BAR_H / 2}C${x} ${t + BAR_H / 2 - 6} ${x + 3} ${t} ${x + 12} ${t}Z`;
  }
  if (index === SEGMENT_COUNT - 1) {
    return `M${x + 4} ${t}L${r - 12} ${t}C${r - 3} ${t} ${r} ${t + BAR_H / 2 - 6} ${r} ${t + BAR_H / 2}C${r} ${t + BAR_H / 2 + 6} ${r - 3} ${b} ${r - 12} ${b}L${x + 4} ${b}C${x} ${b} ${x} ${b - 4} ${x} ${b - 5}L${x} ${t + 5}C${x} ${t + 4} ${x} ${t} ${x + 4} ${t}Z`;
  }
  const c = 4.5;
  return `M${x + c} ${t}L${r - c} ${t}C${r} ${t} ${r} ${t + c} ${r} ${t + c}L${r} ${b - c}C${r} ${b} ${r - c} ${b} ${r - c} ${b}L${x + c} ${b}C${x} ${b} ${x} ${b - c} ${x} ${b - c}L${x} ${t + c}C${x} ${t} ${x + c} ${t} ${x + c} ${t}Z`;
}

const SEGMENTS = Array.from({ length: SEGMENT_COUNT }, (_, i) => segmentPath(i));

interface LoaderProps {
  onDone: () => void;
}

export function Loader({ onDone }: LoaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const doneRef = useRef(onDone);
  const dismissTimer = useRef(0);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);

  // Keep the doodle strokes wobbling while the loader is on screen.
  useEffect(() => {
    if (!ref.current) return;
    return startBoil(ref.current);
  }, []);

  // Lock page scroll while the overlay covers the viewport.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Progress through the 10 hand-drawn blocks, waiting for page/font readiness.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    let ready = document.readyState === 'complete';
    let fontsReady = !('fonts' in document);
    let current = 0;
    let exitTimer = 0;
    let finishTimer = 0;

    const markPageReady = () => {
      ready = true;
    };
    if (!ready) window.addEventListener('load', markPageReady, { once: true });

    if (!fontsReady) {
      document.fonts.ready.then(() => {
        fontsReady = true;
      });
    }

    // Never stall forever if a resource hangs.
    const maxReadyTimer = window.setTimeout(() => {
      ready = true;
      fontsReady = true;
    }, 3800);

    const startExit = () => {
      if (cancelled) return;
      setExiting(true);
      finishTimer = window.setTimeout(() => {
        if (!cancelled) doneRef.current();
      }, reduced ? 160 : 420);
    };

    const tick = () => {
      if (cancelled) return;
      const canFinish = ready && fontsReady;
      const cap = canFinish ? SEGMENT_COUNT : 8;
      if (current < cap) {
        current += 1;
        setStep(current);
      }
      if (current >= SEGMENT_COUNT) {
        exitTimer = window.setTimeout(startExit, reduced ? 240 : 750);
        return;
      }
      // Slight organic rhythm like a playful hand-drawn loader.
      const delay = reduced ? 70 : current === 5 ? 360 : current >= 8 ? 260 : 210 + (current % 3) * 45;
      exitTimer = window.setTimeout(tick, delay);
    };

    exitTimer = window.setTimeout(tick, reduced ? 60 : 200);

    return () => {
      cancelled = true;
      window.removeEventListener('load', markPageReady);
      window.clearTimeout(maxReadyTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  const dismiss = () => {
    if (exiting) return;
    setStep(SEGMENT_COUNT);
    setExiting(true);
    window.clearTimeout(dismissTimer.current);
    dismissTimer.current = window.setTimeout(() => doneRef.current(), 220);
  };

  useEffect(() => () => window.clearTimeout(dismissTimer.current), []);

  const percent = step * 10;
  const ready = step >= SEGMENT_COUNT;
  // Place % right after the active block (matching the reference), switching to
  // reversed ink over the final blocks once the capsule runs out of white space.
  const crowded = step >= 8;
  const pctX = crowded ? 302 : SEG_START + step * SEG_STEP + (step === 0 ? 8 : 4);
  const pctAnchor = crowded ? 'end' : 'start';

  return (
    <div
      ref={ref}
      className={`loader${ready ? ' is-ready' : ''}${exiting ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={ready ? 'Ready' : `Loading ${percent}%`}
      onClick={dismiss}
      onKeyDown={(e) => {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') dismiss();
      }}
      tabIndex={0}
    >
      <div className="loader-stage">
        <svg className="drawing loader-guy" viewBox="0 0 360 315" aria-hidden="true">
          <g className="guy-body">
            {/* Back right rock-on arm */}
            <g className="guy-arm guy-arm-right">
              <Ink w={7} d="M250 128L250 76" />
              <Ink w={4} fill="ink" d="M241 72C241 64 259 64 259 72C259 80 241 80 241 72Z" />
              <Ink w={6.5} d="M245 68L239 48M255 68L261 48" />
            </g>

            {/* Body silhouette */}
            <Ink
              w={7.5}
              fill="paper"
              d="M66 302C64 226 78 158 134 134C178 115 248 118 282 140C298 150 296 168 272 174C254 178 232 180 220 182C240 218 250 258 256 302"
            />
            {/* Flat deadpan mouth line */}
            <Ink w={7} d="M168 184C198 183 240 179 272 174" />

            {/* Crisp 8-bit "Deal With It" sunglasses (not boiled, for pixel contrast) */}
            <g className="guy-shades">
              {SHADES_ROWS.map((row, y) =>
                [...row].map((cell, x) => {
                  if (cell === '0') return null;
                  const isGlint = cell === '2';
                  return (
                    <rect
                      key={`${x}-${y}`}
                      x={SHADES_X + x * PX}
                      y={SHADES_Y + y * PX}
                      width={PX + 0.35}
                      height={PX + 0.35}
                      fill={isGlint ? 'var(--card)' : 'var(--ink)'}
                    />
                  );
                }),
              )}
            </g>

            {/* Front left rock-on arm overlapping body and left temple */}
            <g className="guy-arm guy-arm-left">
              <Ink w={7} d="M132 226C125 196 118 156 115 114" />
              <Ink w={4} fill="ink" d="M106 108C106 100 124 100 124 108C124 116 106 116 106 108Z" />
              <Ink w={6.5} d="M110 104L100 86M120 104L126 82" />
            </g>
          </g>
        </svg>

        <p className="loader-hype">{ready ? "LET'S GOOOOO!" : 'LOADING IN...'}</p>

        <svg className="drawing loader-bar" viewBox="0 0 320 92" aria-hidden="true">
          <text className="loader-label" x="306" y="32" textAnchor="end">
            {ready ? 'ready!' : 'loading...'}
          </text>

          {/* Hand-drawn capsule outline */}
          <Ink
            w={3.2}
            fill="paper"
            d="M24 40L296 40C308 40 314 48 314 59C314 70 308 78 296 78L24 78C12 78 6 70 6 59C6 48 12 40 24 40Z"
          />

          {/* Discrete rounded ink blocks filling the capsule */}
          {SEGMENTS.slice(0, step).map((d, i) => (
            <path key={i} className="loader-seg" d={d} />
          ))}

          {/* Percentage readout following the active fill inside the bar */}
          <text
            className={`loader-pct${crowded ? ' is-over' : ''}`}
            x={pctX}
            y="64.5"
            textAnchor={pctAnchor}
          >
            {percent}%
          </text>
        </svg>
      </div>
    </div>
  );
}
