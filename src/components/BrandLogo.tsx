import {
  SYMBOL_LINE,
  SYMBOL_RING,
  SYMBOL_VIEW,
  WORDMARK_LETTERS,
  WORDMARK_Q_TRANSFORM,
  WORDMARK_VIEW,
} from "@/src/lib/brandMark";

const Q = () => (
  <>
    <path d={SYMBOL_RING} fill="currentColor" />
    <path d={SYMBOL_LINE} fill="var(--gold)" />
  </>
);

/** The wordmark in the current text colour, with the Q's line in champagne gold. */
export function BrandLogo({ className = "h-[22px] lg:h-[25px]" }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEW} aria-hidden="true" className={`w-auto ${className}`}>
      <path d={WORDMARK_LETTERS} fill="currentColor" />
      <g transform={WORDMARK_Q_TRANSFORM}>
        <Q />
      </g>
    </svg>
  );
}

/** The standalone Q, coloured the same way. */
export function BrandSymbol({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={SYMBOL_VIEW} aria-hidden="true" className={className}>
      <Q />
    </svg>
  );
}
