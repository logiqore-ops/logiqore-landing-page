import { CONTACT, SITE_META } from "@/src/lib/content";
import { ContactForm } from "@/src/components/ContactForm";
import { Page } from "@/src/components/Page";

export function Contact() {
  return (
    <Page>
      <div className="container-page grid gap-x-[clamp(48px,7vw,120px)] gap-y-14 pt-[clamp(48px,5.5vw,96px)] pb-[var(--section-y)] lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <div>
          <h1 className="type-h1 max-w-[10ch]">{CONTACT.heading}</h1>
          <p className="type-lead mt-8 max-w-[46ch] text-muted">{CONTACT.lead}</p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactForm />
        </div>

        <div className="lg:col-start-1">
          <h2 className="type-h3">{CONTACT.next.heading}</h2>
          <ol className="mt-5 border-b border-rule">
            {CONTACT.next.steps.map((step, i) => (
              <li key={step} className="flex gap-5 border-t border-rule py-4">
                <span aria-hidden="true" className="w-5 self-start border-b-[3px] border-gold font-medium tabular-nums">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          <dl className="mt-10 flex flex-wrap gap-x-14 gap-y-6">
            <div>
              <dt className="type-small text-muted">{CONTACT.emailLabel}</dt>
              <dd className="mt-1">
                <a href={`mailto:${SITE_META.email}`} className="inline-link break-words">
                  {SITE_META.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="type-small text-muted">{CONTACT.locationLabel}</dt>
              <dd className="mt-1 font-medium">{SITE_META.city}</dd>
            </div>
            {SITE_META.linkedin && (
              <div>
                <dt className="type-small text-muted">{CONTACT.linkedinLabel}</dt>
                <dd className="mt-1">
                  <a href={SITE_META.linkedin} className="inline-link">
                    {SITE_META.name}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </Page>
  );
}
