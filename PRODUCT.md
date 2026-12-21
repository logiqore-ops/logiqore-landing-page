# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Operations and business leaders (heads of operations, COOs, owners, managers) at organisations with a workflow problem that is slowing their team down. They are not technical and do not need their own technical team. They arrive evaluating whether LogiQore can be trusted to work inside their business, and their job on the site is to understand the offer quickly and start a conversation.

## Product Purpose

LogiQore is a forward deployed engineering company. It sends experienced engineers to work inside a client's team: they learn how the business really runs, build what it needs on site, and stay until it works. The website is a single-page marketing site whose success is a qualified enquiry through the contact form.

## Positioning

The engineers sit with the client's staff rather than building from a distance. Needs are observed first-hand instead of written down and passed along, progress is shown every week, problems are fixed on the spot, and at the end the client owns everything and can run it without LogiQore.

## Operating Context

- Engagement follows four steps: Listen, Build together, Launch, Hand over.
- LogiQore works with whoever knows the work best: operations leads, managers and front-line staff.
- The site is one page with anchor navigation (Why us, How it works, Questions) and one conversion action: "Get in touch" leading to the contact form.

## Capabilities and Constraints

- What gets built: AI and automation solutions, built inside the client's team. (Confirmed by the owner.)
- Open: the owner's answer also suggested a second kind of work alongside AI/automation, but did not name it. Not yet confirmed.
- Open: there is an idea of LogiQore building its own products. This is an idea, not a current offering; do not present it as one.
- Company is pre-launch.
- Stack in place: React 19, Vite, Tailwind CSS 4. All site copy lives in `src/lib/content.ts`.
- Contact form saves submissions to the Supabase table `contact_submissions` (SQL in `supabase/migrations/`, insert-only for the public key), configured by `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example`). Without them, a production build shows an error instead of a false success; only local development simulates a send.
- Contact email: support.logiqore@gmail.com (set in `SITE_META`, `src/lib/content.ts`). City: Chennai (footer). Reply promise after a form message: within one working day.
- Open: which sectors LogiQore serves. The placeholder industries section was removed from the site; do not list sectors until they are confirmed.
- Privacy policy lives at `/privacy/` (`privacy/index.html`, copy in `PRIVACY` in `src/lib/content.ts`), linked from the footer and under the contact form. It is a plain-language draft written for India's DPDP Act 2023 and has not had legal review. The owner confirmed the 24-month retention period and the 30-day reply promise; it names Vercel as the host.
- Open: LinkedIn, X / Twitter and Terms have no real destinations yet, so the footer does not link to them.

## Brand Commitments

- Name: LogiQore AI (owner's decision; older notes in this file say "LogiQore"). The logo wordmark stays "LOGIQORE". Registered company name: LogiQore AI Technologies Private Limited (used in the footer legal line). Domain: logiqore.com is intended but not yet owned or connected (it redirects to a sale listing); the site runs at logiqore-five.vercel.app, and every absolute URL (meta tags, `SITE_META.url`, sitemap, robots.txt) uses that address until the domain is connected.
- Logo: the LQ monogram and LOGIQORE wordmark from the brand identity sheet. The shape follows the sheet; the colours do not. By the owner's decision the logo uses the site's black #121211 and orange #FF4F1A, not the sheet's navy and blue.
- Headline: "Engineers, deployed where the work is."
- Voice: plain language, no jargon, direct and honest ("If we can't explain it simply, we haven't understood it yet.").
- Four promises: We're in the room. Progress, every week. We speak your language. It's yours to keep.

## Evidence on Hand

- No clients, case studies, testimonials or metrics exist yet.
- The fictional client logo strip was removed from the site. No client proof may be invented to replace it.
- Existing assets: the logo geometry traced from the owner's second brand identity sheet ("Enterprise AI & IT": slanted L beside a rounded-square Q; supplied in chat, not saved in the project; the older AI Studio sheet it superseded has been removed) (`src/lib/brandMark.ts`, used by `src/components/BrandLogo.tsx`, the 3D hero mark and `public/favicon.svg`).

## Product Principles

1. Speak to a non-technical operations leader; anything they would need translated does not belong.
2. Claim only what is true today. Pre-launch means no implied client roster or track record.
3. The differentiator is presence: engineers inside the team, not a distant vendor.
4. One clear next step: start a conversation.
5. Ownership stays with the client; nothing depends on LogiQore after handover.
