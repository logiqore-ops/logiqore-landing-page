import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_CTA, NAV_LINKS } from "@/src/lib/content";
import { BrandLogo } from "@/src/components/BrandLogo";
import { Button } from "@/src/components/ui/Button";
import { MobileMenu } from "@/src/components/MobileMenu";

/** Returns the href of the nav link whose section the reader is currently in. */
function useActiveSection(): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = [...NAV_LINKS.map((l) => l.href), NAV_CTA.href].flatMap((href: string) => {
      const el = document.getElementById(href.slice(1));
      return el ? [{ href, el }] : [];
    });

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const t of targets) {
        if (t.el.getBoundingClientRect().top <= line) current = t.href;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection();

  const handleClose = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
    }
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-rule bg-paper pt-[env(safe-area-inset-top)]">
        <div className="container-atlas flex h-[64px] items-center justify-between gap-3 lg:grid lg:h-[76px] lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
          <a
            href="#top"
            aria-label="LogiQore AI, back to top"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-self-start"
          >
            <BrandLogo variant="light" size="nav" />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 justify-self-center lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={active === item.href ? "location" : undefined}
                className="text-link type-small whitespace-nowrap text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 justify-self-end">
            <Button href={NAV_CTA.href} size="nav" showArrow={false}>
              {NAV_CTA.label}
            </Button>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label="Open menu"
              className="inline-flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-rule text-ink transition-colors hover:border-ink lg:hidden"
            >
              <svg
                width="18"
                height="12"
                viewBox="0 0 18 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="1" y1="2" x2="17" y2="2" />
                <line x1="1" y1="10" x2="17" y2="10" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={handleClose} />
    </>
  );
}
