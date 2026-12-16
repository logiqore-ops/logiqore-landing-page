import { WHY } from "@/src/lib/content";

const CONNECTOR = "h-6 w-px bg-ink md:h-px md:w-auto md:min-w-[48px] md:flex-1";

export function Why() {
  return (
    <section id="why" className="section-pad border-t border-rule">
      <div className="container-atlas grid grid-cols-1 gap-8 xl:grid-cols-12 xl:gap-16">
        <h2 className="type-h2 text-ink xl:col-span-4">{WHY.heading}</h2>

        <div className="xl:col-span-8">
          <p className="type-statement max-w-[34ch] text-ink">
            {WHY.statement.map((part) =>
              part.italic ? <em key={part.text}>{part.text}</em> : part.text
            )}
          </p>

          <div
            role="img"
            aria-label={`${WHY.diagram.left}, connected through ${WHY.diagram.center} to ${WHY.diagram.right.toLowerCase()}`}
            className="type-label stack-lg flex flex-col items-start gap-3 text-muted md:flex-row md:items-center md:gap-5"
          >
            <span className="shrink-0">{WHY.diagram.left}</span>
            <span className={`ml-4 md:ml-0 ${CONNECTOR}`} />
            <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-ink px-4 py-2 text-paper">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>{WHY.diagram.center}</span>
            </span>
            <span className={`ml-4 md:ml-0 ${CONNECTOR}`} />
            <span className="shrink-0 text-ink">{WHY.diagram.right}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
