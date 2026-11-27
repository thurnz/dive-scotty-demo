import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SmartLink } from "./SmartLink";

type ArrowLinkProps = {
  href: string;
  label: string;
  /**
   * Full name for screen readers; must start with the visible label
   * (WCAG 2.5.3), e.g. "Learn more about Parasailing".
   */
  accessibleName: string;
  /** Stretch the click area over the nearest `relative` ancestor (whole card). */
  stretched?: boolean;
  className?: string;
};

export function ArrowLink({
  href,
  label,
  accessibleName,
  stretched = false,
  className,
}: ArrowLinkProps): ReactNode {
  return (
    <SmartLink
      href={href}
      aria-label={accessibleName}
      className={cn(
        "group/link inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700",
        "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600",
        stretched && "after:absolute after:inset-0 after:content-['']",
        className,
      )}
    >
      {label}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform group-hover/link:translate-x-0.5 motion-reduce:transition-none"
      />
    </SmartLink>
  );
}
