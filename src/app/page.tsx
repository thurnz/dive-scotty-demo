import type { ReactNode } from "react";
import { AboutSection } from "@/components/features/AboutSection";
import { ContactCta } from "@/components/features/ContactCta";
import { CourseList } from "@/components/features/CourseList";
import { ExperienceGrid } from "@/components/features/ExperienceGrid";
import { Hero } from "@/components/features/hero/Hero";
import { SiteHeader } from "@/components/features/hero/SiteHeader";
import { LocationGrid } from "@/components/features/LocationGrid";
import { MobileActionBar } from "@/components/features/MobileActionBar";
import { SiteFooter } from "@/components/features/SiteFooter";
import { TrustStrip } from "@/components/features/TrustStrip";

export default function HomePage(): ReactNode {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <TrustStrip />
        <ExperienceGrid />
        <AboutSection />
        <LocationGrid />
        <CourseList />
        <ContactCta />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
