# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Founders, business leaders and technology buyers at startups, growing businesses and established organisations, in any country. Some are technical and some aren't. They arrive with an idea or a problem, want to know what LogiQore AI can build and whether to trust it, and their next step is to start a conversation.

## Product Purpose

LogiQore AI is an AI engineering company with two sides: custom AI solutions for clients (available now) and AI products of its own (in development, none launched). The website's success is a qualified enquiry through the contact form.

## Positioning

A company that builds AI products and has the engineering ability to deliver custom solutions, rather than a typical outsourcing agency. The differentiator is engineering depth and honesty, not marketing claims. The owner chose this direction on 25 December 2026; it replaced the earlier "engineers deployed inside your team" positioning.

## Operating Context

- Projects follow five stages: Discover, Design, Engineer, Deploy, Evolve.
- Pages: Home, Products, Solutions, About, Contact, Privacy. One conversion action, leading to the contact form at `/contact/`: "Let's Talk" in the navigation and hero, "Start a Conversation" at the foot of a page. Links from a service choose its area of interest in the form.

## Capabilities and Constraints

- Six services are listed: AI applications, LLM and RAG engineering, agents and automation, document intelligence, custom software, cloud and infrastructure. They come from the strategy the owner chose; the owner has not yet confirmed that each can be delivered today.
- Own products: a stated direction, with nothing launched. The Products page says so and shows no mock screens (the owner found the repeated interface drawing monotonous, 25 December 2026); its one graphic narrows many squares to a single gold one. Do not show a product, screenshot or launch date until it is real.
- Company is pre-launch.
- Stack in place: React 19, Vite, Tailwind CSS 4. All site copy lives in `src/lib/content.ts`.
- Contact form saves submissions to the Supabase table `contact_submissions` (SQL in `supabase/migrations/`, insert-only for the public key), configured by `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example`). Without them the form shows an error; it never pretends to have sent.
- Contact email: support.logiqore@gmail.com (set in `SITE_META`, `src/lib/content.ts`). City: Chennai (footer and About page). Reply promise after a form message: within one working day.
- Open: which sectors LogiQore serves. The placeholder industries section was removed from the site; do not list sectors until they are confirmed.
- Privacy policy lives at `/privacy/` (`privacy/index.html`, copy in `PRIVACY` in `src/lib/content.ts`), linked from the footer and under the contact form. It is a plain-language draft written for India's DPDP Act 2023 and has not had legal review. The owner confirmed the 24-month retention period and the 30-day reply promise; it names Vercel as the host.
- Open: LinkedIn has no address yet; its links appear once `SITE_META.linkedin` is set. X / Twitter and Terms have no destinations either. hello@logiqore.com must not be shown until the company owns logiqore.com.

## Brand Commitments

- Name: LogiQore AI (owner's decision; older notes in this file say "LogiQore"). The logo wordmark stays "LOGIQORE". Registered company name: LogiQore AI Technologies Private Limited (used in the footer legal line). Domain: logiqore.com is intended but not yet owned or connected (it redirects to a sale listing); the site runs at logiqore-five.vercel.app, and every absolute URL (meta tags, `SITE_META.url`, sitemap, robots.txt) uses that address until the domain is connected.
- Tagline: "Think Deeper. Build Smarter." (hero headline and footer). "Intelligence engineered. Innovation delivered." may appear beside it.
- Logo: LOGIQORE with a geometric Q: a bold ring with a gold line cutting through it ("Clean cut", chosen by the owner on 25 December 2026). Use the black wordmark on white and the white wordmark on black, both with the gold line. Use it only as the logo, not as page artwork (the owner had the large Q drawing removed). The Q also stands alone in black, white or gold.
- Palette, chosen by the owner on 25 December 2026: black #111111, white #FFFFFF, champagne gold #C6A56B, warm ivory #F5F3EF, grey #737373, border #E5E5E5, dark grey #252525. Roughly 60% white, 30% black, 10% gold. No blues, purples, neon or gradients.
- Gold is for shapes, lines and icons. On white or ivory it is too light for text (2.3:1), so gold text appears only on black.
- Typeface: Albert Sans throughout, medium weight and tight for headings.
- Motion: small and tied to loading or scrolling. Everything is still when the visitor prefers reduced motion.
- Keep the home page minimal (owner's request, 25 December 2026): few words, no decorative drawings. The one visual is the playable 3D cube in the hero (`CubePuzzle`): bring the gold tiles to one side and it opens to show a gold core. The owner rejected ring artwork and a story-style demo there.
- Do not change this direction without asking the owner.
- Sample documents and interface drawings are invented and labelled as such on the page.
- Voice: confident but plain and honest. Technical terms are fine when explained ("If we can't explain it simply, we haven't understood it yet.").

## Evidence on Hand

- No clients, case studies, testimonials or metrics exist yet.
- The fictional client logo strip was removed from the site. No client proof may be invented to replace it.
- Existing assets: the logo files in `public/brand/`, drawn for this site; the same geometry is in `src/lib/brandMark.ts`.

## Product Principles

1. Explain any technical term where it first matters.
2. Claim only what is true today: no implied clients, track record or launched products.
3. Show engineering depth through specifics, not adjectives.
4. One clear next step: start a conversation.
5. Clients own what is built for them.
