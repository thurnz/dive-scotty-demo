import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { isExternalHref } from "@/lib/links";

type SmartLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  /** Open in a new tab (third-party sites such as social networks). */
  newTab?: boolean;
};

/** next/link for internal routes, a plain anchor for external and tel: links. */
export function SmartLink({
  href,
  newTab = false,
  children,
  ...rest
}: SmartLinkProps): ReactNode {
  const tabProps = newTab
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  if (isExternalHref(href) || href.startsWith("#")) {
    return (
      <a href={href} {...tabProps} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...tabProps} {...rest}>
      {children}
    </Link>
  );
}
