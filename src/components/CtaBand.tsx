import { CTA_BAND } from "@/src/lib/content";
import { Button } from "@/src/components/ui/Button";

export function CtaBand() {
  return (
    // id="contact" keeps links to the old single-page site's form useful.
    <section id="contact" className="section-pad">
      <div className="container-page reveal">
        <h2 className="type-h1 max-w-[15ch]">{CTA_BAND.heading}</h2>
        <div className="mt-10 flex flex-col items-start justify-between gap-8 border-t border-black pt-8 md:flex-row md:items-center">
          <p className="type-lead">{CTA_BAND.body}</p>
          <Button href={CTA_BAND.cta.href}>{CTA_BAND.cta.label}</Button>
        </div>
      </div>
    </section>
  );
}
