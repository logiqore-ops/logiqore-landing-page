import { Fragment } from "react";
import { PRIVACY, SITE_META } from "@/src/lib/content";
import { Page } from "@/src/components/Page";

/** Turns the contact email inside a paragraph into a mailto link. */
function withEmailLink(text: string) {
  const parts = text.split(SITE_META.email);
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <a href={`mailto:${SITE_META.email}`} className="inline-link break-words">
          {SITE_META.email}
        </a>
      )}
    </Fragment>
  ));
}

export function Privacy() {
  return (
    <Page>
      <div className="section-pad">
        <article className="container-page">
          <div className="max-w-[68ch]">
            <h1 className="type-h1">{PRIVACY.heading}</h1>
            <p className="type-small mt-4 text-muted">Last updated {PRIVACY.lastUpdated}</p>
            <p className="type-lead mt-8">{PRIVACY.intro}</p>

            {PRIVACY.sections.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="mt-12">
                <h2 id={`${section.id}-heading`} className="type-h3">
                  {section.heading}
                </h2>
                {section.body.map((block, i) =>
                  typeof block === "string" ? (
                    <p key={i} className="mt-4">
                      {withEmailLink(block)}
                    </p>
                  ) : (
                    <ul key={i} className="mt-4 list-disc space-y-2 pl-6">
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
      </div>
    </Page>
  );
}
