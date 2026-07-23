"use client";

import Link from "next/link";
import { ArrowLeft, Github } from "lucide-react";

import { ArchitectureFlowDiagram } from "@/components/project/diagrams/architecture-flow-diagram";
import { ProjectDiagramView } from "@/components/project/diagrams/project-diagram-view";
import { ProjectImageCarousel } from "@/components/project/gallery/project-image-carousel";
import { OrbitalTechVisualization } from "@/components/project/orbital-tech-visualization";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import type { ProjectCaseStudy } from "@/types/project";
import type { ProjectGalleryImage } from "@/lib/project-output";
import { cn } from "@/lib/utils";

type ProjectCaseStudyViewProps = {
  project: ProjectCaseStudy;
  galleryImages: ProjectGalleryImage[];
};

function GlassSection({
  title,
  children,
  className,
  delay = 0,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={cn("section-stack", className)}>
      <h2 className="heading-md">{title}</h2>
      <div className="mt-6 rounded-2xl border border-border-subtle bg-surface/35 p-6 shadow-premium backdrop-blur-md sm:p-8">
        {children}
      </div>
    </Reveal>
  );
}

function getArchitectureAccent(slug: string): "teal" | "azure" | "violet" {
  if (slug === "arthomax") return "teal";
  if (slug === "cloud-native-deployment") return "azure";
  return "violet";
}

export function ProjectCaseStudyView({
  project,
  galleryImages,
}: ProjectCaseStudyViewProps) {
  const isCloudProject = project.slug === "cloud-native-deployment";
  const showArchitecture = project.showArchitecture ?? true;
  const showChallenges =
    (project.showChallenges ?? true) &&
    !isCloudProject &&
    project.challengesSolutions.length > 0;
  const showLearnings =
    (project.showLearnings ?? true) &&
    !isCloudProject &&
    project.learnings.length > 0;
  const repoUrl = project.detailRepoUrl;

  return (
    <div className="pb-24">
      <section className="relative overflow-hidden border-b border-border-subtle">
        <div
          aria-hidden="true"
          className={cn("absolute inset-0 bg-gradient-to-br opacity-40", project.gradient)}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(99,102,241,0.12),transparent_60%)]"
        />

        <Container className="relative section-padding pb-14 pt-8 sm:pb-20">
          <Link
            href="/#featured-projects"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground focus-ring rounded-sm"
          >
            <ArrowLeft className="size-4" />
            Back to Projects
          </Link>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <Reveal>
              <p className="label-mono mb-4">{project.category}</p>
              <h1 className="heading-xl max-w-md text-balance leading-[1.08]">
                {project.heroTitleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
                {project.summary}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                <span className="text-muted">Duration · </span>
                {project.duration}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <OrbitalTechVisualization technologies={project.orbitalTech} />
            </Reveal>
          </div>
        </Container>
      </section>

      <Container className="section-padding pt-0">
        <GlassSection title="Overview">
          <p className="max-w-3xl text-[1.0625rem] leading-[1.8] text-muted">
            {project.overview}
          </p>
        </GlassSection>

        {showArchitecture && (
          <GlassSection title="Architecture" delay={0.04}>
            {isCloudProject && project.architectureSummary ? (
              <p className="max-w-3xl text-[1.0625rem] leading-[1.8] text-muted">
                {project.architectureSummary}
              </p>
            ) : project.architecture.type === "flow" ? (
              <ArchitectureFlowDiagram
                nodes={project.architecture.nodes}
                accent={getArchitectureAccent(project.slug)}
              />
            ) : (
              <div className="overflow-hidden rounded-xl border border-border-subtle/80 bg-black/20">
                <div className="relative aspect-[16/10] sm:aspect-[16/9]">
                  <ProjectDiagramView
                    diagram={project.architecture.diagram}
                    compact={false}
                    animated
                  />
                </div>
              </div>
            )}
          </GlassSection>
        )}

        {isCloudProject && (
          <GlassSection title="CI/CD Pipeline" delay={0.06}>
            <div className="overflow-hidden rounded-xl border border-border-subtle/80 bg-black/20">
              <div className="relative aspect-[16/10] sm:aspect-[16/9]">
                <ProjectDiagramView diagram="azure-deployment" compact={false} animated />
              </div>
            </div>
          </GlassSection>
        )}

        {project.showGallery && galleryImages.length > 0 && (
          <Reveal delay={0.08} className="section-stack">
            <h2 className="heading-md">Output</h2>
            <div className="mt-6">
              <ProjectImageCarousel images={galleryImages} />
            </div>
          </Reveal>
        )}

        {showChallenges && (
          <GlassSection title="Challenges & Solutions" delay={0.1}>
            <div className="space-y-5">
              {project.challengesSolutions.map((item) => (
                <div
                  key={item.challenge}
                  className="rounded-xl border border-border-subtle/70 bg-background/20 p-5 sm:p-6"
                >
                  <p className="text-sm font-semibold tracking-tight text-foreground">
                    {item.challenge}
                  </p>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </GlassSection>
        )}

        {showLearnings && (
          <GlassSection title="Key Learnings" delay={0.12}>
            <ul className="max-w-3xl space-y-3">
              {project.learnings.map((learning) => (
                <li
                  key={learning}
                  className="flex gap-3 text-[1rem] leading-relaxed text-muted"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/80" />
                  {learning}
                </li>
              ))}
            </ul>
          </GlassSection>
        )}

        {project.showGitHub && repoUrl && (
          <Reveal delay={0.14} className="section-stack">
            <div className="flex flex-col items-start gap-5 rounded-2xl border border-border-subtle bg-surface/35 p-6 shadow-premium backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h2 className="heading-md text-xl sm:text-2xl">GitHub</h2>
                <p className="mt-2 text-sm text-muted">
                  Explore the source code and deployment configuration.
                </p>
              </div>
              <Button variant="outline" className="rounded-full" asChild>
                <Link href={repoUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="size-4" />
                  View Repository
                </Link>
              </Button>
            </div>
          </Reveal>
        )}

        <Reveal delay={0.16} className="section-stack pt-2">
          <Button variant="ghost" className="rounded-full" asChild>
            <Link href="/#featured-projects">
              <ArrowLeft className="size-4" />
              Back to Projects
            </Link>
          </Button>
        </Reveal>
      </Container>
    </div>
  );
}
