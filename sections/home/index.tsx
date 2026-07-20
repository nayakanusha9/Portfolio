import { AboutSection } from "./about";
import { CertificationsSection } from "./certifications";
import { ContactSection } from "./contact";
import { ExperienceSection } from "./experience";
import { FeaturedProjectsSection } from "./featured-projects";
import { HeroSection } from "./hero";
import { ResumePreviewSection } from "./resume-preview";
import { TechArsenalSection } from "./tech-arsenal";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection />
      <AboutSection />
      <ExperienceSection />
      <TechArsenalSection />
      <CertificationsSection />
      <ResumePreviewSection />
      <ContactSection />
    </>
  );
}
