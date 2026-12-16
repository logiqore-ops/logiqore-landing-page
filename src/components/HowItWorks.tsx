import { HOW_IT_WORKS } from "@/src/lib/content";
import { Button } from "@/src/components/ui/Button";

export function HowItWorks() {
  return (
    <section id="how" className="section-pad border-t border-rule bg-paper-deep">
      <div className="container-atlas">
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12 xl:items-end xl:gap-16">
          <h2 className="type-h2 text-ink xl:col-span-7">{HOW_IT_WORKS.heading}</h2>
          <p className="type-lead max-w-[46ch] text-text-2 xl:col-span-5">{HOW_IT_WORKS.intro}</p>
        </div>

        <ol className="stack-lg divide-y divide-rule border-y border-rule">
          {HOW_IT_WORKS.steps.map((step) => (
            <li
              key={step.id}
              className="py-8 md:grid md:grid-cols-[26fr_37fr_37fr] md:gap-x-8 md:py-10"
            >
              <p className="flex items-baseline gap-3 font-medium text-ink">
                <span className="tabular-nums text-accent-text">{step.number}</span>
                <span>{step.name}</span>
              </p>

              <div className="mt-3 md:mt-0">
                <h3 className="type-h3 text-ink">{step.heading}</h3>
                <p className="mt-3 max-w-[52ch] text-text-2">{step.body}</p>
              </div>

              <ul className="mt-5 space-y-2 text-ink md:mt-1">
                {step.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.72em] h-px w-3 shrink-0 bg-ink"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="stack-md flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-h3 text-ink">{HOW_IT_WORKS.closing.text}</p>
          <Button href={HOW_IT_WORKS.closing.cta.href}>{HOW_IT_WORKS.closing.cta.label}</Button>
        </div>
      </div>
    </section>
  );
}
