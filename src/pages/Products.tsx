import { PRODUCTS_PAGE as COPY, contactAbout } from "@/src/lib/content";
import { NarrowingDrawing } from "@/src/components/Drawings";
import { Page } from "@/src/components/Page";
import { Button } from "@/src/components/ui/Button";

export function Products() {
  return (
    <Page>
      <div className="container-page grid items-end gap-x-10 gap-y-8 pt-[clamp(56px,7vw,120px)] lg:grid-cols-[7fr_5fr]">
        <div>
          <p className="gold-label mb-8">{COPY.status}</p>
          <h1 className="type-h1 max-w-[13ch]">{COPY.heading}</h1>
        </div>
        <p className="type-lead max-w-[46ch] text-muted">{COPY.lead}</p>
      </div>

      <section className="on-black section-pad mt-[clamp(48px,6vw,96px)]">
        <div className="container-page">
          <h2 className="type-h2 max-w-[14ch]">{COPY.pathHeading}</h2>
          <ol className="stack-lg grid gap-x-10 gap-y-16 lg:grid-cols-3">
            {COPY.path.map((step, i) => (
              <li key={step.title}>
                <NarrowingDrawing step={(i + 1) as 1 | 2 | 3} className="reveal w-full max-w-[400px]" />
                <h3 className="type-h3 mt-10">
                  <span className="mr-2 tabular-nums">{i + 1}.</span>
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[44ch] text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <h2 className="type-h2 max-w-[14ch]">{COPY.beliefsHeading}</h2>
          <dl className="stack-lg">
            {COPY.beliefs.map((belief) => (
              <div key={belief.title} className="reveal grid gap-x-10 gap-y-2 border-t border-rule py-8 lg:grid-cols-[5fr_7fr]">
                <dt className="type-h3">{belief.title}</dt>
                <dd className="type-lead max-w-[54ch] text-muted">{belief.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-ivory section-pad">
        <div className="container-page">
          <p className="type-h2 max-w-[22ch]">{COPY.commitment}</p>
          <p className="type-lead mt-8 max-w-[54ch] text-muted">{COPY.commitmentBody}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid items-end gap-10 lg:grid-cols-[7fr_5fr]">
          <h2 className="type-h1 max-w-[11ch]">{COPY.collaborateHeading}</h2>
          <div>
            <p className="type-lead max-w-[46ch] text-muted">{COPY.collaborateBody}</p>
            <Button href={contactAbout("Product collaboration")} className="mt-8">
              {COPY.collaborateCta}
            </Button>
          </div>
        </div>
      </section>
    </Page>
  );
}
