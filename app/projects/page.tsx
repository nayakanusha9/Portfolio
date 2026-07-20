import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ProjectCard } from "@/components/project/project-card";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/constants/site";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects by ${siteConfig.author.name} — AI, Cloud, DevOps, and Full-Stack development.`,
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <Container className="section-padding">
      <header className="max-w-2xl">
        <p className="label-mono mb-4">Projects</p>
        <h1 className="heading-lg">Projects</h1>
        <p className="body-lg mt-4">
          A collection of projects that reflect my journey across AI, Cloud,
          DevOps, and Full-Stack development.
        </p>
      </header>

      <div className="section-stack grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <p className="section-stack text-center">
        <Link
          href="/"
          className="link-underline inline-flex items-center gap-2 pb-0.5 text-sm font-medium text-muted transition-colors hover:text-foreground focus-ring rounded-sm"
        >
          Back to home
          <ArrowUpRight className="size-3.5" />
        </Link>
      </p>
    </Container>
  );
}
