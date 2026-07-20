"use client";

import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";

import { ProjectCardMediaView } from "@/components/project/media/project-card-media";
import { Button } from "@/components/ui/button";
import type { ProjectListItem } from "@/types/project";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: ProjectListItem;
  className?: string;
};

export function ProjectCard({ project, className }: ProjectCardProps) {
  const projectHref = `/projects/${project.slug}`;
  const hasRepo = Boolean(project.repoUrl);

  return (
    <article
      className={cn(
        "project-showcase-shell group relative flex h-full flex-col rounded-2xl p-px",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="project-showcase-border absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
      />

      <div
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-[0.98rem]",
          "border border-border-subtle bg-surface/80 backdrop-blur-sm",
          "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:-translate-y-1.5 group-hover:border-transparent",
          "group-hover:shadow-[0_24px_60px_-24px_rgba(99,102,241,0.22)]"
        )}
      >
        <Link
          href={projectHref}
          className="relative block shrink-0 overflow-hidden focus-ring"
          aria-label={`View ${project.title}`}
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-surface-elevated">
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-br transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]",
                project.gradient
              )}
            />
            {project.imageAccent && (
              <div
                className={cn(
                  "absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]",
                  project.imageAccent
                )}
              />
            )}
            <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
              <ProjectCardMediaView media={project.cardMedia} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
          </div>
        </Link>

        <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold tracking-tight leading-snug">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-foreground/70">{project.summary}</p>
          </div>

          <ul className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-border-subtle bg-background/50 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center gap-2 pt-1">
            {hasRepo ? (
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 rounded-full border-border-subtle bg-transparent"
                asChild
              >
                <Link
                  href={project.repoUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                >
                  <Github className="size-4" />
                </Link>
              </Button>
            ) : (
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 rounded-full border-border-subtle bg-transparent"
                disabled
                aria-label="GitHub repository unavailable"
              >
                <Github className="size-4" />
              </Button>
            )}

            <Button
              variant="outline"
              size="sm"
              className="flex-1 rounded-full border-border-subtle bg-transparent transition-all duration-300 group-hover:border-accent/30 group-hover:bg-accent/5"
              asChild
            >
              <Link href={projectHref} className="group/btn">
                View Project
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/btn:-translate-y-px group-hover/btn:translate-x-px" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
