"use client";

import { aboutPlaceholder } from "@/content/placeholders/about";
import { AboutInfoCardComponent } from "./about-info-card";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import {
  StaggerItem,
  StaggerReveal,
} from "@/components/shared/stagger-reveal";

export function AboutSection() {
  return (
    <Section
      id="about"
      aria-label="About"
      className="py-[clamp(5.5rem,11vw,8.5rem)]"
    >
      <Container className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="heading-xl text-balance text-foreground">
            {aboutPlaceholder.title}
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <p className="mx-auto max-w-xl text-[1.0625rem] leading-[1.8] text-muted sm:text-lg">
            {aboutPlaceholder.introduction}
          </p>
        </Reveal>

        <StaggerReveal className="mx-auto mt-16 grid max-w-3xl gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-20">
          {aboutPlaceholder.infoCards.map((card) => (
            <StaggerItem key={card.id}>
              <AboutInfoCardComponent card={card} />
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
