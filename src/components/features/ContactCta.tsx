import { MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { CONTACT, CONTACT_CTA } from "@/data/site";
import { telHref, whatsAppHref } from "@/lib/links";

export function ContactCta(): ReactNode {
  return (
    <section
      aria-labelledby="contact-title"
      className="bg-ink py-20 text-center text-white sm:py-24"
    >
      <Container>
        <h2
          id="contact-title"
          className="text-3xl font-light tracking-tight sm:text-5xl"
        >
          {CONTACT_CTA.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/85">
          {CONTACT_CTA.intro}
        </p>
        <ul className="mt-9 flex flex-wrap justify-center gap-3">
          <li>
            <ButtonLink href={telHref(CONTACT.phone)}>
              <Phone aria-hidden="true" className="size-4" />
              Call us
            </ButtonLink>
          </li>
          <li>
            <ButtonLink
              href={whatsAppHref(CONTACT.whatsApp)}
              variant="outline-light"
              newTab
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              WhatsApp
            </ButtonLink>
          </li>
          {CONTACT_CTA.links.map((link) => (
            <li key={link.label}>
              <ButtonLink href={link.href} variant="outline-light">
                {link.label}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
