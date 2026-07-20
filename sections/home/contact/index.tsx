"use client";

import { contactPlaceholder } from "@/content/placeholders/contact";
import { ContactCard } from "@/components/contact/contact-card";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Section } from "@/components/shared/section";
import {
  StaggerItem,
  StaggerReveal,
} from "@/components/shared/stagger-reveal";

export function ContactSection() {
  return (
    <Section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-b-0 pb-0"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/40 to-surface" />
        <div className="absolute -left-1/4 top-0 h-[420px] w-[420px] rounded-full bg-accent-violet/8 blur-[100px]" />
        <div className="absolute -right-1/4 top-1/4 h-[360px] w-[360px] rounded-full bg-accent-cyan/6 blur-[100px]" />
      </div>

      <Container className="relative pb-[clamp(5rem,10vw,7rem)]">
        <SectionHeader
          id="contact-heading"
          align="center"
          label={contactPlaceholder.label}
          title={contactPlaceholder.title}
          description={contactPlaceholder.description}
          className="mx-auto max-w-3xl text-center"
        />

        <StaggerReveal className="section-stack mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {contactPlaceholder.cards.map((card) => (
            <StaggerItem key={card.id} className="min-w-0">
              <ContactCard card={card} />
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
