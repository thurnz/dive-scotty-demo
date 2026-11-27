import { MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { LOCATIONS, LOCATIONS_INTRO } from "@/data/locations";
import { whatsAppHref } from "@/lib/links";
import type { Location } from "@/types/content";

const ACTION_LINK =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-teal-600 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600";

function LocationCard({ location }: { location: Location }): ReactNode {
  return (
    <Card as="li" className="reveal">
      <div className="relative aspect-video overflow-hidden bg-teal">
        <Image
          src={location.image.src}
          alt={location.image.alt}
          fill
          sizes="(min-width: 768px) 24rem, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-ink">
          <a
            href={location.href}
            className="rounded-sm hover:text-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            {location.name}
          </a>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {location.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5">
          <a
            href={whatsAppHref(location.supportWhatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${location.supportLabel} ${location.supportHours}: message ${location.name} on WhatsApp`}
            className={ACTION_LINK}
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            {location.supportLabel} {location.supportHours}
          </a>
          {location.directionsHref ? (
            <a
              href={location.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Directions to our ${location.name} headquarters`}
              className={ACTION_LINK}
            >
              <MapPin aria-hidden="true" className="size-4" />
              Directions
            </a>
          ) : null}
        </div>
      </div>
    </Card>
  );
}

export function LocationGrid(): ReactNode {
  return (
    <section
      id="locations"
      aria-labelledby="locations-title"
      className="scroll-mt-8 pt-20 sm:pt-24"
    >
      <Container>
        <SectionHeader
          id="locations-title"
          title={LOCATIONS_INTRO.title}
          lead={LOCATIONS_INTRO.lead}
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {LOCATIONS.map((location) => (
            <LocationCard key={location.slug} location={location} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
