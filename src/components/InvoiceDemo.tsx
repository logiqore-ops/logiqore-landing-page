import { useEffect, useRef, useState } from "react";
import { INVOICE_DEMO as DEMO } from "@/src/lib/content";

/** Supplier, total, then the due date, which needs a person. */
const STEPS = 3;

const LINES = [
  ["A4 paper", "11,200"],
  ["Toner cartridges", "24,900"],
  ["Box files", "5,100"],
];

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Gold underlines what has been read. */
const mark = (on: boolean) =>
  `border-b-[3px] transition-colors duration-500 ${on ? "border-gold" : "border-transparent"}`;

export function InvoiceDemo() {
  const [read, setRead] = useState(0);
  const [started, setStarted] = useState(false);
  const [date, setDate] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const dueRef = useRef<HTMLDivElement>(null);

  // Starts when it comes into view; it sits well down the page.
  useEffect(() => {
    if (reducedMotion()) {
      setRead(STEPS);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStarted(true);
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(rootRef.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || read >= STEPS) return;
    const timer = window.setTimeout(() => setRead(read + 1), 900);
    return () => window.clearTimeout(timer);
  }, [started, read]);

  const pick = (choice: string) => {
    setDate(choice);
    window.requestAnimationFrame(() => dueRef.current?.focus({ preventScroll: true }));
  };

  const replay = () => {
    headingRef.current?.focus({ preventScroll: true }); // The replay button is about to go.
    setDate(null);
    setRead(reducedMotion() ? STEPS : 0);
  };

  return (
    <div ref={rootRef}>
      <h3 ref={headingRef} tabIndex={-1} className="font-medium">
        {DEMO.heading}
      </h3>
      <div className="mt-4 grid border border-black md:grid-cols-2">
        <div aria-hidden="true" className="bg-white p-6 max-md:border-b max-md:border-black">
          <p className="type-small text-muted">Invoice</p>
          <p className="type-h3 mt-1">
            <span className={mark(read >= 1)}>{DEMO.supplier}</span>
          </p>
          <dl className="mt-6 tabular-nums">
            {LINES.map(([item, amount]) => (
              <div key={item} className="flex justify-between border-t border-rule py-2">
                <dt>{item}</dt>
                <dd>{amount}</dd>
              </div>
            ))}
            <div className="flex justify-between border-t border-black py-2 font-semibold">
              <dt>Total</dt>
              <dd className={mark(read >= 2)}>{DEMO.total}</dd>
            </div>
          </dl>
          <p className="mt-6">
            Pay by{" "}
            <span className={mark(read >= STEPS)}>
              1<span className="inline-block blur-[2.5px]">7</span> January
            </span>
          </p>
        </div>

        <div className="on-black flex min-h-[350px] flex-col p-6">
          {[
            ["Supplier", DEMO.supplier],
            ["Total to pay", DEMO.total],
          ].map(([label, value], i) => (
            <div key={label} className="border-b border-rule pb-3 not-first:pt-3">
              <p className="type-small text-muted">{label}</p>
              <p className={`type-h3 ${read > i ? "" : "invisible"}`}>{value}</p>
            </div>
          ))}

          {date ? (
            <div ref={dueRef} tabIndex={-1} className="py-3">
              <p className="type-small text-muted">Due date, confirmed by you</p>
              <p className="type-h3">{date}</p>
            </div>
          ) : (
            <div className={`mt-4 bg-gold p-4 text-black ${read >= STEPS ? "" : "invisible"}`}>
              <p className="font-medium">{DEMO.question}</p>
              <div className="mt-3 flex gap-2">
                {DEMO.dates.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => pick(choice)}
                    className="min-h-[44px] flex-1 cursor-pointer rounded-[2px] bg-black font-medium text-white hover:bg-dark"
                  >
                    {choice}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-auto flex min-h-[44px] items-end justify-between gap-4 pt-4">
            <p role="status" className="type-small text-muted">
              {read < STEPS ? DEMO.reading : date ? DEMO.done : DEMO.waiting}
            </p>
            {date && (
              <button type="button" onClick={replay} className="inline-link type-small shrink-0 cursor-pointer">
                {DEMO.replay}
              </button>
            )}
          </div>
        </div>
      </div>
      <p className="type-small mt-3 text-muted">{DEMO.note}</p>
    </div>
  );
}
