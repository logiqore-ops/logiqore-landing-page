import { CONTACT } from "@/src/lib/content";
import { ContactForm } from "@/src/components/ContactForm";

export function Contact() {
  return (
    <section id="contact" className="on-ink section-pad bg-ink text-paper">
      <div className="container-atlas grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-start xl:gap-16">
        <div className="xl:col-span-6">
          <h2 className="type-h2 max-w-[16ch] text-paper">{CONTACT.heading}</h2>
          <p className="type-lead mt-6 max-w-[42ch] text-on-dark-soft">{CONTACT.lead}</p>

          {CONTACT.email && (
            <p className="mt-6 text-on-dark-muted">
              {CONTACT.directPrefix}
              <a href={`mailto:${CONTACT.email}`} className="text-link break-words text-accent-soft">
                {CONTACT.email}
              </a>
            </p>
          )}
        </div>

        <div className="xl:col-span-6">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
