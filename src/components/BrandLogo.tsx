import { MARK_L, MARK_TAIL, MARK_VIEW, qOutline, toPath } from "@/src/lib/brandMark";

interface BrandMarkProps {
  className?: string;
}

const L_PATH = toPath(MARK_L);
const Q_PATH = `${toPath(qOutline())} ${toPath(MARK_TAIL)}`;

/**
 * The LQ monogram from the brand identity sheet, coloured as its primary
 * logo is: the L in the logo accent, the Q in currentColor.
 */
export function BrandMark({ className = "h-8 w-auto" }: BrandMarkProps) {
  return (
    <svg
      viewBox={`0 0 ${MARK_VIEW.w} ${MARK_VIEW.h}`}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d={L_PATH} fill="var(--brand-blue)" />
      <path d={Q_PATH} fill="currentColor" />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "nav" | "menu";
  className?: string;
}

export function BrandLogo({
  variant = "light",
  size = "nav",
  className = "",
}: BrandLogoProps) {
  const colorClass = variant === "dark" ? "text-paper" : "text-[var(--brand-navy)]";

  const sizeClasses =
    size === "menu"
      ? "gap-2.5 text-[22px]"
      : "gap-2 text-[18px] lg:gap-2.5 lg:text-[21px]";

  const markSizeClasses =
    size === "menu" ? "h-[26px] w-auto" : "h-[22px] w-auto lg:h-[25px]";

  return (
    <span
      className={`inline-flex items-center ${sizeClasses} ${colorClass} ${className}`.trim()}
    >
      <BrandMark className={`${markSizeClasses} shrink-0`} />
      <span className="font-sans font-bold uppercase tracking-[0.04em] leading-none whitespace-nowrap">
        <span>LOGI</span>
        <span className="text-[var(--brand-blue)]">QORE</span>
        <span className="ml-[0.3em]">AI</span>
      </span>
    </span>
  );
}
