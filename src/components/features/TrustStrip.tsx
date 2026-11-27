import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { TRUST_ITEMS } from "@/data/site";

export function TrustStrip(): ReactNode {
  return (
    <section
      aria-label="Why dive with Scotty's"
      className="border-b border-sand-border bg-white"
    >
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-6 py-8 md:grid-cols-4">
          {TRUST_ITEMS.map((item) => (
            <li key={item.title} className="relative">
              <p className="text-base font-semibold text-ink">
                {item.href ? (
                  <SmartLink
                    href={item.href}
                    newTab
                    className="rounded-sm after:absolute after:inset-0 after:content-[''] hover:text-teal-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
                  >
                    {item.title}
                  </SmartLink>
                ) : (
                  item.title
                )}
              </p>
              <p className="mt-1 text-sm text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
