import { legacyHref, mapsHref, whatsAppHref } from "@/lib/links";
import type { Language, LinkItem, Photo, TrustItem } from "@/types/content";

export const SITE = {
  name: "Scotty's Action Sports Network",
  shortName: "Scotty's",
  abbreviation: "SASN",
  url: "https://www.divescotty.com",
  // Typos from the original meta tags fixed ("water wports").
  title:
    "SCUBA Diving, Water Sports, and Island Tours at Scotty's Action Sports Network",
  description:
    "Scuba diving, island hopping and tours, and water sports at Scotty's Action Sports Network (SASN). Scotty has 30 years' experience in teaching scuba.",
  logo: {
    src: "/images/brand/scottys-logo.png",
    alt: "Scotty's Action Sports Network, Philippines",
  },
} as const;

const HQ_ADDRESS_LINES = [
  "Scotty's dive center and watersports (c/o Shangri-La's Resort and Spa)",
  "Punta Engaño Road, Mactan island",
  "Lapu-Lapu City 6015",
  "Cebu, Philippines",
] as const;

export const CONTACT = {
  phone: "(+63) 917 631 2960",
  whatsApp: "+63 917 620 0336",
  addressLines: HQ_ADDRESS_LINES,
  directionsHref: mapsHref(
    "Scotty's Action Sports Network, Shangri-La's Mactan Resort and Spa, Punta Engaño Road, Lapu-Lapu City, Cebu",
  ),
} as const;

/*
 * TODO(client-questions #1): the client hasn't decided where "Book now" leads.
 * WhatsApp is the current site's only booking channel, so it's the stand-in.
 */
export const BOOK_NOW_HREF = whatsAppHref(CONTACT.whatsApp);

export const NAV_LINKS: LinkItem[] = [
  { label: "SCUBA diving", href: legacyHref("/scuba-diving/") },
  { label: "Water sports", href: legacyHref("/watersports/") },
  { label: "Island tours", href: legacyHref("/island-tours/") },
  { label: "Freediving", href: legacyHref("/freediving/") },
  { label: "Locations", href: "#locations" },
  { label: "More", href: legacyHref("/contact/") },
];

export const SOCIAL_LINKS = [
  {
    network: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/divescotty/",
  },
  {
    network: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/divescotty",
  },
  {
    network: "tripadvisor",
    label: "TripAdvisor",
    href: "https://www.tripadvisor.com.ph/Attraction_Review-g298461-d1650937-Reviews-Marine_Tour_Scotty_s_Action_Sports_Network-Lapu_Lapu_Mactan_Island_Cebu_Island_Vi.html",
  },
] as const;

export type SocialNetwork = (typeof SOCIAL_LINKS)[number]["network"];

export const HERO = {
  eyebrow: "PADI certified dive center since 1993",
  headline: { lead: "30 years teaching", emphasis: "SCUBA diving." },
  intro:
    "If it's under water, on water, or above water, we do it. We literally take you to the white sand beaches of paradise.",
  image: {
    src: "/images/hero/technical-diving.jpg",
    alt: "Two technical divers with side-mounted tanks swimming through deep blue water",
  } satisfies Photo,
} as const;

export const TRUST_ITEMS: TrustItem[] = [
  {
    title: "PADI since 1993",
    detail: "Certified dive center",
    href: legacyHref("/padi-scuba-diving-courses/"),
  },
  {
    title: "GUE courses",
    detail: "Global Underwater Explorers",
    href: "https://www.gue.com/#scotty",
  },
  { title: "20–40 min", detail: "From Mactan, Panglao and Boracay airports" },
  {
    title: "TripAdvisor",
    detail: "Read or post reviews",
    href: SOCIAL_LINKS[2].href,
  },
];

export const ABOUT = {
  title: "Scotty's Action Sports Network",
  paragraphs: [
    "Scotty's Dive Center has provided high-quality scuba diving courses for more than 30 years. Our instructors teach courses from respected agencies. We are a PADI certified dive center since 1993 and provide GUE diving courses.",
    "Bring children and seniors on board a glass bottom boat tour, or try to hang on during a Flyfish ride. Drift with water currents, or try an extreme sport like kiteboarding. The choice is yours!",
  ],
  image: {
    src: "/images/about/all-watersports-scuba-diving-island-tours.jpg",
    alt: "Collage of activities at Scotty's: parasailing, jet skiing, banana boat rides, wakeboarding, scuba and technical diving, and white sand beaches",
  } satisfies Photo,
  tags: [
    {
      label: "Freediving",
      href: legacyHref("/scuba-diving/learn-free-diving.php"),
    },
    {
      label: "Recreational diving",
      href: legacyHref("/scuba-diving/scuba-diving-courses.php"),
    },
    {
      label: "Technical diving",
      href: legacyHref(
        "/technical-scuba-diving-courses/technical-scuba-diving-courses.php",
      ),
    },
    {
      label: "Closed Circuit Rebreather",
      href: legacyHref("/rebreather-ccr-scuba-diving-courses/"),
    },
  ] satisfies LinkItem[],
} as const;

export const CONTACT_CTA = {
  title: "We are here to help you!",
  intro:
    "Tap to call, message on WhatsApp or write to us. Corporate, hotel and travel agency enquiries welcome.",
  corporateHref: legacyHref("/contact/hotel-travel-agency.php"),
  links: [
    { label: "Contact and support", href: legacyHref("/contact/index.php") },
    { label: "FAQ", href: legacyHref("/contact/watersports-service.php") },
    {
      label: "Become a pro diver",
      href: legacyHref("/contact/become-pro-diver-internship.php"),
    },
  ] satisfies LinkItem[],
} as const;

export const FOOTER_LINKS: LinkItem[] = [
  { label: "Careers", href: legacyHref("/contact/careers.php") },
  // "Subscibe" typo on the original newsletter link fixed.
  { label: "Newsletter", href: legacyHref("/contact/newsletter.php") },
  { label: "Underwater blog", href: legacyHref("/underwater-blog/") },
  { label: "Membership", href: legacyHref("/club-member/") },
  {
    label: "Important notices",
    href: legacyHref("/contact/announcements.php"),
  },
  {
    label: "Privacy policy and data collection",
    href: legacyHref("/contact/policy.php"),
  },
];

// English only for now; other languages live on the existing subdomains.
export const LANGUAGES: Language[] = [
  { code: "en", label: "EN", href: "/" },
  { code: "zh", label: "中文", href: "https://cn.divescotty.com" },
  { code: "fr", label: "Français", href: "https://fr.divescotty.com" },
  { code: "ja", label: "日本語", href: "https://jp.divescotty.com" },
  { code: "ru", label: "Русский", href: "https://ru.divescotty.com" },
  { code: "de", label: "Deutsch", href: "https://de.divescotty.com" },
  { code: "tl", label: "Filipino", href: "https://tl.divescotty.com" },
];

// TODO(client-questions #3): "1986" conflicts with "PADI since 1993" / "30 years".
export const COPYRIGHT = `© 1986–2026 ${SITE.name} (${SITE.abbreviation}). All rights reserved.`;
