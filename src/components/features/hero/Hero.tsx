import Image from "next/image";
import type { ReactNode } from "react";
import { HERO } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

export function Hero(): ReactNode {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-deep text-white"
    >
      {/* Separate wrapper so the scroll parallax and the load settle don't fight over `transform`. */}
      <div className="absolute inset-0 -z-20 hero-parallax">
        <Image
          src={HERO.image.src}
          alt={HERO.image.alt}
          fill
          preload
          sizes="100vw"
          className="hero-settle object-cover object-[70%_center]"
        />
      </div>
      {/* Surf → ocean → deep gradient from the mockup, plus a left-side scrim so the headline passes AA over the photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-surf/70 via-ocean/75 to-deep"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-deep/80 via-deep/40 to-transparent"
      />

      <div className="mx-auto grid min-h-svh max-w-7xl items-end gap-10 px-5 pt-32 pb-12 sm:px-8 lg:grid-cols-[auto_1fr_auto] lg:gap-8 lg:pb-16">
        <SocialLinks className="hidden flex-col self-center lg:flex" />

        <div className="max-w-2xl hero-lift">
          <p className="text-xs font-semibold tracking-eyebrow text-aqua uppercase">
            {HERO.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-5xl leading-[0.95] font-extralight tracking-tight sm:text-7xl lg:text-8xl"
          >
            {HERO.headline.lead}{" "}
            <em className="italic">{HERO.headline.emphasis}</em>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/90">
            {HERO.intro}
          </p>
          <SocialLinks className="mt-6 -ml-3 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
