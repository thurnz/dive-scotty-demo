"use client";

import { MessageCircle, Menu, Phone, X } from "lucide-react";
import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { CONTACT } from "@/data/site";
import { telHref, whatsAppHref } from "@/lib/links";
import type { LinkItem } from "@/types/content";

type MobileMenuProps = {
  links: LinkItem[];
};

export function MobileMenu({ links }: MobileMenuProps): ReactNode {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const close = (): void => setOpen(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.key === "Escape") close();
  };

  return (
    <div className="lg:hidden" onKeyDown={handleKeyDown}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="relative z-50 flex size-11 items-center justify-center rounded-lg text-white focus-visible:outline-2 focus-visible:outline-white"
      >
        {open ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <Menu aria-hidden="true" className="size-6" />
        )}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-deep px-5 pt-24 pb-10 text-white"
      >
        <nav aria-label="Mobile">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={close}
                  className="flex min-h-14 items-center text-sm font-medium tracking-eyebrow uppercase focus-visible:outline-2 focus-visible:outline-aqua"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <a
            href={telHref(CONTACT.phone)}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-coral text-sm font-semibold text-abyss"
          >
            <Phone aria-hidden="true" className="size-4" />
            Call us
          </a>
          <a
            href={whatsAppHref(CONTACT.whatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/60 text-sm font-semibold"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
