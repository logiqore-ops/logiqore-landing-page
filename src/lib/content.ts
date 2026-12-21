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
  url: "https://logiqore-five.vercel.app",
  email: "support.logiqore@gmail.com" as string,
  city: "Chennai" as string,
  /** Completes the sentence "…will be in touch within ___", e.g. "one working day". */
  responseTime: "one working day" as string,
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
    privacyNote: "We'll only use your details to reply to you. ",
    privacyLinkLabel: "Read our privacy policy",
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

export const PRIVACY_HREF = "/privacy/";

export const FOOTER = {
  tagline: "Engineers who work where the work happens.",
  exploreHeading: "Explore",
  exploreLinks: [...NAV_LINKS, NAV_CTA],
  contactHeading: "Contact",
  contactItems: [SITE_META.email, SITE_META.city].filter(Boolean),
  copyright: `© 2026 ${SITE_META.legalName}. All rights reserved.`,
  privacyLink: { label: "Privacy policy", href: PRIVACY_HREF },
  backToTop: "Back to top",
} as const;

/**
 * A section of the privacy policy. Each body item is a paragraph, or a
 * bullet list when it is an array.
 */
export interface PolicySection {
  id: string;
  heading: string;
  body: readonly (string | readonly string[])[];
}

export const PRIVACY = {
  title: `Privacy policy | ${SITE_META.name}`,
  heading: "Privacy policy",
  lastUpdated: "22 December 2026",
  intro: `This policy explains what ${SITE_META.name} collects when you use this website, why, who helps us handle it, and how you can ask us to change or delete it. We've kept it short and in plain language.`,
  backLabel: "Back to the site",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      body: [
        `This website is run by ${SITE_META.legalName} ("${SITE_META.name}", "we", "us"), a company registered in India. We decide how your information is used, so under India's Digital Personal Data Protection Act, 2023 we are responsible for it.`,
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect",
      body: [
        "We only collect information when you send us a message through the contact form. That is:",
        [
          "your name",
          "your company name, if you give it",
          "your work email address",
          "your message, if you write one",
        ],
        "When you send the form, we also record the address of the page you sent it from, your browser's technical description (its \"user agent\", which names the browser and device type), and the date and time. This helps us spot spam and fix problems with the form.",
        "We don't use cookies, analytics, advertising trackers or social media pixels on this website.",
      ],
    },
    {
      id: "how-we-use-it",
      heading: "How we use it",
      body: [
        "We use what you send us only to read your enquiry, reply to you, and keep a record of our conversation. We don't add you to a mailing list, and we don't sell or rent your information to anyone.",
        "By sending the form, you agree to us using your details this way. You can withdraw that agreement at any time by writing to us (see \"Your rights\" below).",
      ],
    },
    {
      id: "who-helps-us",
      heading: "Who helps us handle it",
      body: [
        "We use a small number of trusted service providers. They handle your information only on our behalf and only to provide their service to us:",
        [
          "Supabase stores the messages sent through the contact form.",
          "Brevo sends us an email to tell us a new message has arrived.",
          "Google (Gmail) hosts the inbox where we read and reply to messages.",
          "Vercel hosts this website, so it sees standard technical details of each visit, such as your IP address, to deliver the pages to you.",
          "Google Fonts provides the typefaces on this site, so your browser connects to Google's servers and shares your IP address with them when the page loads.",
        ],
        "Some of these providers may store or process information outside India. We only use providers that protect it to a standard at least as high as this policy.",
        "We may also share information if the law requires it, for example in response to a valid request from a court or government authority.",
      ],
    },
    {
      id: "how-long",
      heading: "How long we keep it",
      body: [
        "We keep contact form messages for up to 24 months after our last conversation with you, then delete them. If you become a client, we keep what we need for the length of our work together and any period the law requires after that.",
      ],
    },
    {
      id: "security",
      heading: "How we keep it safe",
      body: [
        "Information sent through this website is encrypted on its way to us. Only our team can read contact form messages: the website itself can add a new message but cannot read, change or delete stored ones. No system is perfectly secure, but if we ever learn of a breach that affects you, we'll tell you and the relevant authorities as the law requires.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      body: [
        "You can ask us at any time to:",
        [
          "tell you what information we hold about you and how we use it",
          "correct or update it",
          "delete it",
          "stop using it (withdraw your consent)",
          "name someone to act for you if you die or are unable to act yourself",
        ],
        `To do any of this, or if you have a complaint, write to ${SITE_META.email}. We'll reply within 30 days. If you're not satisfied with our answer, you can complain to the Data Protection Board of India.`,
      ],
    },
    {
      id: "children",
      heading: "Children",
      body: [
        "This website is meant for businesses. We don't knowingly collect information from anyone under 18. If you think a child has sent us their details, write to us and we'll delete them.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      body: [
        "If we change how we handle your information, we'll update this page and the date at the top. If a change is significant, we'll make it clear here before it takes effect.",
      ],
    },
    {
      id: "contact",
      heading: "Contact us",
      body: [`Questions about this policy or your information? Write to ${SITE_META.email}.`],
    },
  ] satisfies PolicySection[],
} as const;
