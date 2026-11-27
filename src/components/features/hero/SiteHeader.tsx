import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { BOOK_NOW_HREF, NAV_LINKS, SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { GLASS_SURFACE } from "./glass";
import { MobileMenu } from "./MobileMenu";

const FOCUS_RING =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function SiteHeader(): ReactNode {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label={`${SITE.name}, home`}
          className={cn("flex items-center gap-3 text-white", FOCUS_RING)}
        >
          <span className="rounded-full border border-white/70 p-1">
            <span className="flex size-11 items-center justify-center rounded-full bg-white">
              <Image
                src={SITE.logo.src}
                alt=""
                width={38}
                height={38}
                className="size-9"
              />
            </span>
          </span>
          <span className="leading-tight">
            <span className="block text-base font-semibold">
              {SITE.shortName}
            </span>
            <span className="block text-xs text-white/80">
              Action Sports Network
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <SmartLink
                  href={link.href}
                  className={cn(
                    "text-xs font-medium tracking-eyebrow text-white/85 uppercase transition-colors hover:text-white",
                    FOCUS_RING,
                  )}
                >
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:justify-self-end">
          <SmartLink
            href={BOOK_NOW_HREF}
            newTab
            className={cn(
              GLASS_SURFACE,
              "inline-flex min-h-11 items-center rounded-lg px-4 text-xs font-semibold tracking-widest whitespace-nowrap text-white uppercase sm:tracking-eyebrow",
              "transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5",
            )}
          >
            Book now
          </SmartLink>
          <MobileMenu links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
