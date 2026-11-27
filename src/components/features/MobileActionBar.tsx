import { MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { CONTACT } from "@/data/site";
import { telHref, whatsAppHref } from "@/lib/links";

const ACTIONS = [
  { label: "Call", href: telHref(CONTACT.phone), Icon: Phone, newTab: false },
  {
    label: "WhatsApp",
    href: whatsAppHref(CONTACT.whatsApp),
    Icon: MessageCircle,
    newTab: true,
  },
  {
    label: "Directions",
    href: CONTACT.directionsHref,
    Icon: MapPin,
    newTab: true,
  },
] as const;

/** Phones only: most visitors are tourists on mobile who want to call, chat or navigate. */
export function MobileActionBar(): ReactNode {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-ink pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-3">
        {ACTIONS.map(({ label, href, Icon, newTab }) => (
          <li key={label}>
            <a
              href={href}
              {...(newTab
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-aqua"
            >
              <Icon aria-hidden="true" className="size-5 text-aqua" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
