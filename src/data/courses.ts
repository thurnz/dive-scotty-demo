import { legacyHref } from "@/lib/links";
import type { Course } from "@/types/content";

export const COURSES_TITLE = "More PADI scuba diving courses";

export const COURSES: Course[] = [
  {
    slug: "advanced-open-water-diver",
    title: "Advanced Open Water Diver",
    summary: "The advanced open water scuba diver course.",
    linkLabel: "View course",
    href: legacyHref(
      "/padi-scuba-diving-courses/padi-advanced-open-water-diver-course.php",
    ),
  },
  {
    slug: "nitrox-advanced-package",
    // Original "Package Nitrox + Advance" fixed.
    title: "Nitrox + Advanced Package",
    summary: "Package Nitrox + Advanced open water.",
    linkLabel: "View course",
    href: legacyHref(
      "/padi-scuba-diving-courses/padi-advanced-openwater-enriched-air-nitrox-packages.php",
    ),
  },
  {
    slug: "peak-performance-buoyancy",
    title: "Peak Performance Buoyancy",
    summary: "PADI Peak Performance Buoyancy course.",
    linkLabel: "View course",
    href: legacyHref(
      "/padi-scuba-diving-courses/padi-peak-performance-buoyancy-course.php",
    ),
  },
  {
    slug: "banana-boat",
    title: "Banana Boat",
    summary: "Try our inflatable, towed banana boat ride!",
    linkLabel: "View ride",
    href: legacyHref("/watersports/banana-boat.php"),
  },
];
