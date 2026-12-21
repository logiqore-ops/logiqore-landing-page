# LogiQore AI landing page

The marketing site for LogiQore AI (live at logiqore-five.vercel.app until logiqore.com is connected): a single page plus a privacy policy at `/privacy/`. Built with React 19, Vite and Tailwind CSS 4.

## Run locally

Needs [Bun](https://bun.sh). `npm install` fails because of a peer-dependency clash between esbuild and Vite 8.

```bash
bun install
cp .env.example .env.local   # then fill in the two Supabase values
bun run dev                  # http://localhost:3000
```

Without the Supabase values, the contact form fakes a successful send in development and shows an error in a production build.

Other scripts: `bun run build` (output in `dist/`), `bun run preview`, `bun run lint` (type-check).

## Where things live

- **Page copy:** `src/lib/content.ts`. All text, including the privacy policy (`PRIVACY`) and contact details (`SITE_META`).
- **Brand and product decisions:** `PRODUCT.md`.
- **Pages:** `index.html` (landing page, `src/App.tsx`) and `privacy/index.html` (`src/components/PrivacyPage.tsx`). Both are build entries in `vite.config.ts`.

## Contact form

Submissions are saved to the Supabase table `contact_submissions` (`supabase/migrations/`). The public key can only insert rows; read them in the Supabase Table Editor.

A Database Webhook on new rows calls the Edge Function `supabase/functions/notify-contact`, which emails the enquiry to the support address through Brevo. It needs the `BREVO_API_KEY` secret in Supabase (Edge Functions → Secrets). Brevo keys expire after 90 days without use, so if alerts stop, create a new key and update the secret.

## Deploying

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` on the host, run `bun run build`, and serve `dist/`.
