"use client";

import type { ProjectCardMedia, ProjectDiagram } from "@/types/project";
import { cn } from "@/lib/utils";
import { ProjectCardImage } from "./project-card-image";
import { ProjectDiagramView } from "../diagrams/project-diagram-view";
import { ArthomaxHeroBanner } from "../previews/arthomax-hero-banner";

type ProjectCardMediaProps = {
  media: ProjectCardMedia | { type: "diagram"; diagram: ProjectDiagram };
  className?: string;
  interactive?: boolean;
};

export function ProjectCardMediaView({
  media,
  className,
  interactive = true,
}: ProjectCardMediaProps) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      {media.type === "image" && (
        <ProjectCardImage
          src={media.src}
          alt={media.alt}
          interactive={interactive}
        />
      )}
      {media.type === "illustration" && media.illustration === "arthomax-hero" && (
        <ArthomaxHeroBanner compact={!interactive} />
      )}
      {(media.type === "illustration" && media.illustration === "azure-deployment") ||
      media.type === "diagram" ? (
        <ProjectDiagramView
          diagram={
            media.type === "diagram" ? media.diagram : "azure-deployment"
          }
          compact={!interactive}
          animated={interactive}
        />
      ) : null}
    </div>
  );
}
