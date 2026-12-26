import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { CONTACT, PRIVACY_HREF } from "@/src/lib/content";
import { BrandSymbol } from "@/src/components/BrandLogo";
import { Button } from "@/src/components/ui/Button";
import { isContactBackendConfigured, submitContact, type ContactSubmission } from "@/src/lib/submitContact";

const { form: COPY } = CONTACT;

const EMPTY: ContactSubmission = {
  name: "",
  email: "",
  company: "",
  website: "",
  interest: "",
  budget: "",
  message: "",
};

type FieldName = keyof ContactSubmission;
type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEBSITE_PATTERN = /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i;

const LABEL = "type-small block font-medium";

/** Solution pages link here with ?interest=…, so the visitor doesn't have to choose again. */
function initialValues(): ContactSubmission {
  const interest = new URLSearchParams(window.location.search).get("interest") ?? "";
  return COPY.interests.includes(interest) ? { ...EMPTY, interest } : EMPTY;
}

/** In the order they appear, so the first problem gets the focus. */
const VALIDATORS: Partial<Record<FieldName, (value: string) => string | undefined>> = {
  name: (v) => (v ? undefined : COPY.errors.nameRequired),
  email: (v) => {
    if (!v) return COPY.errors.emailRequired;
    return EMAIL_PATTERN.test(v) ? undefined : COPY.errors.emailInvalid;
  },
  interest: (v) => (v ? undefined : COPY.errors.interestRequired),
  message: (v) => (v ? undefined : COPY.errors.messageRequired),
  website: (v) => (!v || WEBSITE_PATTERN.test(v) ? undefined : COPY.errors.websiteInvalid),
};

function FieldError({ name, children }: { name: FieldName; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={`contact-${name}-error`} role="alert" className="type-small mt-2 font-medium">
      {children}
    </p>
  );
}

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [failed, setFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  /** Honeypot: hidden from people, often filled in by spam bots. */
  const [trap, setTrap] = useState("");

  const formRef = useRef<HTMLFormElement>(null);
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  /** Set at once, unlike state, so a double click can't send twice. */
  const sendingRef = useRef(false);

  /** Ready to type on arrival. Not on touch screens, where it would open the keyboard over the page. */
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    formRef.current?.querySelector<HTMLInputElement>("#contact-name")?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  /** Everything an input, select or textarea needs to be wired to its field. */
  const field = (name: FieldName) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: (e: { target: { value: string } }) => {
      setValues((prev) => ({ ...prev, [name]: e.target.value }));
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    },
    onBlur: () => {
      const value = values[name].trim();
      if (value) setErrors((prev) => ({ ...prev, [name]: VALIDATORS[name]?.(value) }));
    },
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingRef.current) return;

    const data = Object.fromEntries(
      Object.entries(values).map(([name, value]) => [name, value.trim()])
    ) as unknown as ContactSubmission;

    const problems: FieldErrors = {};
    for (const [name, validate] of Object.entries(VALIDATORS) as [FieldName, (v: string) => string | undefined][]) {
      const problem = validate(data[name]);
      if (problem) problems[name] = problem;
    }
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) {
      if (first === "website") detailsRef.current!.open = true; // A closed section can't take the focus.
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    sendingRef.current = true;
    setFailed(false);
    setSubmitting(true);
    try {
      if (trap.trim()) {
        // Likely a bot: pretend it worked without saving anything.
      } else if (isContactBackendConfigured) {
        await submitContact(data);
      } else {
        throw new Error("VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are not set (see README.md)");
      }
      setSubmitted(true);
    } catch (error) {
      console.error("[ContactForm]", error);
      setFailed(true);
    } finally {
      sendingRef.current = false;
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="on-black flex min-h-[520px] flex-col items-start justify-between p-8 md:p-12"
      >
        <BrandSymbol className="w-24" />
        <div>
          <h2 className="type-h2">{COPY.successTitle}</h2>
          <p className="type-lead mt-4 max-w-[36ch] text-muted">{COPY.successBody}</p>
        </div>
      </div>
    );
  }

  const text = (name: "name" | "email" | "company" | "website", label: string, props: InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={`contact-${name}`} className={LABEL}>
        {label}
      </label>
      <input {...field(name)} type="text" {...props} className="field" />
      <FieldError name={name}>{errors[name]}</FieldError>
    </div>
  );

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="grid gap-6 md:grid-cols-2">
        {text("name", COPY.nameLabel, { autoComplete: "name", required: true, maxLength: 200 })}
        {text("email", COPY.emailLabel, { type: "email", autoComplete: "email", required: true, maxLength: 320 })}
      </div>

      <fieldset className="mt-8" aria-describedby={errors.interest ? "contact-interest-error" : undefined}>
        <legend className={LABEL}>{COPY.interestLabel}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {COPY.interests.map((option) => (
            <label key={option} className="choice">
              <input
                type="radio"
                name="interest"
                value={option}
                checked={values.interest === option}
                onChange={field("interest").onChange}
                required
                className="sr-only"
              />
              {option}
            </label>
          ))}
        </div>
        <FieldError name="interest">{errors.interest}</FieldError>
      </fieldset>

      <div className="mt-8">
        <label htmlFor="contact-message" className={LABEL}>
          {COPY.messageLabel}
        </label>
        <textarea
          {...field("message")}
          required
          maxLength={5000}
          rows={5}
          placeholder={COPY.messagePlaceholder}
          className="field resize-y"
        />
        <FieldError name="message">{errors.message}</FieldError>
      </div>

      <details ref={detailsRef} className="mt-4">
        <summary className="inline-link flex min-h-[44px] w-fit cursor-pointer list-none items-center [&::-webkit-details-marker]:hidden">
          {COPY.detailsLabel}
        </summary>
        <div className="grid gap-6 pt-4 pb-2 md:grid-cols-2">
          {text("company", COPY.companyLabel, { autoComplete: "organization", maxLength: 200 })}
          {text("website", COPY.websiteLabel, { inputMode: "url", autoComplete: "url", autoCapitalize: "none", maxLength: 300 })}
          <div>
            <label htmlFor="contact-budget" className={LABEL}>
              {COPY.budgetLabel}
            </label>
            <select {...field("budget")} className="field">
              <option value="">{COPY.budgetPlaceholder}</option>
              {COPY.budgets.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>
      </details>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-reference">Leave this field empty</label>
        <input
          id="contact-reference"
          name="reference"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>

      {failed && (
        <p role="alert" className="mt-7 border-l-[3px] border-gold bg-ivory px-5 py-4 font-medium">
          {COPY.errors.generic}
        </p>
      )}
      <Button type="submit" aria-disabled={submitting} className="mt-8 w-full aria-disabled:cursor-wait sm:w-auto">
        {submitting ? COPY.submittingLabel : COPY.submitLabel}
      </Button>
      <p className="type-small mt-5 text-muted">
        {COPY.privacyNote}
        <a href={PRIVACY_HREF} className="inline-link">
          {COPY.privacyLinkLabel}
        </a>
        .
      </p>
    </form>
  );
}
