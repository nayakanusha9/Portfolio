"use client";

import { useState } from "react";

import { certificationsPlaceholder } from "@/content/placeholders/certifications";
import type { CertificationItem } from "@/content/placeholders/certifications";
import { CertificationCard } from "@/components/certification/certification-card";
import { CertificationPreviewModal } from "@/components/certification/certification-preview-modal";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Section } from "@/components/shared/section";
import {
  StaggerItem,
  StaggerReveal,
} from "@/components/shared/stagger-reveal";

export function CertificationsSection() {
  const [activeCertification, setActiveCertification] =
    useState<CertificationItem | null>(null);

  return (
    <Section
      id="certifications"
      aria-label="Certifications"
      className="section-alt"
    >
      <Container>
        <SectionHeader
          label="Certifications"
          title="Certifications"
          description="Industry-recognized certifications that strengthened my expertise across Cloud, DevOps, AI, and modern software development."
        />

        <StaggerReveal className="section-stack grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificationsPlaceholder.map((certification) => (
            <StaggerItem key={certification.id}>
              <CertificationCard
                certification={certification}
                onViewCertificate={setActiveCertification}
              />
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Container>

      <CertificationPreviewModal
        certification={activeCertification}
        onClose={() => setActiveCertification(null)}
      />
    </Section>
  );
}
