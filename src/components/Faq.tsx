import { useState } from "react";
import { FAQ } from "@/src/lib/content";

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ.items[0].id);

  return (
    <section id="faq" className="section-pad border-t border-rule">
      <div className="container-atlas grid grid-cols-1 gap-8 xl:grid-cols-12 xl:gap-16">
        <h2 className="type-h2 text-ink xl:col-span-4">{FAQ.heading}</h2>

        <div className="divide-y divide-rule border-y border-rule xl:col-span-8">
          {FAQ.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left md:py-6"
                  >
                    <span className="type-h3 text-ink">{item.question}</span>
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="shrink-0 text-ink"
                    >
                      <line x1="2" y1="9" x2="16" y2="9" />
                      {!isOpen && <line x1="9" y1="2" x2="9" y2="16" />}
                    </svg>
                  </button>
                </h3>

                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                  <p className="max-w-[62ch] pb-6 text-text-2 md:pb-7">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
