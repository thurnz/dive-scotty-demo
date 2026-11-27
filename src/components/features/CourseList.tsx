import type { ReactNode } from "react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { COURSES, COURSES_TITLE } from "@/data/courses";

export function CourseList(): ReactNode {
  return (
    <section aria-labelledby="courses-title" className="py-20 sm:py-24">
      <Container>
        <SectionHeader id="courses-title" title={COURSES_TITLE} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COURSES.map((course) => (
            <Card key={course.slug} as="li" className="reveal p-5">
              <h3 className="text-lg leading-snug font-semibold text-ink">
                {course.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {course.summary}
              </p>
              <ArrowLink
                href={course.href}
                label={course.linkLabel}
                accessibleName={`${course.linkLabel}: ${course.title}`}
                stretched
                className="mt-3 self-start"
              />
            </Card>
          ))}
        </ul>
      </Container>
    </section>
  );
}
