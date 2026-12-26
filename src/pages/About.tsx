import { ABOUT_PAGE as COPY } from "@/src/lib/content";
import { CtaBand } from "@/src/components/CtaBand";
import { Page } from "@/src/components/Page";

export function About() {
  return (
    <Page>
      <div className="container-page py-[clamp(56px,7vw,120px)]">
        <h1 className="type-hero max-w-[10ch]">{COPY.heading}</h1>
        <p className="type-lead mt-10 max-w-[50ch] lg:ml-auto lg:w-5/12">{COPY.lead}</p>
      </div>

      <section className="on-black section-pad">
        <div className="container-page grid gap-x-10 gap-y-8 lg:grid-cols-[5fr_7fr]">
          <h2 className="type-h2 max-w-[11ch]">{COPY.meaningHeading}</h2>
          <div className="type-lead max-w-[56ch] space-y-5 text-muted">
            {COPY.meaning.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-x-10 gap-y-8 lg:grid-cols-[5fr_7fr]">
          <h2 className="type-h2 max-w-[11ch]">{COPY.whyHeading}</h2>
          <div className="max-w-[60ch] space-y-6">
            <p className="type-h3">{COPY.why[0]}</p>
            <p className="type-lead text-muted">{COPY.why[1]}</p>
          </div>
        </div>
      </section>

      <section className="on-ivory section-pad">
        <div className="container-page">
          <h2 className="type-h2">{COPY.principlesHeading}</h2>
          <dl className="stack-lg grid gap-x-16 md:grid-cols-2">
            {COPY.principles.map((item) => (
              <div key={item.title} className="border-t border-black py-8">
                <dt className="type-h3">{item.title}</dt>
                <dd className="mt-2 max-w-[46ch] text-muted">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pt-[var(--section-y)]">
        <div className="container-page">
          <h2 className="type-h1 max-w-[18ch]">{COPY.visionHeading}</h2>
          <p className="type-lead mt-10 max-w-[60ch] text-muted lg:ml-auto lg:w-7/12">{COPY.vision}</p>
        </div>
      </section>

      <CtaBand />
    </Page>
  );
}
