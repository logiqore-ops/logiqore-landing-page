import { FOOTER } from "@/src/lib/content";
import { BrandLogo } from "@/src/components/BrandLogo";

const LINK = "text-link text-on-dark-soft [@media(hover:hover)_and_(pointer:fine)]:hover:text-paper";

interface FooterProps {
  /** Prefix for in-page links, e.g. "/" so "#why" reaches the home page from another page. */
  linkBase?: string;
}

export function Footer({ linkBase = "" }: FooterProps) {
  return (
    <footer className="on-ink border-t border-rule-dark bg-ink text-paper">
      <div className="container-atlas grid grid-cols-1 gap-10 py-14 md:grid-cols-12 md:gap-12 md:py-16">
        <div className="md:col-span-6">
          <BrandLogo variant="dark" size="menu" />
          <p className="type-h3 mt-5 max-w-[20ch] text-on-dark-soft">{FOOTER.tagline}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="type-label text-on-dark-muted">{FOOTER.exploreHeading}</p>
          <ul className="mt-2">
            {FOOTER.exploreLinks.map((link) => (
              <li key={link.href}>
                <a href={linkBase + link.href} className={LINK}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {FOOTER.contactItems.length > 0 && (
          <div className="md:col-span-3">
            <p className="type-label text-on-dark-muted">{FOOTER.contactHeading}</p>
            <ul className="mt-2 text-on-dark-soft">
              {FOOTER.contactItems.map((item) => (
                <li key={item} className="break-words py-2.5">
                  {item.includes("@") ? (
                    <a href={`mailto:${item}`} className="text-link">
                      {item}
                    </a>
                  ) : (
                    item
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="border-t border-rule-dark pb-[env(safe-area-inset-bottom)]">
        <div className="container-atlas type-small flex flex-col items-start justify-between gap-1 py-4 text-on-dark-muted md:flex-row md:items-center">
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
