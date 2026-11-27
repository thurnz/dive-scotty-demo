import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  id: string;
  title: string;
  lead?: string;
  className?: string;
};

export function SectionHeader({
  id,
  title,
  lead,
  className,
}: SectionHeaderProps): ReactNode {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-12",
        className,
      )}
    >
      <h2
        id={id}
        className="text-3xl font-light tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {lead ? (
        <p className="max-w-sm text-sm leading-relaxed text-muted md:text-right">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
