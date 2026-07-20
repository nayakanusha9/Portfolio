"use client";

import { Building2, User } from "lucide-react";

import { TechLogo } from "@/components/tech/tech-logo";
import { cn } from "@/lib/utils";
import { AnimatedConnector } from "./animated-connector";
import { PipelineNode } from "./pipeline-node";

type AzureDeploymentDiagramProps = {
  compact?: boolean;
  animated?: boolean;
  className?: string;
};

const pipeline = [
  { label: "Developer", Icon: User },
  { label: "GitHub Repository", iconKey: "siGithub" },
  { label: "GitHub Actions", iconKey: "siGithubactions" },
  { label: "Docker Build", iconKey: "siDocker" },
  { label: "Azure Container Registry", iconKey: "siMicrosoftazure" },
  { label: "Argo CD", iconKey: "siArgo" },
  { label: "Azure Kubernetes Service", iconKey: "siKubernetes" },
  { label: "Hospital Microservices", Icon: Building2 },
  { label: "Prometheus", iconKey: "siPrometheus" },
  { label: "Grafana", iconKey: "siGrafana" },
] as const;

const compactPipeline = [
  { label: "GitHub", iconKey: "siGithub" },
  { label: "Actions", iconKey: "siGithubactions" },
  { label: "Docker", iconKey: "siDocker" },
  { label: "Argo CD", iconKey: "siArgo" },
  { label: "Kubernetes", iconKey: "siKubernetes" },
  { label: "Grafana", iconKey: "siGrafana" },
] as const;

export function AzureDeploymentDiagram({
  compact = false,
  animated = true,
  className,
}: AzureDeploymentDiagramProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 bg-gradient-to-br from-[#041525] via-[#062a4a] to-[#020a12]",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_15%,rgba(0,120,212,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_85%,rgba(80,230,255,0.1),transparent_50%)]" />

      <div
        className={cn(
          "relative flex h-full items-center justify-center overflow-hidden",
          compact ? "px-3 py-2" : "flex-col px-4 py-6 sm:px-6"
        )}
      >
        {!compact && (
          <p className="mb-4 text-[10px] font-semibold tracking-[0.16em] text-[#50E6FF]/70 uppercase">
            Azure DevOps Pipeline
          </p>
        )}

        {compact ? (
          <div className="flex w-full max-w-[92%] items-center justify-center gap-1 sm:gap-1.5">
            {compactPipeline.map((step, index) => (
              <div key={step.label} className="flex min-w-0 flex-1 items-center">
                <div className="flex min-w-0 flex-1 flex-col items-center gap-1">
                  <div className="flex size-8 items-center justify-center rounded-full border border-[#0078D4]/25 bg-[#0078D4]/10 sm:size-9">
                    <TechLogo iconKey={step.iconKey} size={14} />
                  </div>
                  <p className="w-full truncate text-center text-[7px] font-medium text-white/75 sm:text-[8px]">
                    {step.label}
                  </p>
                </div>
                {index < compactPipeline.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mx-0.5 h-px min-w-2 flex-1 bg-gradient-to-r from-[#0078D4]/10 via-[#50E6FF]/35 to-[#0078D4]/10"
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex w-full max-w-[280px] flex-col items-center gap-0.5">
            {pipeline.map((step, index) => (
              <div key={step.label} className="flex w-full flex-col items-center">
                <PipelineNode
                  label={step.label}
                  iconKey={"iconKey" in step ? step.iconKey : undefined}
                  Icon={"Icon" in step ? step.Icon : undefined}
                  compact={compact}
                  accent="azure"
                />
                {index < pipeline.length - 1 && (
                  <AnimatedConnector animated={animated} accent="azure" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
