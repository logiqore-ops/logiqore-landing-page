import { HERO } from "@/src/lib/content";
import { Button } from "@/src/components/ui/Button";
import { HeroMark } from "@/src/components/HeroMark";

const LINE_DELAYS = ["0.05s", "0.14s", "0.23s"] as const;

export function Hero() {
  return (
    <section className="bg-paper">
      <div className="container-atlas pt-[clamp(56px,9vw,128px)] pb-[clamp(64px,9vw,128px)] lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-7">
        <h1 className="type-hero text-ink">
          {HERO.headlineLines.map((line, i) => (
            <span key={i} className="-mx-[0.04em] -mb-[0.1em] block overflow-hidden px-[0.04em] pb-[0.2em]">
              <span className="hero-line" style={{ animationDelay: LINE_DELAYS[i] }}>
                {line.prefix}
                {line.accent && (
                  <em className="pr-[0.04em] italic text-accent-strong">{line.accent}</em>
                )}
                {line.suffix}{" "}
              </span>
            </span>
          ))}
        </h1>

        <p className="type-lead mt-8 max-w-[58ch] text-text-2 md:mt-10">{HERO.body}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10">
          <Button href={HERO.primaryCta.href}>{HERO.primaryCta.label}</Button>
          <Button href={HERO.secondaryCta.href} variant="outline" showArrow={false}>
            {HERO.secondaryCta.label}
          </Button>
        </div>
        </div>

        <div className="hidden lg:col-span-5 lg:block">
          <HeroMark />
        </div>
      </div>
    </section>
  );
}
