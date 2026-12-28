/** Slanted pen hatching inside an ellipse, used for shadows on the ground. */
export function hatchOval(cx: number, cy: number, rx: number, ry: number, gap = 8, slant = 0.7): string {
  let d = '';
  const reach = rx + slant * ry;
  for (let k = -reach + gap / 2, n = 1; k < reach; k += gap, n++) {
    // Solve the line x = k - slant*y against the ellipse.
    const a = (slant * slant) / (rx * rx) + 1 / (ry * ry);
    const b = (-2 * k * slant) / (rx * rx);
    const c = (k * k) / (rx * rx) - 1;
    const disc = b * b - 4 * a * c;
    if (disc <= 0) continue;
    const rag = Math.sin(n * 12.9) * 2;
    const y1 = (-b - Math.sqrt(disc)) / (2 * a) + rag;
    const y2 = (-b + Math.sqrt(disc)) / (2 * a) - rag;
    if (y2 - y1 < 3) continue;
    d += `M${(cx + k - slant * y2).toFixed(1)} ${(cy + y2).toFixed(1)}L${(cx + k - slant * y1).toFixed(1)} ${(cy + y1).toFixed(1)}`;
  }
  return d;
}
