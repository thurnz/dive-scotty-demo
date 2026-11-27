import { legacyHref } from "@/lib/links";
import { CONTACT } from "@/data/site";
import type { Location } from "@/types/content";

export const LOCATIONS_INTRO = {
  title: "Choose your island.",
  lead: "Support teams are on hand in Cebu, Bohol and Boracay.",
} as const;

// TODO(client-questions): confirm support numbers and hours before launch.
export const LOCATIONS: Location[] = [
  {
    slug: "mactan-cebu",
    name: "Mactan, Cebu",
    description:
      "Headquarters at Shangri-La's Resort and Spa, Punta Engaño Road, Lapu-Lapu City.",
    supportLabel: "Front office",
    supportHours: "7am–7pm",
    supportWhatsApp: "639177134281",
    directionsHref: CONTACT.directionsHref,
    href: legacyHref("/island-tours/cebu-tour.php"),
    image: {
      src: "/images/locations/local-banca.jpg",
      alt: "Traditional outrigger banca boat pulled up on a quiet beach",
    },
  },
  {
    slug: "panglao-bohol",
    name: "Panglao, Bohol",
    description:
      "Chocolate Hills, tarsiers, Balicasag Island and the Loboc River.",
    supportLabel: "Front office",
    supportHours: "8am–6pm",
    supportWhatsApp: "639177138635",
    href: legacyHref("/island-tours/bohol-tour.php"),
    image: {
      // The site's Chocolate Hills photo only exists at 210px, so this uses
      // the Bohol tour page header instead.
      src: "/images/locations/bohol-fun-tour-boat-excursions.jpg",
      alt: "Calm blue sea off Bohol with a tour boat in the distance",
    },
  },
  {
    slug: "boracay-aklan",
    name: "Boracay, Aklan",
    description:
      "White Beach, Paraw sailing and island tours from the Boracay front office.",
    supportLabel: "Front office",
    supportHours: "7am–7pm",
    supportWhatsApp: "639150570633",
    href: legacyHref("/island-tours/boracay-tour.php"),
    image: {
      src: "/images/locations/boracay-paraw-island-tour.jpg",
      alt: "Paraw sailboat with white sails on turquoise water off Boracay under storm clouds",
    },
  },
];
