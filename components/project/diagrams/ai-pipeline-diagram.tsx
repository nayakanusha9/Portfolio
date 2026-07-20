"use client";

import {
  BarChart3,
  Car,
  Scan,
  Signal,
  Upload,
  Video,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { AnimatedConnector } from "./animated-connector";
import { PipelineNode } from "./pipeline-node";

type AiPipelineDiagramProps = {
  compact?: boolean;
  animated?: boolean;
  className?: string;
};

const pipeline = [
  { label: "Video Upload", Icon: Upload },
  { label: "YOLO Detection", Icon: Scan },
  { label: "Vehicle Counting", Icon: Car },
  { label: "Traffic Analysis", Icon: Video },
  { label: "Signal Decision", Icon: Signal },
  { label: "Dashboard", Icon: BarChart3 },
] as const;

export function AiPipelineDiagram({
  compact = false,
  animated = true,
  className,
}: AiPipelineDiagramProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 bg-gradient-to-br from-[#12082a] via-[#1a1040] to-[#0a0618]",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_20%,rgba(139,92,246,0.2),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(99,102,241,0.12),transparent_50%)]" />

      <div
        className={cn(
          "relative flex h-full flex-col items-center justify-center overflow-hidden",
          compact ? "px-2 py-3" : "px-4 py-6 sm:px-6"
        )}
      >
        {!compact && (
          <p className="mb-4 text-[10px] font-semibold tracking-[0.16em] text-violet-300/70 uppercase">
            AI Traffic Pipeline
          </p>
        )}

        <div
          className={cn(
            "flex w-full flex-col items-center",
            compact ? "max-w-[200px] scale-[0.92] gap-0" : "max-w-[260px] gap-0.5"
          )}
        >
          {pipeline.map((step, index) => (
            <div key={step.label} className="flex w-full flex-col items-center">
              <PipelineNode
                label={step.label}
                Icon={step.Icon}
                compact={compact}
                accent="violet"
              />
              {index < pipeline.length - 1 && (
                <AnimatedConnector animated={animated} accent="violet" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
