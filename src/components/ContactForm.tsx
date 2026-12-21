import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT, PRIVACY_HREF } from "@/src/lib/content";
import { Button } from "@/src/components/ui/Button";
import { isContactBackendConfigured, submitContact } from "@/src/lib/submitContact";

interface FormErrors {
  name?: string;
  email?: string;
  general?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PANEL = "rounded-[8px] border border-rule-dark bg-ink-2 px-[22px] py-[28px] md:p-9 xl:p-11";
const LABEL = "type-label block text-on-dark-muted";
const INPUT =
  "contact-input mt-2 block min-h-[48px] w-full rounded-none bg-transparent py-3 text-paper placeholder:text-on-dark-muted";
const FIELD_ERROR = "type-small mt-2 text-accent-soft";

function emailError(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return CONTACT.form.errors.emailRequired;
  if (!EMAIL_PATTERN.test(trimmed)) return CONTACT.form.errors.emailInvalid;
  return undefined;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  /** Honeypot: hidden from people, often filled in by spam bots. */
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const next: FormErrors = {};
    if (!name.trim()) next.name = CONTACT.form.errors.nameRequired;
    const emailProblem = emailError(email);
    if (emailProblem) next.email = emailProblem;

    if (next.name || next.email) {
      setErrors(next);
      (next.name ? nameRef : emailRef).current?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      if (website.trim()) {
        // Likely a bot: pretend it worked without saving anything.
      } else if (isContactBackendConfigured) {
        await submitContact({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          message: message.trim(),
        });
      } else if (import.meta.env.DEV) {
        // Local development only: nothing is saved. A production build without
        // the Supabase settings shows the error state instead of a false success.
        console.warn("[ContactForm] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not set; simulating a send in dev.");
        await new Promise((resolve) => window.setTimeout(resolve, 400));
      } else {
        throw new Error("no-backend");
      }
      setSubmitted(true);
    } catch {
      setErrors({ general: CONTACT.form.errors.generic });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className={`${PANEL} flex min-h-[320px] flex-col items-start justify-center outline-none`}
      >
        <h3 className="type-h2 text-paper">{CONTACT.form.successTitle}</h3>
        <p className="type-lead mt-4 max-w-[36ch] text-on-dark-soft">{CONTACT.form.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={PANEL}>
      <div className="grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={LABEL}>
            {CONTACT.form.nameLabel}
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            maxLength={200}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder={CONTACT.form.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={INPUT}
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className={FIELD_ERROR}>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className={LABEL}>
            {CONTACT.form.companyLabel}
          </label>
          <input
            id="contact-company"
            maxLength={200}
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={CONTACT.form.companyPlaceholder}
            className={INPUT}
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="contact-email" className={LABEL}>
            {CONTACT.form.emailLabel}
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            maxLength={320}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            onBlur={() => {
              if (email.trim()) setErrors((prev) => ({ ...prev, email: emailError(email) }));
            }}
            placeholder={CONTACT.form.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={INPUT}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className={FIELD_ERROR}>
              {errors.email}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="contact-message" className={LABEL}>
            {CONTACT.form.messageLabel}
          </label>
          <textarea
            id="contact-message"
            maxLength={5000}
            name="message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={CONTACT.form.messagePlaceholder}
            className={`${INPUT} resize-y`}
          />
        </div>

        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {errors.general && (
          <p role="alert" className="type-small text-accent-soft md:col-span-2">
            {errors.general}
          </p>
        )}

        <div className="pt-1 md:col-span-2">
          <Button
            type="submit"
            variant="paper"
            aria-disabled={submitting}
            showArrow={!submitting}
            className="w-full sm:w-auto"
          >
            {submitting ? CONTACT.form.submittingLabel : CONTACT.form.submitLabel}
          </Button>
          <p className="type-small mt-4 text-on-dark-muted">
            {CONTACT.form.privacyNote}
            <a href={PRIVACY_HREF} className="text-accent-soft underline underline-offset-4">
              {CONTACT.form.privacyLinkLabel}
            </a>
            .
          </p>
        </div>
      </div>
    </form>
  );
}
