import { legacyHref } from "@/lib/links";
import type { Experience } from "@/types/content";

export const EXPERIENCES_INTRO = {
  title: "Dive, fly, sail and fish.",
  lead: "From SCUBA diving's depths to parasailing's heights, we offer something for everyone.",
} as const;

export const EXPERIENCES: Experience[] = [
  {
    slug: "scuba-diving",
    title: "Scuba Diving",
    summary:
      "From Balicasag Island to the Danajon Bank Double Barrier Reef, we take you to the best SCUBA diving sites.",
    href: legacyHref("/scuba-diving/scuba-diving-vacation.php"),
    image: {
      src: "/images/experiences/wreck-scuba-diving.jpg",
      alt: "Scuba diver swimming above a coral-covered aircraft wreck",
    },
  },
  {
    slug: "try-scuba-diving",
    title: "Try Scuba Diving",
    summary:
      "You do not need certifications to try SCUBA diving. Scotty's dive instructors are ready to introduce you to undersea worlds.",
    href: legacyHref(
      "/scuba-diving/try-and-discover-scuba-diving-for-beginners.php",
    ),
    image: {
      src: "/images/experiences/underwater-relaxed-diver.jpg",
      alt: "Diver's view of their own fins resting on a white sandy seabed",
    },
  },
  {
    slug: "helmet-diving",
    title: "Helmet Diving",
    summary:
      "No need to dive, snorkel or even swim. Walk underwater the old-fashioned way.",
    href: legacyHref("/scuba-diving/helmet-diving-seawalker.php"),
    image: {
      src: "/images/experiences/underwater-helmet-diving.jpg",
      alt: "Guests in diving helmets walking on the seabed in clear shallow water",
    },
  },
  {
    slug: "technical-diving",
    title: "Technical Diving",
    summary:
      "Go dive below your comfort zone. Marine sanctuaries, deep caves and mysterious wrecks await.",
    href: legacyHref(
      "/technical-scuba-diving-courses/tec-scuba-diving-courses.php",
    ),
    image: {
      src: "/images/hero/technical-diving.jpg",
      alt: "Technical divers with side-mounted tanks in deep blue water",
    },
  },
  {
    slug: "parasailing",
    title: "Parasailing",
    summary:
      "Get a bird's-eye view of paradise. We provide the speedboat and parachute.",
    href: legacyHref("/watersports/parasailing.php"),
    image: {
      src: "/images/experiences/parasailing-tow.jpg",
      alt: "Two people parasailing under a rainbow-striped canopy above the sea",
    },
  },
  {
    slug: "sunset-cruises",
    title: "Sunset Cruises",
    summary:
      "Marvel at the sunset while touring the tropical islands of Cebu, Bohol or Boracay by sea.",
    href: legacyHref("/island-tours/sunset-cruise.php"),
    image: {
      src: "/images/experiences/olango-island-sunrise-sunset.jpg",
      alt: "Large orange sun setting over the sea near Olango Island",
    },
  },
  {
    slug: "game-fishing",
    title: "Game Fishing",
    // "Fun game fish" from the original reworded.
    summary:
      "Catch it, fillet it, grill it. The freshest seafood you will ever eat.",
    href: legacyHref("/island-tours/deep-sea-fishing.php"),
    image: {
      src: "/images/experiences/deep-sea-fishing.jpg",
      alt: "Sport fishing boat with rods rigged, cruising past a green coastline",
    },
  },
  {
    slug: "more-watersports",
    title: "More Watersports",
    summary:
      "Relax on white sand beaches, or exercise your adrenal glands with kiteboarding and more.",
    href: legacyHref("/watersports/"),
    image: {
      src: "/images/experiences/kite-surfing.jpg",
      alt: "Kiteboarder in mid-air above blue water, board held at an angle",
    },
  },
];
