import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SmartLink } from "./SmartLink";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline-light";
  newTab?: boolean;
  className?: string;
};

const VARIANTS = {
  // abyss, not ink: ink on coral is 4.40:1, just under WCAG AA for normal text.
  primary: "bg-coral text-abyss hover:bg-coral-600 focus-visible:outline-coral",
  "outline-light":
    "border border-white/60 text-white hover:border-white hover:bg-white hover:text-ink focus-visible:outline-white",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  newTab,
  className,
}: ButtonLinkProps): ReactNode {
  return (
    <SmartLink
      href={href}
      newTab={newTab}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold",
        "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </SmartLink>
  );
}
