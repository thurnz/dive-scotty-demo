import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { CONTACT, COPYRIGHT, FOOTER_LINKS, LANGUAGES } from "@/data/site";
import { telHref } from "@/lib/links";
import { cn } from "@/lib/utils";

const FOOTER_LINK =
  "inline-flex min-h-11 items-center md:min-h-8 rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-aqua";

export function SiteFooter(): ReactNode {
  return (
    // Extra bottom padding on phones keeps content clear of the fixed action bar.
    <footer className="bg-abyss pt-14 pb-28 text-sm text-white/75 md:pb-14">
      <Container className="grid gap-10 md:grid-cols-2">
        <address className="leading-relaxed not-italic">
          <p className="font-semibold text-white">Headquarters</p>
          {CONTACT.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <a href={telHref(CONTACT.phone)} className={cn(FOOTER_LINK, "mt-1")}>
            {CONTACT.phone}
          </a>
        </address>

        <div className="space-y-4 md:text-right">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-4 md:justify-end">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={FOOTER_LINK}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Language">
            <ul className="flex flex-wrap gap-x-4 md:justify-end">
              {LANGUAGES.map((language) => (
                <li key={language.code}>
                  <a
                    href={language.href}
                    hrefLang={language.code}
                    lang={language.code}
                    aria-current={language.code === "en" ? "true" : undefined}
                    className={cn(
                      FOOTER_LINK,
                      "aria-[current]:font-semibold aria-[current]:text-white",
                    )}
                  >
                    {language.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p>{COPYRIGHT}</p>
        </div>
      </Container>
    </footer>
  );
}
