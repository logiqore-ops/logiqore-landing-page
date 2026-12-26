import { CONTACT, FOOTER, SITE_META } from "@/src/lib/content";
import { BrandLogo } from "@/src/components/BrandLogo";

const LINK = "nav-link";

export function Footer() {
  return (
    <footer className="on-black">
      <div className="container-page grid grid-cols-1 gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-12 lg:col-span-4">
          <a href="/" aria-label={`${SITE_META.name}, home`} className="inline-block">
            <BrandLogo className="h-[34px]" />
          </a>
          <p className="type-h3 mt-7">{FOOTER.tagline}</p>
          <p className="mt-2 text-muted">{FOOTER.secondTagline}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 lg:col-span-2">
          <p className="type-small text-gold">{FOOTER.exploreHeading}</p>
          <ul className="mt-2">
            {FOOTER.exploreLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={LINK}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="What we do" className="md:col-span-4 lg:col-span-3">
          <p className="type-small text-gold">{FOOTER.servicesHeading}</p>
          <ul className="mt-2">
            {FOOTER.servicesLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={LINK}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {FOOTER.contactItems.length > 0 && (
          <div className="md:col-span-5 lg:col-span-3">
            <p className="type-small text-gold">{FOOTER.contactHeading}</p>
            <ul className="mt-2">
              {FOOTER.contactItems.map((item) => (
                <li key={item} className="flex min-h-[44px] items-center break-words">
                  {item.includes("@") ? (
                    <a href={`mailto:${item}`} className="nav-link">
                      {item}
                    </a>
                  ) : (
                    item
                  )}
                </li>
              ))}
              {SITE_META.linkedin && (
                <li>
                  <a href={SITE_META.linkedin} className={LINK}>
                    {CONTACT.linkedinLabel}
                  </a>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      <div className="border-t border-rule pb-[env(safe-area-inset-bottom)]">
        <div className="container-page type-small flex flex-col items-start justify-between gap-1 py-4 text-muted md:flex-row md:items-center">
          <span>{FOOTER.copyright}</span>
          <div className="flex flex-wrap gap-x-6">
            <a href={FOOTER.privacyLink.href} className={LINK}>
              {FOOTER.privacyLink.label}
            </a>
            <a href="#top" className={LINK}>
              {FOOTER.backToTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
