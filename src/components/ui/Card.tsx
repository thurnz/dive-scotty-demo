import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
  as?: "article" | "li" | "div";
};

export function Card({
  children,
  className,
  as: Tag = "article",
}: CardProps): ReactNode {
  return (
    <Tag
      className={cn(
        "relative flex flex-col overflow-hidden rounded-lg border border-sand-border bg-white",
        "transition-colors hover:border-teal-600/40 motion-reduce:transition-none",
        "focus-within:border-teal-600/40",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
