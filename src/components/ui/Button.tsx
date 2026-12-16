import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "paper" | "outline";
type Size = "default" | "nav";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  showArrow?: boolean;
  className?: string;
}

type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export type ButtonProps = AnchorProps | NativeButtonProps;

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "atlas-btn-primary bg-ink text-paper",
  paper: "atlas-btn-paper bg-paper text-ink",
  outline: "atlas-btn-outline border border-rule text-ink",
};

function getClasses(variant: Variant, size: Size, className: string) {
  const sizeClass =
    size === "nav" ? "h-[44px] px-5 text-[15px] lg:px-6" : "h-[52px] px-7 text-[17px]";

  return [
    "atlas-btn inline-flex items-center justify-center gap-2.5 rounded-full font-medium",
    "cursor-pointer select-none disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0",
    sizeClass,
    VARIANT_CLASS[variant],
    className,
  ].join(" ");
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      className="atlas-btn-arrow"
      width="16"
      height="12"
      viewBox="0 0 16 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 6h14M10 1l5 5-5 5" />
    </svg>
  );
}

export function Button(props: ButtonProps) {
  if (typeof props.href === "string") {
    const {
      children,
      variant = "primary",
      size = "default",
      showArrow = true,
      className = "",
      ...anchorProps
    } = props;

    return (
      <a className={getClasses(variant, size, className)} {...anchorProps}>
        <span>{children}</span>
        {showArrow && <Arrow />}
      </a>
    );
  }

  const {
    children,
    variant = "primary",
    size = "default",
    showArrow = true,
    className = "",
    type = "button",
    ...buttonProps
  } = props;

  return (
    <button type={type} className={getClasses(variant, size, className)} {...buttonProps}>
      <span>{children}</span>
      {showArrow && <Arrow />}
    </button>
  );
}
