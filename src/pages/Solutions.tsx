import { SERVICES, SOLUTIONS_PAGE as COPY, contactAbout, type Service } from "@/src/lib/content";
import { CapabilityIcon } from "@/src/components/CapabilityIcon";
import { CtaBand } from "@/src/components/CtaBand";
import { ScreenDrawing, StackDrawing } from "@/src/components/Drawings";
import { Faq } from "@/src/components/Faq";
import { InvoiceDemo } from "@/src/components/InvoiceDemo";
import { Page } from "@/src/components/Page";

/** How the work moves, step by step. The gold step is the one that decides. */
function Flow({ steps, gold }: { steps: readonly string[]; gold: number }) {
  return (
    <ol className="relative">
      {steps.map((step, i) => (
        <li key={step} className="reveal relative flex items-center gap-6 pb-4 last:pb-0">
          {i < steps.length - 1 && <span aria-hidden="true" className="absolute top-1/2 left-[27px] h-full w-px bg-current" />}
          <span
            className={`relative flex size-[55px] shrink-0 items-center justify-center rounded-full border tabular-nums ${
              i === gold ? "border-gold bg-gold text-black" : "border-current bg-surface"
            }`}
          >
            {i + 1}
          </span>
          <span className="type-h3">{step}</span>
        </li>
      ))}
    </ol>
  );
}

function Illustration({ id }: { id: Service["id"] }) {
  switch (id) {
    case "document-intelligence":
      return <InvoiceDemo />;
    case "custom-software":
      return <ScreenDrawing className="reveal w-full" />;
    case "cloud-infrastructure":
      return <StackDrawing highlight="Infrastructure" className="reveal w-full" />;
    default:
      return <Flow {...COPY.flows[id]} />;
  }
}

function DetailList({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="font-semibold">{label}</h3>
      <ul className="mt-3 space-y-2 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

const BACKGROUNDS = ["", "on-ivory", "on-black", "", "on-ivory", "on-black"];

function Capability({ service, index }: { service: Service; index: number }) {
  return (
    <section id={service.id} aria-labelledby={`${service.id}-heading`} className={`section-pad ${BACKGROUNDS[index]}`}>
      <div className="container-page">
        <div className="grid items-center gap-x-[clamp(48px,7vw,120px)] gap-y-12 lg:grid-cols-2">
          <div>
            <CapabilityIcon id={service.id} />
            <h2 id={`${service.id}-heading`} className="type-h2 mt-8">
              {service.name}
            </h2>
            <p className="type-lead mt-6 max-w-[54ch]">{service.meaning}</p>
            <a href={contactAbout(service.name)} className="inline-link mt-8 inline-block">
              {service.cta}
            </a>
          </div>
          <Illustration id={service.id} />
        </div>

        <div className="stack-lg grid gap-x-10 gap-y-9 border-t border-rule pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <DetailList label={COPY.problemsLabel} items={service.problems} />
          <DetailList label={COPY.buildsLabel} items={service.builds} />
          <DetailList label={COPY.useCasesLabel} items={service.useCases} />
          <DetailList label={COPY.technologiesLabel} items={[service.technologies]} />
        </div>
        <p className="type-h3 mt-10 border-l-[3px] border-gold pl-6">{service.outcome}</p>
      </div>
    </section>
  );
}

export function Solutions() {
  return (
    <Page>
      <div className="container-page grid gap-12 py-[clamp(56px,7vw,120px)] lg:grid-cols-[8fr_4fr] lg:items-end">
        <div>
          <h1 className="type-h1 max-w-[13ch]">{COPY.heading}</h1>
          <p className="type-lead mt-8 max-w-[52ch] text-muted">{COPY.lead}</p>
        </div>
        <nav aria-label="Solutions on this page">
          <ul className="border-b border-rule">
            {SERVICES.map((service) => (
              <li key={service.id} className="border-t border-rule">
                <a href={`#${service.id}`} className="nav-link w-full">
                  {service.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-rule">
        {SERVICES.map((service, i) => (
          <Capability key={service.id} service={service} index={i} />
        ))}
      </div>
      <Faq />
      <CtaBand />
    </Page>
  );
}
