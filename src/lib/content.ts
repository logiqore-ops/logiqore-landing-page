export interface ProcessStep {
  id: "listen" | "build" | "launch" | "handover";
  number: string;
  name: string;
  heading: string;
  body: string;
  points: readonly [string, string, string];
}

export interface ComparisonRow {
  label: string;
  usual: string;
  logiqore: string;
}

export interface PromiseItem {
  title: string;
  body: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const DESCRIPTION =
  "LogiQore AI sends experienced engineers to work inside your team. They learn how your business really runs, build the AI and automation it needs right there, and stay until it works.";

/**
 * Fill these in before launch. While a value is an empty string, the line that
 * would show it is left off the page instead of rendering a placeholder.
 */
export const SITE_META = {
  name: "LogiQore AI",
  /** Registered company name, shown in the footer's legal line. */
  legalName: "LogiQore AI Technologies Private Limited",
  title: "LogiQore AI — Engineers, deployed where the work is",
  description: DESCRIPTION,
  url: "https://logiqore.com",
  email: "support.logiqore@gmail.com" as string,
  city: "" as string,
  /** Completes the sentence "…will be in touch within ___", e.g. "one working day". */
  responseTime: "" as string,
} as const;

export const NAV_LINKS = [
  { label: "Why us", href: "#why" },
  { label: "How it works", href: "#how" },
  { label: "Questions", href: "#faq" },
] as const;

export const NAV_CTA = {
  label: "Get in touch",
  href: "#contact",
} as const;

export const HERO = {
  headlineLines: [
    { prefix: "Engineers,", accent: "", suffix: "" },
    { prefix: "", accent: "deployed", suffix: " where" },
    { prefix: "the work is.", accent: "", suffix: "" },
  ],
  body: DESCRIPTION,
  primaryCta: NAV_CTA,
  secondaryCta: { label: "See how it works", href: "#how" },
} as const;

export const WHY = {
  heading: "Why we work inside your team",
  statement: [
    {
      text: "Most solutions are designed in one place and used in another. Somewhere in between, the point gets lost. ",
      italic: false,
    },
    { text: "We close that gap", italic: true },
    { text: " by sending our engineers to where the work actually happens.", italic: false },
  ],
  diagram: {
    left: "The meeting room",
    center: "LogiQore AI",
    right: "Where work happens",
  },
} as const;

export const COMPARISON = {
  heading: "What changes when engineers sit with you",
  columnHeaders: {
    aspect: "What matters",
    usual: "The usual way",
    logiqore: "The LogiQore AI way",
  },
  rows: [
    { label: "Who builds it", usual: "A team you never meet", logiqore: "Engineers sitting with your staff" },
    { label: "How needs are understood", usual: "Written down and passed along", logiqore: "Seen first-hand, every day" },
    { label: "When you see results", usual: "At the very end", logiqore: "Early, then every week after" },
    { label: "When something's off", usual: "Found too late to fix easily", logiqore: "Spotted and fixed on the spot" },
    { label: "After it's done", usual: "The know-how walks out the door", logiqore: "Your team runs it with confidence" },
  ] satisfies ComparisonRow[],
} as const;

export const PROMISES = {
  heading: "Four promises",
  intro: "What you can hold us to, from the first conversation to the final handover.",
  items: [
    { title: "We're in the room.", body: "Our engineers work alongside your team, not from a distant office." },
    { title: "Progress, every week.", body: "Short, regular check-ins in plain language. No surprises at the end." },
    { title: "We speak your language.", body: "No jargon. If we can't explain it simply, we haven't understood it yet." },
    { title: "It's yours to keep.", body: "Everything we build belongs to you, and your team knows how to run it." },
  ] satisfies PromiseItem[],
} as const;

export const HOW_IT_WORKS = {
  heading: "How an engagement runs",
  intro:
    "No thick proposals and no guesswork. We start by understanding, and you stay involved at every stage.",
  steps: [
    {
      id: "listen",
      number: "01",
      name: "Listen",
      heading: "First, we sit with your people.",
      body: "Before anyone builds anything, our engineers spend time where the work happens: at desks, on calls, on the floor. We learn what slows people down, in their own words.",
      points: [
        "Follow the real working day",
        "Talk to the people doing the work",
        "Agree together on what success looks like",
      ],
    },
    {
      id: "build",
      number: "02",
      name: "Build together",
      heading: "Then we build it, right beside you.",
      body: "Instead of disappearing for months, our engineers create the solution in the room, showing progress as it takes shape and changing course the moment something doesn't fit.",
      points: [
        "Early versions to try and react to",
        "A weekly show-and-tell with your team",
        "Changes made on the spot, not months later",
      ],
    },
    {
      id: "launch",
      number: "03",
      name: "Launch",
      heading: "Your team uses it for real. We stay close.",
      body: "We roll it out step by step, watch how it performs in everyday work, and keep improving it until it runs smoothly for everyone.",
      points: [
        "A gradual roll-out, so nothing breaks overnight",
        "Problems fixed as soon as they appear",
        "Clear, plain updates for leadership",
      ],
    },
    {
      id: "handover",
      number: "04",
      name: "Hand over",
      heading: "When we leave, nothing leaves with us.",
      body: "Your people are trained, everything is explained in plain language, and you own all of it. No lock-in and no dependency on us.",
      points: [
        "Hands-on training for your team",
        "Simple guides anyone can follow",
        "You keep everything we build",
      ],
    },
  ] satisfies ProcessStep[],
  closing: {
    text: "Have a problem in mind? Tell us about it.",
    cta: NAV_CTA,
  },
} as const;

export const FAQ = {
  heading: "Fair questions",
  items: [
    {
      id: "consultancy",
      question: "How is this different from hiring a consultancy?",
      answer:
        "Many consultancies advise and then leave. Our engineers stay and build, working next to your team until the result is part of your everyday work.",
    },
    {
      id: "technical-team",
      question: "Do we need a technical team of our own?",
      answer:
        "No. We work with whoever knows the work best: operations leads, managers and front-line staff. We take care of the technical side.",
    },
    {
      id: "company-size",
      question: "Is this only for large companies?",
      answer:
        "Not at all. What matters is a real problem worth solving, not the size of the organisation behind it.",
    },
    {
      id: "timeline",
      question: "How long does it take?",
      answer:
        "It depends on the problem. We agree on clear goals at the start and review progress with you every week, so you always know where things stand.",
    },
    {
      id: "handover",
      question: "What happens when you leave?",
      answer:
        "You keep everything we build. We train your people, explain how it all works in plain terms, and make sure nothing depends on us.",
    },
  ] satisfies FaqItem[],
} as const;

export const CONTACT = {
  heading: "Tell us what's slowing your team down.",
  lead: "We'll tell you honestly whether we can help, and exactly how.",
  directPrefix: "Or write to ",
  email: SITE_META.email,
  form: {
    nameLabel: "Your name",
    namePlaceholder: "Jane Smith",
    companyLabel: "Company (optional)",
    companyPlaceholder: "Company name",
    emailLabel: "Work email",
    emailPlaceholder: "jane@company.com",
    messageLabel: "Your message (optional)",
    messagePlaceholder: "A sentence or two is plenty.",
    submitLabel: "Start the conversation",
    submittingLabel: "Sending…",
    errors: {
      nameRequired: "Please enter your name.",
      emailRequired: "Please enter your work email address.",
      emailInvalid: "That email address doesn't look right. Please check it.",
      generic: SITE_META.email
        ? `We could not send your note just now. Please try again, or write to ${SITE_META.email}.`
        : "We could not send your note just now. Please try again in a moment.",
    },
    successTitle: "Thank you.",
    successBody: SITE_META.responseTime
      ? `We've got your note. Someone from our team will be in touch within ${SITE_META.responseTime}.`
      : "We've got your note. Someone from our team will be in touch.",
  },
} as const;

export const FOOTER = {
  tagline: "Engineers who work where the work happens.",
  exploreHeading: "Explore",
  exploreLinks: [...NAV_LINKS, NAV_CTA],
  contactHeading: "Contact",
  contactItems: [SITE_META.email, SITE_META.city].filter(Boolean),
  copyright: `© 2026 ${SITE_META.legalName}. All rights reserved.`,
  backToTop: "Back to top",
} as const;
