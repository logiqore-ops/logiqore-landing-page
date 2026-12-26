/** Technical drawings in ink and one gold accent. They take the text colour. */

const LAYERS = ["Interface", "Application", "Reasoning", "Data", "Infrastructure"] as const;

/** A system taken apart into its layers, drawn like an architect's exploded view. */
export function StackDrawing({
  highlight = "Reasoning",
  className = "",
}: {
  highlight?: (typeof LAYERS)[number];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 560 440"
      role="img"
      aria-label={`The layers of a software system, from top to bottom: ${LAYERS.join(", ")}.`}
      className={className}
    >
      {LAYERS.map((name, i) => ({ name, y: 12 + i * 74 }))
        .reverse()
        .map(({ name, y }) => {
          const gold = name === highlight;
          return (
            <g key={name} stroke={gold ? "var(--gold)" : "currentColor"} strokeWidth="1.5" strokeLinejoin="round">
              <path
                d={`M20 ${y + 56}v11l185 56 185-56v-11`}
                fill={gold ? "var(--gold)" : "var(--surface)"}
              />
              <path
                d={`M205 ${y} 390 ${y + 56} 205 ${y + 112} 20 ${y + 56}Z`}
                fill={gold ? "var(--gold)" : "var(--surface)"}
              />
              <path d={`M390 ${y + 60}H430`} />
              <text x="440" y={y + 66} fill="currentColor" stroke="none" fontSize="17">
                {name}
              </text>
            </g>
          );
        })}
    </svg>
  );
}

/**
 * A made-up interface with no words in it, so it can't be mistaken for a real
 * product.
 */
export function ScreenDrawing({ className = "" }: { className?: string }) {
  const bar = (x: number, y: number, w: number, strong = false) => (
    <rect
      key={`${x}-${y}`}
      x={x}
      y={y}
      width={w}
      height={strong ? 12 : 7}
      fill="currentColor"
      opacity={strong ? 1 : 0.35}
      stroke="none"
    />
  );

  return (
    <svg
      viewBox="0 0 560 372"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <rect x="1" y="1" width="558" height="370" fill="var(--surface)" />
      <path d="M1 41H559M132 41V371" />
      {[24, 42, 60].map((x) => (
        <circle key={x} cx={x} cy="21" r="4.5" />
      ))}
      <rect x="1" y="41" width="131" height="330" fill="currentColor" stroke="none" />
      {[72, 104, 136, 168].map((y, i) => (
        <rect
          key={y}
          x="24"
          y={y}
          width={[72, 58, 80, 50][i]}
          height="7"
          fill={i === 1 ? "var(--gold)" : "var(--surface)"}
          opacity={i === 1 ? 1 : 0.6}
          stroke="none"
        />
      ))}
      {[bar(160, 68, 170, true), bar(160, 92, 250)]}
      <rect x="160" y="124" width="240" height="220" />
      <rect x="420" y="124" width="112" height="100" fill="var(--gold)" stroke="none" />
      <rect x="420" y="244" width="112" height="100" />
      <path d="M160 168H400M160 212H400M160 256H400M160 300H400" opacity="0.35" />
      {[142, 186, 230, 274, 318].flatMap((y, i) => [bar(176, y, [96, 74, 110, 66, 88][i]), bar(340, y, 44)])}
      <g stroke="none" fill="currentColor">
        <rect x="436" y="314" width="14" height="16" opacity="0.35" />
        <rect x="457" y="298" width="14" height="32" opacity="0.35" />
        <rect x="478" y="286" width="14" height="44" opacity="0.35" />
        <rect x="499" y="264" width="14" height="66" />
      </g>
    </svg>
  );
}

/** Many problems, a few tested, one built. The gold square is the same idea throughout. */
export function NarrowingDrawing({ step, className = "" }: { step: 1 | 2 | 3; className?: string }) {
  const { size, gap, columns, rows, gold } = {
    1: { size: 24, gap: 12, columns: 10, rows: 6, gold: 34 },
    2: { size: 60, gap: 36, columns: 4, rows: 2, gold: 5 },
    3: { size: 204, gap: 0, columns: 1, rows: 1, gold: 0 },
  }[step];
  return (
    <svg viewBox="0 0 350 206" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={className}>
      {Array.from({ length: columns * rows }, (_, i) => (
        <rect
          key={i}
          x={1 + (i % columns) * (size + gap)}
          y={205 - size - (rows - 1 - Math.floor(i / columns)) * (size + gap)}
          width={size}
          height={size}
          opacity={i === gold ? 1 : 0.55}
          {...(i === gold && { fill: "var(--gold)", stroke: "none" })}
        />
      ))}
    </svg>
  );
}
