import type { ReactNode } from "react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { SOCIAL_LINKS } from "@/data/site";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({ className }: SocialLinksProps): ReactNode {
  return (
    <ul className={cn("flex gap-1", className)} aria-label="Follow us">
      {SOCIAL_LINKS.map((social) => (
        <li key={social.network}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="flex size-11 items-center justify-center rounded-full text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <SocialIcon network={social.network} className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
