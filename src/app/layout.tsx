import type { Metadata, Viewport } from "next";
import { Raleway } from "next/font/google";
import type { ReactNode } from "react";
import { SITE } from "@/data/site";
import "@/styles/globals.css";

// Variable font: one file per style covers weights 200–700 (italic is used at 200).
const raleway = Raleway({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  keywords: [
    "scuba diving",
    "dive school",
    "island hopping",
    "island tours",
    "parasailing",
    "game fishing",
    "water sports",
    "Cebu",
    "Mactan",
    "Panglao",
    "Bohol",
    "Boracay",
    "Philippines",
  ],
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a2236", // deep; metadata can't reference CSS tokens
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  return (
    <html lang="en" className={raleway.variable}>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
