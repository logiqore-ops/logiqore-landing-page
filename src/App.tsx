import { useEffect } from "react";
import { Nav } from "@/src/components/Nav";
import { Hero } from "@/src/components/Hero";
import { Why } from "@/src/components/Why";
import { Comparison } from "@/src/components/Comparison";
import { HowItWorks } from "@/src/components/HowItWorks";
import { Faq } from "@/src/components/Faq";
import { Contact } from "@/src/components/Contact";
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

export default function App() {
  useInPageLinks();

  return (
    <>
      <div id="top" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main-content">
        <Hero />
        <Why />
        <Comparison />
        <HowItWorks />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
