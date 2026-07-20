import type { ProjectDiagram } from "@/types/project";
import { cn } from "@/lib/utils";
import { AiPipelineDiagram } from "./ai-pipeline-diagram";
import { AzureDeploymentDiagram } from "./azure-deployment-diagram";

type ProjectDiagramViewProps = {
  diagram: ProjectDiagram;
  compact?: boolean;
  animated?: boolean;
  className?: string;
};

export function ProjectDiagramView({
  diagram,
  compact = false,
  animated = true,
  className,
}: ProjectDiagramViewProps) {
  return (
    <div className={cn("relative h-full w-full", className)}>
      {diagram === "azure-deployment" && (
        <AzureDeploymentDiagram compact={compact} animated={animated} />
      )}
      {diagram === "ai-pipeline" && (
        <AiPipelineDiagram compact={compact} animated={animated} />
      )}
    </div>
  );
}
