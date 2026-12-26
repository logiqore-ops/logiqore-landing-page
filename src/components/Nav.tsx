import { useCallback, useRef, useState } from "react";
import { NAV_CTA, NAV_LINKS, SITE_META } from "@/src/lib/content";
import { BrandLogo } from "@/src/components/BrandLogo";
import { Button } from "@/src/components/ui/Button";
import { MobileMenu } from "@/src/components/MobileMenu";

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-rule bg-white pt-[env(safe-area-inset-top)]">
        <div className="container-page flex h-[64px] items-center justify-between gap-3 lg:h-[76px]">
          <a href="/" aria-label={`${SITE_META.name}, home`} className="inline-flex min-h-[44px] shrink-0 items-center">
            <BrandLogo />
          </a>

          <div className="flex shrink-0 items-center gap-2 lg:gap-9">
            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
              {/* The button beside these links already leads to the contact page. */}
              {NAV_LINKS.filter((item) => item.href !== NAV_CTA.href).map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={window.location.pathname === item.href ? "page" : undefined}
                  className="nav-link type-small whitespace-nowrap font-medium"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Button href={NAV_CTA.href} size="nav" className="max-[359px]:hidden">
              {NAV_CTA.label}
            </Button>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label="Open menu"
              className="inline-flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-black lg:hidden"
            >
              <svg
                width="18"
                height="12"
                viewBox="0 0 18 12"
                stroke="currentColor"
                strokeWidth="1.75"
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
