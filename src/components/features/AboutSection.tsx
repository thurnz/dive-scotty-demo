import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { ABOUT } from "@/data/site";

export function AboutSection(): ReactNode {
  return (
    <section
      aria-labelledby="about-title"
      className="border-y border-sand-border bg-white py-20 sm:py-24"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-4/3 reveal overflow-hidden rounded-lg bg-teal">
          <Image
            src={ABOUT.image.src}
            alt={ABOUT.image.alt}
            fill
            sizes="(min-width: 1024px) 34rem, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2
            id="about-title"
            className="text-3xl font-light tracking-tight text-ink sm:text-4xl"
          >
            {ABOUT.title}
          </h2>
          {ABOUT.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-5 text-base leading-relaxed text-muted"
            >
              {paragraph}
            </p>
          ))}
          <ul
            aria-label="Courses from beginner to advanced"
            className="mt-7 flex flex-wrap gap-2"
          >
            {ABOUT.tags.map((tag) => (
              <li key={tag.label}>
                <SmartLink
                  href={tag.href}
                  className="inline-flex min-h-11 items-center rounded-full bg-teal-100 px-4 text-sm font-medium text-teal-700 transition-colors hover:bg-teal-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  {tag.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
