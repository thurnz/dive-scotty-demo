import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COURSES } from "./courses";
import { EXPERIENCES } from "./experiences";
import { LOCATIONS } from "./locations";
import { ABOUT, HERO, SITE } from "./site";

const publicFile = (src: string): string => join(process.cwd(), "public", src);

const photos = [
  HERO.image,
  ABOUT.image,
  SITE.logo,
  ...EXPERIENCES.map((e) => e.image),
  ...LOCATIONS.map((l) => l.image),
];

describe("site content", () => {
  it("lists the eight homepage experiences in mockup order", () => {
    expect(EXPERIENCES.map((e) => e.title)).toEqual([
      "Scuba Diving",
      "Try Scuba Diving",
      "Helmet Diving",
      "Technical Diving",
      "Parasailing",
      "Sunset Cruises",
      "Game Fishing",
      "More Watersports",
    ]);
  });

  it("uses unique slugs so list keys are stable", () => {
    for (const list of [EXPERIENCES, LOCATIONS, COURSES]) {
      const slugs = list.map((item) => item.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it.each(photos)("ships $src with alt text", (photo) => {
    expect(existsSync(publicFile(photo.src))).toBe(true);
    expect(photo.alt.trim().length).toBeGreaterThan(10);
  });
});
