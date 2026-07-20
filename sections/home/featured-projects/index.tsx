"use client";

import { getFeaturedProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project/project-card";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Section } from "@/components/shared/section";
import {
  StaggerItem,
  StaggerReveal,
} from "@/components/shared/stagger-reveal";

export function FeaturedProjectsSection() {
  const projects = getFeaturedProjects();

  return (
    <Section id="featured-projects" aria-label="Projects">
      <Container>
        <SectionHeader
          label="Projects"
          title="Projects"
          description="A collection of projects that reflect my journey across AI, Cloud, DevOps, and Full-Stack development."
        />

        <StaggerReveal className="section-stack grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {projects.map((project) => (
            <StaggerItem key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
