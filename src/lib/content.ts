export type ServiceId =
  | "ai-applications"
  | "llm-rag"
  | "agents-automation"
  | "document-intelligence"
  | "custom-software"
  | "cloud-infrastructure";

export interface Service {
  /** Also the anchor on the Solutions page, e.g. /solutions/#document-intelligence. */
  id: ServiceId;
  name: string;
  /** What it means, in plain language. */
  meaning: string;
  problems: readonly string[];
  builds: readonly string[];
  useCases: readonly string[];
  outcome: string;
  technologies: string;
  cta: string;
}

export interface TitledText {
  title: string;
  body: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Contact and company details. While a value is an empty string, the line that
 * would show it is left off the page instead of rendering a placeholder.
 * Page titles and descriptions live in each page's own HTML file.
 */
export const SITE_META = {
  name: "LogiQore AI",
  /** Registered company name, shown in the footer's legal line. */
  legalName: "LogiQore AI Technologies Private Limited",
  url: "https://logiqore-five.vercel.app",
  email: "support.logiqore@gmail.com" as string,
  city: "Chennai" as string,
  /** Company page address. The LinkedIn link stays hidden until this is filled in. */
  linkedin: "" as string,
  /** Completes the sentence "…will be in touch within ___", e.g. "one working day". */
  responseTime: "one working day" as string,
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products/" },
  { label: "Solutions", href: "/solutions/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const NAV_CTA = { label: "Let's Talk", href: "/contact/" } as const;

/** Links to the contact form with the area of interest already chosen. */
export const contactAbout = (interest: string) => `/contact/?interest=${encodeURIComponent(interest)}`;

export const HERO = {
  heading: ["Think Deeper.", "Build Smarter."],
  body: "We engineer intelligent software that solves complex business problems.",
  primaryCta: { label: "Let's Talk", href: "/contact/" },
  secondaryCta: { label: "Explore Our Solutions", href: "/solutions/" },
} as const;

export const CUBE_PUZZLE = {
  hint: "Drag a row to turn it. Bring the gold together.",
  solved: (turns: number) => `Solved in ${turns} ${turns === 1 ? "turn" : "turns"}.`,
  shuffle: "Shuffle",
  solve: "Solve it",
  instructions:
    "Cube puzzle: bring the nine gold tiles to one side. Press R, L, U, D, F or B to turn a side, with Shift to turn it back. Arrow keys look around.",
} as const;

export const WHAT_WE_DO = {
  heading: "One company, two ways of building",
  engineering: {
    title: "AI Engineering & Solutions",
    body: "We design, engineer and deploy intelligent software tailored to real business challenges.",
    cta: { label: "Explore Our Solutions", href: "/solutions/" },
  },
  products: {
    title: "AI Products",
    status: "In development",
    body: "We are developing our own AI-powered products to make complex work simpler and more intelligent.",
    cta: { label: "See our approach to products", href: "/products/" },
  },
} as const;

export const CAPABILITIES = {
  heading: "What we build",
} as const;

export const SERVICES: readonly Service[] = [
  {
    id: "ai-applications",
    name: "AI Application Development",
    meaning:
      "Applications where AI does useful work, not demos with a chat box attached. That covers the interface people use, the models behind it and the checks that keep answers dependable.",
    problems: ["Skilled people spend hours on routine reading and writing", "An AI prototype works in a demo but not in daily use"],
    builds: ["Assistants for staff and customers", "Tools that draft, classify and summarise", "AI features inside software you already have"],
    useCases: ["Answering customer questions", "Drafting reports and proposals", "Reviewing long documents"],
    outcome: "Routine thinking takes minutes, and people keep their time for judgement.",
    technologies: "Python, TypeScript, React, commercial and open language models",
    cta: "Discuss an AI application",
  },
  {
    id: "llm-rag",
    name: "LLM & RAG Engineering",
    meaning:
      "Large language models (LLMs) know a lot about the world and nothing about your business. Retrieval-augmented generation (RAG) connects them to your documents and data, so answers come from your material and can be checked.",
    problems: ["The answer exists, but nobody can find it", "General AI tools give confident answers you can't verify"],
    builds: ["Question answering over internal documents", "Search that understands meaning, not only keywords", "Tests that measure answer quality"],
    useCases: ["Policy and compliance questions", "Technical support knowledge", "Research across large archives"],
    outcome: "People act on answers they can trace back to a source.",
    technologies: "Vector and keyword search, embeddings, reranking, evaluation suites",
    cta: "Discuss your knowledge base",
  },
  {
    id: "agents-automation",
    name: "AI Agents & Workflow Automation",
    meaning:
      "Agents can read a request, look things up, use your other systems and prepare the result. We design them with clear limits, so a person stays in charge of the decisions that carry risk.",
    problems: ["Requests wait in an inbox only one person can untangle", "The same details are typed into several systems"],
    builds: ["Sorting and routing for incoming requests", "Agents that work across your existing tools", "Approval steps for sensitive actions"],
    useCases: ["Customer and supplier requests", "Order and case handling", "Preparing work for approval"],
    outcome: "Work keeps moving, and nothing important happens without approval.",
    technologies: "Tool-using language models, workflow engines, APIs and webhooks",
    cta: "Discuss a workflow",
  },
  {
    id: "document-intelligence",
    name: "Document Intelligence",
    meaning:
      "Business documents hold information that someone usually has to retype. We build systems that read them, pull out the details you need and flag anything uncertain for a person to check.",
    problems: ["Staff retype details from PDFs and scans", "Errors surface weeks later, when they cost more to fix"],
    builds: ["Readers for scanned and digital documents", "Tables and forms turned into structured data", "Review screens for uncertain details"],
    useCases: ["Invoices and purchase orders", "Contracts and applications", "Comparing versions of a document"],
    outcome: "Information arrives checked and ready to use, instead of waiting to be typed.",
    technologies: "Text recognition, layout analysis, vision-capable language models",
    cta: "Discuss your documents",
  },
  {
    id: "custom-software",
    name: "Custom Software Development",
    meaning:
      "Not every problem needs AI. We also build the web applications, internal tools and integrations that a business runs on, and we'll tell you when the simpler option is the better one.",
    problems: ["A critical process lives in one fragile spreadsheet", "Off-the-shelf tools almost fit, and people work around the gap"],
    builds: ["Web applications and customer portals", "Internal tools and dashboards", "Connections between existing systems"],
    useCases: ["Operations and stock", "Customer self-service", "Reporting across departments"],
    outcome: "The process fits your business, and it no longer depends on one person.",
    technologies: "TypeScript, React, Node.js, Python, PostgreSQL",
    cta: "Discuss a software project",
  },
  {
    id: "cloud-infrastructure",
    name: "Cloud & Infrastructure",
    meaning:
      "Software only counts once it's running safely for the people who need it. We set up the hosting, releases, monitoring and access controls, and keep an eye on what it all costs.",
    problems: ["Every release feels risky", "Cloud bills grow and nobody can say why"],
    builds: ["Cloud setup and deployment", "Automated releases and monitoring", "Cost and security reviews"],
    useCases: ["Taking a prototype into production", "Moving existing systems to the cloud", "Preparing for growth"],
    outcome: "Systems stay up, problems are seen early and spending makes sense.",
    technologies: "AWS, Azure, Google Cloud, Docker, infrastructure as code",
    cta: "Discuss your infrastructure",
  },
];

export const PROCESS = {
  heading: "How we work",
  steps: [
    { title: "Discover", body: "Understand the problem and what success looks like." },
    { title: "Design", body: "Settle the architecture and the plan." },
    { title: "Engineer", body: "Build in stages you can try early." },
    { title: "Deploy", body: "Put it into production safely." },
    { title: "Evolve", body: "Measure it, then improve it." },
  ] satisfies TitledText[],
} as const;

export const AUDIENCE = {
  heading: "Who we work with",
  items: [
    { title: "Startups", body: "Turn an idea into a first product customers can use." },
    { title: "Growing Businesses", body: "Replace processes that no longer keep up." },
    { title: "Established Enterprises", body: "Bring AI into the systems you already run, with proper controls." },
  ] satisfies TitledText[],
} as const;

export const ABOUT_TEASER = {
  heading: "The hard part is rarely the model. It's understanding the problem.",
  cta: { label: "About LogiQore", href: "/about/" },
} as const;

export const CTA_BAND = {
  heading: "Complex problems deserve deeper thinking.",
  body: "Let's turn your next idea into an intelligent solution.",
  cta: { label: "Start a Conversation", href: "/contact/" },
} as const;

export const SOLUTIONS_PAGE = {
  heading: "Solutions engineered around the problem",
  lead: "Six capabilities for startups, growing businesses and established enterprises. Most projects combine two or three of them.",
  problemsLabel: "Problems it solves",
  buildsLabel: "What we build",
  useCasesLabel: "Typical uses",
  technologiesLabel: "Technologies",
  /** The gold step is where the reasoning, or the human decision, happens. */
  flows: {
    "ai-applications": { steps: ["Request", "Context", "Model", "Checks", "Result"], gold: 2 },
    "llm-rag": { steps: ["Question", "Search your documents", "Relevant passages", "Written answer", "Source shown"], gold: 3 },
    "agents-automation": { steps: ["Read the request", "Look things up", "Prepare the result", "A person approves", "Update your systems"], gold: 3 },
  },
} as const;

/** An invented invoice, read by a script. */
export const INVOICE_DEMO = {
  heading: "Try it: reading an invoice",
  supplier: "Blue Heron Stationers",
  total: "₹41,200",
  question: "The due date is smudged. Which is right?",
  dates: ["12 January", "17 January"],
  reading: "Reading the invoice…",
  waiting: "When the software isn't sure, it asks a person.",
  done: "Done. Nobody had to type it in.",
  replay: "Play again",
  note: "A made-up invoice and a scripted demo, to show the idea.",
} as const;

export const PRODUCTS_PAGE = {
  status: "In development",
  heading: "Our own products, built with the same depth",
  lead: "We are developing our own AI-powered products to make complex work simpler and more intelligent. None has launched yet. This is how we decide what deserves to be built.",
  beliefsHeading: "What makes an AI product useful",
  beliefs: [
    { title: "It removes a job", body: "If people still have to check everything it does, it has only moved the work." },
    { title: "It knows its limits", body: "A useful product says when it isn't sure, and makes it easy for a person to decide." },
    { title: "It fits the working day", body: "The best tool is the one people already have open. It should join their routine, not replace it." },
    { title: "It earns its price", body: "The value should be plain without a slide deck to explain it." },
  ] satisfies TitledText[],
  pathHeading: "How a problem becomes a product",
  path: [
    { title: "Find a problem that keeps coming back", body: "We look for work that is slow, costly and repeated in many businesses, then talk to the people who do it." },
    { title: "Test the idea before the technology", body: "We sketch the simplest version and check that it would change someone's day. Many ideas should stop here." },
    { title: "Engineer it to be relied on", body: "Only then do we build, measuring accuracy, speed and cost against real work." },
  ] satisfies TitledText[],
  commitment: "We would rather launch one product people rely on than announce five they forget.",
  commitmentBody: "When there is something you can use, you'll find it here. Until then, we won't show invented features, users or launch dates.",
  collaborateHeading: "Know a problem worth a product?",
  collaborateBody: "If your industry has a problem that nobody has solved well, we'd like to hear about it and explore building the answer together.",
  collaborateCta: "Propose a collaboration",
} as const;

export const FAQ = {
  heading: "Common questions",
  items: [
    {
      id: "technical-team",
      question: "Do we need a technical team of our own?",
      answer:
        "No. We work with whoever knows the problem best and take care of the technical side. If you do have engineers, we're happy to work alongside them.",
    },
    {
      id: "company-size",
      question: "Is this only for large companies?",
      answer: "Not at all. What matters is a real problem worth solving, not the size of the organisation behind it.",
    },
    {
      id: "timeline",
      question: "How long does a project take?",
      answer:
        "It depends on the problem. We agree on clear goals at the start and review progress with you every week, so you always know where things stand.",
    },
    {
      id: "ownership",
      question: "Who owns what you build for us?",
      answer:
        "You do. You keep everything we build for you, and we explain how it works so you don't have to depend on us.",
    },
  ] satisfies FaqItem[],
} as const;

export const ABOUT_PAGE = {
  heading: "We think first. Then we engineer.",
  lead: "LogiQore AI is a new AI engineering and product company from Chennai. We build custom AI software for businesses, and we are developing products of our own.",
  meaningHeading: "What LogiQore means",
  meaning: [
    "Logic, taken to the core. The name stands for deep analysis: looking past the surface of a problem until its real shape is clear.",
    "Our Q says the same thing. The circle is the problem, seen from every side. The gold line is the idea that cuts through it.",
  ],
  whyHeading: "Why we build AI software",
  why: [
    "Businesses still run on paper, inboxes and spreadsheets that people quietly hold together. AI can now take on much of that work, but only when it's engineered with care.",
    "Plenty of AI looks impressive in a demo and falls apart in daily use. The hard part is rarely the model. It's understanding the problem, connecting to the systems a business already runs, and making the result dependable enough to trust. That is the work we started LogiQore to do.",
  ],
  principlesHeading: "How we engineer",
  principles: [
    { title: "Problem first", body: "We start with what needs to change, then choose the technology. Sometimes the answer isn't AI." },
    { title: "A person stays in charge", body: "When the software isn't sure, it asks. It doesn't guess." },
    { title: "Plain language", body: "If we can't explain it simply, we haven't understood it yet." },
    { title: "Yours to keep", body: "What we build for you belongs to you, and you'll know how it works." },
  ] satisfies TitledText[],
  visionHeading: "Technology should make people better at thinking, not excuse them from it.",
  vision: "That is the future we want to help build: software that carries the routine, shows its reasoning and leaves people with better decisions to make. We're at the start, and we'd rather say so than borrow someone else's logos. When we have client work we're allowed to share, we'll publish it.",
} as const;

export const CONTACT = {
  heading: "Tell us what you're trying to solve.",
  lead: "Whether you're building a new product, exploring AI or looking for an engineering partner, a few lines are enough to start.",
  form: {
    nameLabel: "Name",
    emailLabel: "Business email",
    detailsLabel: "Add more details (optional)",
    companyLabel: "Company",
    websiteLabel: "Website",
    interestLabel: "Area of interest",
    interests: [...SERVICES.map((s) => s.name), "Product collaboration", "Something else"],
    budgetLabel: "Budget",
    budgetPlaceholder: "Choose a range",
    budgets: ["Under $2,500", "$2,500 – $5,000", "$5,000 – $10,000", "$10,000 – $25,000", "$25,000+", "Not decided yet"],
    messageLabel: "Project details",
    messagePlaceholder: "What's the problem, who does it affect, and what would a good result look like?",
    submitLabel: "Start the conversation",
    submittingLabel: "Sending…",
    privacyNote: "We'll only use your details to reply to you. ",
    privacyLinkLabel: "Read our privacy policy",
    errors: {
      nameRequired: "Enter your name.",
      emailRequired: "Enter your business email address.",
      emailInvalid: "Check the email address. It should look like name@company.com.",
      websiteInvalid: "Check the web address. It should look like company.com.",
      interestRequired: "Choose the closest area. \"Something else\" is fine.",
      messageRequired: "Tell us a little about your project.",
      generic: SITE_META.email
        ? `Your message wasn't sent. Please try again, or write to ${SITE_META.email}.`
        : "Your message wasn't sent. Please try again in a moment.",
    },
    successTitle: "Message sent.",
    successBody: SITE_META.responseTime
      ? `Thank you. Someone from our team will reply within ${SITE_META.responseTime}.`
      : "Thank you. Someone from our team will be in touch.",
  },
  next: {
    heading: "What happens next",
    steps: [
      "We read your message.",
      SITE_META.responseTime ? `We reply within ${SITE_META.responseTime}.` : "We reply by email.",
      "We talk, and tell you honestly if we can help.",
    ],
  },
  emailLabel: "Email",
  locationLabel: "Based in",
  linkedinLabel: "LinkedIn",
} as const;

export const PRIVACY_HREF = "/privacy/";

export const FOOTER = {
  tagline: "Think deeper. Build smarter.",
  secondTagline: "Intelligence engineered. Innovation delivered.",
  exploreHeading: "Explore",
  exploreLinks: NAV_LINKS,
  servicesHeading: "Solutions",
  servicesLinks: SERVICES.map((s) => ({ label: s.name, href: `/solutions/#${s.id}` })),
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
  lastUpdated: "25 December 2026",
  intro: `This policy explains what ${SITE_META.name} collects when you use this website, why, who helps us handle it, and how you can ask us to change or delete it. We've kept it short and in plain language.`,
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
          "your work email address",
          "your company name and website, if you give them",
          "what you're interested in, and your budget range if you choose one",
          "what you tell us about your project",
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
