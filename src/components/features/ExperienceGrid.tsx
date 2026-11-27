import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EXPERIENCES, EXPERIENCES_INTRO } from "@/data/experiences";
import type { Experience } from "@/types/content";

function ExperienceCard({ experience }: { experience: Experience }): ReactNode {
  return (
    <Card as="li" className="group reveal">
      <div className="relative aspect-4/3 overflow-hidden bg-teal">
        <Image
          src={experience.image.src}
          alt={experience.image.alt}
          fill
          sizes="(min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-ink">{experience.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {experience.summary}
        </p>
        <ArrowLink
          href={experience.href}
          label="Learn more"
          accessibleName={`Learn more about ${experience.title}`}
          stretched
          className="mt-3 self-start"
        />
      </div>
    </Card>
  );
}

export function ExperienceGrid(): ReactNode {
  return (
    <section aria-labelledby="experiences-title" className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          id="experiences-title"
          title={EXPERIENCES_INTRO.title}
          lead={EXPERIENCES_INTRO.lead}
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCES.map((experience) => (
            <ExperienceCard key={experience.slug} experience={experience} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
