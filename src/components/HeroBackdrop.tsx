/**
 * The hero's background: faint flowing lines, like contours, with one line in
 * the accent colour. The pattern repeats every PERIOD units and is drawn two
 * periods wide, so it can drift sideways for ever without a visible seam.
 */
const PERIOD = 1200;
const HEIGHT = 800;
const LINES = 30;
const STEP = 30;

function linePath(index: number): string {
  const base = ((index + 0.5) / LINES) * HEIGHT;
  const phase = index * 0.21;
  const points: string[] = [];
  for (let x = 0; x <= PERIOD * 2; x += STEP) {
    const t = (x / PERIOD) * Math.PI * 2;
    const y =
      base +
      Math.sin(t + phase) * 16 +
      Math.sin(t * 2 - phase * 1.7) * 7 +
      Math.sin(t * 3 + phase * 0.6) * 3;
    points.push(`${x} ${y.toFixed(1)}`);
  }
  return `M ${points.join(" L ")}`;
}

function accentPath(): string {
  const points: string[] = [];
  for (let x = 0; x <= PERIOD * 2; x += STEP) {
    const t = (x / PERIOD) * Math.PI * 2;
    const y = HEIGHT * 0.6 + Math.sin(t + 2.4) * 18 + Math.sin(t * 2 + 0.5) * 8;
    points.push(`${x} ${y.toFixed(1)}`);
  }
  return `M ${points.join(" L ")}`;
}

const LINE_PATHS = Array.from({ length: LINES }, (_, i) => linePath(i));
const ACCENT_PATH = accentPath();

export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox={`0 0 ${PERIOD * 2} ${HEIGHT}`}
        preserveAspectRatio="none"
        fill="none"
        className="hero-backdrop h-full w-[200%] max-w-none md:w-[200%]"
      >
        <g stroke="var(--ink)" strokeOpacity="0.09" strokeWidth="1">
          {LINE_PATHS.map((d) => (
            <path key={d.slice(0, 40)} d={d} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        <path
          d={ACCENT_PATH}
          className="hidden lg:block"
          stroke="var(--accent)"
          strokeOpacity="0.75"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
