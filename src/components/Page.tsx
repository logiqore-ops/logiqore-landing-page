import { useEffect, type ReactNode } from "react";
import { Nav } from "@/src/components/Nav";
import { Footer } from "@/src/components/Footer";
import { goToSection } from "@/src/lib/goToSection";

/** Routes every in-page link through goToSection so focus follows the scroll. */
function useInPageLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const href = anchor?.getAttribute("href");
      if (!href || href === "#") return;
      if (goToSection(href)) e.preventDefault();
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

/** The page is rendered after load, so a link like /solutions/#llm-rag is followed here. */
function useInitialHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    jump();
    // The web font can change line breaks further up the page.
    document.fonts.ready.then(jump);
  }, []);
}

export function Page({ children }: { children: ReactNode }) {
  useInPageLinks();
  useInitialHash();

  return (
    <>
      <div id="top" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:text-black focus:px-5 focus:py-3"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
