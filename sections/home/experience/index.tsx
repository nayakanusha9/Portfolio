"use client";

import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Section } from "@/components/shared/section";
import { ExperienceTimeline } from "./experience-timeline";

export function ExperienceSection() {
  return (
    <Section id="experience" aria-label="Experience">
      <Container>
        <SectionHeader
          label="Experience"
          title="Experience"
          description="A journey of learning, building, and growing through education, internships, and real-world projects."
        />

        <ExperienceTimeline />
      </Container>
    </Section>
  );
}
