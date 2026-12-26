export interface ContactSubmission {
  name: string;
  email: string;
  company: string;
  website: string;
  interest: string;
  budget: string;
  message: string;
}

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim().replace(/\/+$/, "");
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();
const TABLE = "contact_submissions";

/** True when the Supabase project URL and anon key are both configured. */
export const isContactBackendConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

/**
 * Saves a contact form submission to the Supabase `contact_submissions` table
 * through its REST API. The anon key can only insert rows (see
 * supabase/migrations), so it is safe to ship in the browser bundle.
 */
export async function submitContact(data: ContactSubmission): Promise<void> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) throw new Error("no-backend");

  const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      // Legacy anon keys are JWTs and also go in Authorization; the newer
      // "sb_publishable_..." keys must only be sent as apikey.
      ...(SUPABASE_ANON_KEY.startsWith("eyJ") ? { Authorization: `Bearer ${SUPABASE_ANON_KEY}` } : {}),
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      company: data.company || null,
      website: data.website || null,
      interest: data.interest || null,
      budget: data.budget || null,
      message: data.message,
      page_url: window.location.href.slice(0, 500),
      user_agent: navigator.userAgent.slice(0, 500),
    }),
  });

  if (!res.ok) throw new Error(`send-failed-${res.status}`);
}
