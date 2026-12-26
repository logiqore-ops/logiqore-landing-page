import { useEffect, useRef } from "react";
import { NAV_LINKS, SITE_META } from "@/src/lib/content";
import { BrandLogo } from "@/src/components/BrandLogo";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    // Lock scrolling on the root so the page keeps its position behind the menu.
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !containerRef.current) return;

      const focusables = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-nav-panel"
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex h-[100dvh] flex-col overflow-y-auto bg-white"
      style={{
        paddingLeft: "max(var(--gutter), env(safe-area-inset-left))",
        paddingRight: "max(var(--gutter), env(safe-area-inset-right))",
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "max(24px, env(safe-area-inset-bottom))",
      }}
    >
      <div className="flex h-[64px] shrink-0 items-center justify-between">
        <a
          href="/"
          aria-label={`${SITE_META.name}, home`}
          className="inline-flex min-h-[44px] shrink-0 items-center"
        >
          <BrandLogo />
        </a>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-black"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="2" y1="2" x2="14" y2="14" />
            <line x1="14" y1="2" x2="2" y2="14" />
          </svg>
        </button>
      </div>

      <nav aria-label="Menu" className="mt-6">
        <ul className="divide-y divide-rule border-y border-rule">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={window.location.pathname === item.href ? "page" : undefined}
                className="type-h2 flex min-h-[56px] items-center py-4 aria-[current]:underline aria-[current]:decoration-gold aria-[current]:decoration-2 aria-[current]:underline-offset-8"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
