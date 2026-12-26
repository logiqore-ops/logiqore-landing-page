import type { CSSProperties } from "react";
import { ABOUT_TEASER, AUDIENCE, CAPABILITIES, HERO, PROCESS, SERVICES, WHAT_WE_DO } from "@/src/lib/content";
import { Button } from "@/src/components/ui/Button";
import { CtaBand } from "@/src/components/CtaBand";
import { CubePuzzle } from "@/src/components/CubePuzzle";
import { Page } from "@/src/components/Page";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

function Hero() {
  return (
    <section className="container-page grid items-center gap-x-[clamp(40px,5vw,88px)] gap-y-14 py-[clamp(48px,7vw,112px)] lg:min-h-[calc(100svh-76px)] lg:grid-cols-[7fr_5fr] lg:py-10">
      <div>
        <h1 className="type-hero">
          {HERO.heading.map((line, i) => (
            <span key={line} className="enter block" style={delay(i * 140)}>
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="enter type-lead mt-8 max-w-[40ch] lg:mt-10" style={delay(320)}>
          {HERO.body}
        </p>
        <div className="enter mt-9 flex flex-wrap items-center gap-x-9 gap-y-5" style={delay(440)}>
          <Button href={HERO.primaryCta.href}>{HERO.primaryCta.label}</Button>
          <a href={HERO.secondaryCta.href} className="inline-link">
            {HERO.secondaryCta.label}
          </a>
        </div>
      </div>
      <CubePuzzle />
    </section>
  );
}

function WhatWeDo() {
  const { engineering, products } = WHAT_WE_DO;
  return (
    <section>
      <h2 className="sr-only">{WHAT_WE_DO.heading}</h2>
      <div className="grid lg:grid-cols-2">
        <div className="on-black flex flex-col items-start pr-[var(--gutter)] pl-[max(var(--gutter),calc((100vw-1480px)/2+var(--gutter)))] py-[var(--section-y)]">
          <h3 className="type-h2">{engineering.title}</h3>
          <p className="type-lead mt-6 mb-10 max-w-[38ch] text-muted">{engineering.body}</p>
          <a href={engineering.cta.href} className="inline-link mt-auto">
            {engineering.cta.label}
          </a>
        </div>
        <div className="on-ivory flex flex-col items-start px-[var(--gutter)] py-[var(--section-y)]">
          <h3 className="type-h2">{products.title}</h3>
          <p className="type-lead mt-6 max-w-[38ch] text-muted">{products.body}</p>
          <p className="gold-label mt-6 mb-10">{products.status}</p>
          <a href={products.cta.href} className="inline-link mt-auto">
            {products.cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-10 lg:grid-cols-[5fr_7fr]">
        <h2 className="type-h2">{CAPABILITIES.heading}</h2>
        <ul className="border-b border-rule">
          {SERVICES.map((service) => (
            <li key={service.id} className="border-t border-rule">
              <a href={`/solutions/#${service.id}`} className="nav-link type-h3 w-full py-5">
                {service.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="on-ivory section-pad">
      <div className="container-page">
        <h2 className="type-h2">{PROCESS.heading}</h2>
        <ol className="stack-lg grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS.steps.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true" className="grow-x block h-[2px] w-full bg-gold" />
              <h3 className="type-h3 mt-6">
                <span className="mr-2 tabular-nums">{i + 1}.</span>
                {step.title}
              </h3>
              <p className="mt-2 max-w-[28ch] text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <h2 className="type-h2">{AUDIENCE.heading}</h2>
        <ul className="stack-lg grid gap-x-10 gap-y-10 lg:grid-cols-3">
          {AUDIENCE.items.map((item) => (
            <li key={item.title}>
              <h3 className="type-h3">{item.title}</h3>
              <p className="mt-2 max-w-[34ch] text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AboutTeaser() {
  return (
    <section className="on-black section-pad">
      <div className="container-page">
        <h2 className="type-h2 max-w-[20ch]">{ABOUT_TEASER.heading}</h2>
        <a href={ABOUT_TEASER.cta.href} className="inline-link mt-10 inline-block">
          {ABOUT_TEASER.cta.label}
        </a>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <Page>
      <Hero />
      <WhatWeDo />
      <Capabilities />
      <Process />
      <Audience />
      <AboutTeaser />
      <CtaBand />
    </Page>
  );
}
