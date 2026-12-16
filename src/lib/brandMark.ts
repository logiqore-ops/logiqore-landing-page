/**
 * The LQ monogram, drawn once. Traced from the brand identity sheet
 * ("Enterprise AI & IT" version): an L with a slanted top, beside a
 * rounded-square Q whose tail runs down to the right through a gap in its
 * corner. The flat logo, the favicon and the 3D hero object all use these
 * numbers.
 */
export type Point = [number, number];

export const MARK_VIEW = { w: 106, h: 100 };

/** Thickness of every stroke in the mark. */
export const MARK_STROKE = 14;

export const MARK_L: Point[] = [
  [0, 0], [14, 14], [14, 73], [61.5, 73], [75.5, 87], [0, 87],
];

export const MARK_TAIL: Point[] = [
  [60, 51], [66.8, 51], [105.8, 90], [95.9, 99.9], [61, 65], [60, 65],
];

/** Centre line of the Q's body: bottom bar, round three corners, and the bent end. */
function qCentreLine(): Point[] {
  const line: Point[] = [[61, 58], [38.5, 58]];
  const corner = (cx: number, cy: number, from: number, to: number) => {
    for (let i = 1; i <= 10; i += 1) {
      const angle = ((from + ((to - from) * i) / 10) * Math.PI) / 180;
      line.push([cx + 9 * Math.cos(angle), cy + 9 * Math.sin(angle)]);
    }
  };
  corner(38.5, 49, 90, 180);
  line.push([29.5, 16]);
  corner(38.5, 16, 180, 270);
  line.push([85.5, 7]);
  corner(85.5, 16, 270, 360);
  line.push([94.5, 50]);
  // Bend toward the tail, ending square to it.
  for (let i = 1; i <= 8; i += 1) {
    const t = i / 8;
    const u = 1 - t;
    line.push([
      u * u * 94.5 + 2 * u * t * 94.5 + t * t * 90.5,
      u * u * 50 + 2 * u * t * 56.7 + t * t * 60.7,
    ]);
  }
  line.push([87.35, 63.85]);
  return line;
}

/** Outline of the Q's body: the centre line widened to the stroke thickness. */
export function qOutline(): Point[] {
  const line = qCentreLine();
  const half = MARK_STROKE / 2;
  const left: Point[] = [];
  const right: Point[] = [];
  line.forEach(([x, y], i) => {
    const [ax, ay] = line[Math.max(i - 1, 0)];
    const [bx, by] = line[Math.min(i + 1, line.length - 1)];
    const length = Math.hypot(bx - ax, by - ay) || 1;
    const nx = -(by - ay) / length;
    const ny = (bx - ax) / length;
    left.push([x + nx * half, y + ny * half]);
    right.push([x - nx * half, y - ny * half]);
  });
  return [...left, ...right.reverse()];
}

export const toPath = (points: Point[]) =>
  `M ${points.map(([x, y]) => `${+x.toFixed(2)} ${+y.toFixed(2)}`).join(" L ")} Z`;
