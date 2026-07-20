"use client";

import { resumePreviewPlaceholder } from "@/content/placeholders/resume-preview";
import { ResumeWalletCard } from "@/components/resume/resume-wallet-card";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";

export function ResumePreviewSection() {
  return (
    <Section
      id="resume-preview"
      aria-label="Resume Preview"
      className="section-alt"
    >
      <Container>
        <SectionHeader
          label={resumePreviewPlaceholder.label}
          title={resumePreviewPlaceholder.title}
          description={resumePreviewPlaceholder.description}
        />

        <Reveal delay={0.08} className="section-stack">
          <ResumeWalletCard />
        </Reveal>
      </Container>
    </Section>
  );
}
