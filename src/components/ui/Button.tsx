import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

interface BaseProps {
  children: ReactNode;
  /** "white" is for black backgrounds. */
  variant?: "primary" | "white";
  size?: "default" | "nav";
  className?: string;
}

type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Button({ children, variant = "primary", size = "default", className = "", ...props }: AnchorProps | NativeButtonProps) {
  const classes = [
    "btn inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[2px] font-medium whitespace-nowrap select-none",
    size === "nav" ? "h-[44px] px-5 text-[15px]" : "h-[56px] px-8 text-[17px]",
    variant === "white" ? "bg-white text-black" : "btn-primary bg-black text-white",
    className,
  ].join(" ");

  if (props.href !== undefined) {
    return (
      <a className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
