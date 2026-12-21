import { Fragment } from "react";
import { PRIVACY, SITE_META } from "@/src/lib/content";
import { BrandLogo } from "@/src/components/BrandLogo";
import { Footer } from "@/src/components/Footer";

/** Turns the contact email inside a paragraph into a mailto link. */
function withEmailLink(text: string) {
  const parts = text.split(SITE_META.email);
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <a href={`mailto:${SITE_META.email}`} className="break-words text-accent-text underline underline-offset-4">
          {SITE_META.email}
        </a>
      )}
    </Fragment>
  ));
}

export function PrivacyPage() {
  return (
    <>
      <div id="top" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to main content
      </a>

      <header className="w-full border-b border-rule bg-paper pt-[env(safe-area-inset-top)]">
        <div className="container-atlas flex h-[64px] items-center justify-between gap-3 lg:h-[76px]">
          <a href="/" aria-label={`${SITE_META.name}, home`} className="inline-flex min-h-[44px] shrink-0 items-center">
            <BrandLogo variant="light" size="nav" />
          </a>
          <a href="/" className="text-link type-small whitespace-nowrap text-ink">
            {PRIVACY.backLabel}
          </a>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="section-pad">
        <article className="container-atlas">
          <div className="max-w-[68ch]">
            <h1 className="type-h2 text-ink">{PRIVACY.heading}</h1>
            <p className="type-small mt-4 text-muted">Last updated {PRIVACY.lastUpdated}</p>
            <p className="type-lead mt-8 text-text-2">{PRIVACY.intro}</p>

            {PRIVACY.sections.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="mt-12">
                <h2 id={`${section.id}-heading`} className="type-h3 text-ink">
                  {section.heading}
                </h2>
                {section.body.map((block, i) =>
                  typeof block === "string" ? (
                    <p key={i} className="mt-4 text-text-2">
                      {withEmailLink(block)}
                    </p>
                  ) : (
                    <ul key={i} className="mt-4 list-disc space-y-2 pl-6 text-text-2 marker:text-accent">
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer linkBase="/" />
    </>
  );
}
