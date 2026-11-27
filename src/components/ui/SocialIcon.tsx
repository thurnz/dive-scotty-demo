import type { ReactNode, SVGProps } from "react";
import type { SocialNetwork } from "@/data/site";

/*
 * Lucide dropped brand icons and never had TripAdvisor, so these are drawn on
 * Lucide's grid (24px, 2px round strokes) to keep the icon set cohesive.
 */
const PATHS: Record<SocialNetwork, ReactNode> = {
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </>
  ),
  facebook: (
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  ),
  tripadvisor: (
    <>
      <path d="M2 8.5h3.5a11 11 0 0 1 13 0H22" />
      <circle cx="6.5" cy="13.5" r="4" />
      <circle cx="17.5" cy="13.5" r="4" />
      <circle cx="6.5" cy="13.5" r="0.75" />
      <circle cx="17.5" cy="13.5" r="0.75" />
      <path d="m10.5 17 1.5 2.5 1.5-2.5" />
    </>
  ),
};

type SocialIconProps = SVGProps<SVGSVGElement> & { network: SocialNetwork };

export function SocialIcon({ network, ...props }: SocialIconProps): ReactNode {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {PATHS[network]}
    </svg>
  );
}
