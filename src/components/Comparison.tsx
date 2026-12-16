import { COMPARISON, PROMISES } from "@/src/lib/content";

const ROW_GRID = "md:grid md:grid-cols-[26fr_37fr_37fr] md:gap-x-8";

export function Comparison() {
  const { columnHeaders, rows } = COMPARISON;

  return (
    <section id="difference" className="section-pad border-t border-rule">
      <div className="container-atlas">
        <h2 className="type-h2 max-w-[18ch] text-ink">{COMPARISON.heading}</h2>

        {/* Column headers are visual only; each cell carries its own label for assistive tech */}
        <div
          aria-hidden="true"
          className={`type-label stack-lg hidden border-b border-rule pb-4 text-muted ${ROW_GRID}`}
        >
          <span>{columnHeaders.aspect}</span>
          <span>{columnHeaders.usual}</span>
          <span className="text-accent-text">{columnHeaders.logiqore}</span>
        </div>

        <ul className="mt-[var(--stack-lg)] divide-y divide-rule border-y border-rule md:mt-0 md:border-t-0">
          {rows.map((row) => (
            <li key={row.label} className={`py-6 md:py-7 ${ROW_GRID}`}>
              <h3 className="type-small font-medium text-muted md:pt-1">{row.label}</h3>

              <p className="mt-3 text-muted md:mt-0">
                <span className="type-label mb-0.5 block md:sr-only">{columnHeaders.usual}</span>
                {row.usual}
              </p>

              <p className="mt-4 font-medium text-ink md:mt-0">
                <span className="type-label mb-0.5 block text-accent-text md:sr-only">
                  {columnHeaders.logiqore}
                </span>
                {row.logiqore}
              </p>
            </li>
          ))}
        </ul>

        <div id="promises" className="stack-lg grid grid-cols-1 gap-8 xl:grid-cols-12 xl:gap-16">
          <div className="xl:col-span-4">
            <h3 className="type-h3 text-ink">{PROMISES.heading}</h3>
            <p className="mt-3 max-w-[38ch] text-muted">{PROMISES.intro}</p>
          </div>

          <dl className="grid grid-cols-1 gap-x-12 gap-y-7 sm:grid-cols-2 xl:col-span-8">
            {PROMISES.items.map((item) => (
              <div key={item.title}>
                <dt className="font-medium text-ink">{item.title}</dt>
                <dd className="mt-1 text-muted">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
