// Emails the team when a new contact form submission is saved.
// Triggered by a Supabase Database Webhook on INSERT into public.contact_submissions.
// Sends through Brevo's transactional email API.
// Secrets (Edge Functions > Secrets): BREVO_API_KEY (required),
// NOTIFY_TO and NOTIFY_FROM (optional overrides; NOTIFY_FROM must be a
// verified sender in Brevo).

const BREVO_API_KEY = Deno.env.get("BREVO_API_KEY");
const TO = Deno.env.get("NOTIFY_TO") ?? "support.logiqore@gmail.com";
const FROM = Deno.env.get("NOTIFY_FROM") ?? "support.logiqore@gmail.com";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const oneLine = (v: unknown) => String(v ?? "").replace(/\s+/g, " ").trim();

Deno.serve(async (req) => {
  const payload = await req.json().catch(() => null);
  const id = payload?.record?.id;
  if (payload?.type !== "INSERT" || payload?.table !== "contact_submissions" || !UUID.test(String(id))) {
    return new Response("ignored", { status: 200 });
  }
  if (!BREVO_API_KEY) return new Response("BREVO_API_KEY is not set", { status: 500 });

  // Re-read the row instead of trusting the request body, so a forged call
  // can't make this function email arbitrary content.
  const rowRes = await fetch(
    `${Deno.env.get("SUPABASE_URL")}/rest/v1/contact_submissions?id=eq.${id}&select=*`,
    { headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` } },
  );
  const r = rowRes.ok ? (await rowRes.json())[0] : null;
  if (!r) return new Response("not found", { status: 404 });

  const rows: [string, unknown][] = [
    ["Name", r.name],
    ["Company", r.company],
    ["Email", r.email],
    ["Website", r.website],
    ["Interested in", r.interest],
    ["Budget", r.budget],
    ["Message", r.message],
    ["Page", r.page_url],
    ["Received", r.created_at],
  ];
  const html =
    `<h2>New enquiry from the website</h2><table>` +
    rows
      .map(([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;vertical-align:top"><b>${k}</b></td>` +
        `<td style="padding:4px 0;white-space:pre-wrap">${esc(v) || "—"}</td></tr>`
      )
      .join("") +
    `</table><p>Reply to this email to answer ${esc(r.name)} directly.</p>`;
  const text = rows.map(([k, v]) => `${k}: ${v ?? "-"}`).join("\n");
  const subject = `New enquiry: ${oneLine(r.name)}${r.company ? ` (${oneLine(r.company)})` : ""}`.slice(0, 200);

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      sender: { name: "LogiQore website", email: FROM },
      to: [{ email: TO }],
      replyTo: { email: r.email, name: oneLine(r.name) },
      subject,
      htmlContent: html,
      textContent: text,
    }),
  });
  if (!res.ok) {
    console.error("Brevo error", res.status, await res.text());
    return new Response("send failed", { status: 502 });
  }
  return new Response("sent", { status: 200 });
});
