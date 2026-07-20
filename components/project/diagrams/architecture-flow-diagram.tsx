"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import type { ProjectArchitectureNode } from "@/types/project";
import { cn } from "@/lib/utils";

type ArchitectureFlowDiagramProps = {
  nodes: ProjectArchitectureNode[];
  className?: string;
  accent?: "teal" | "azure" | "violet";
};

export function ArchitectureFlowDiagram({
  nodes,
  className,
  accent = "teal",
}: ArchitectureFlowDiagramProps) {
  const accentStyles = {
    teal: "border-teal-400/20 bg-teal-500/[0.05]",
    azure: "border-[#0078D4]/20 bg-[#0078D4]/[0.05]",
    violet: "border-violet-400/20 bg-violet-500/[0.05]",
  }[accent];

  return (
    <div className={cn("mx-auto max-w-md", className)}>
      <div className="flex flex-col items-center gap-3">
        {nodes.map((node, index) => (
          <div key={node.id} className="flex w-full flex-col items-center">
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "w-full rounded-2xl border p-5 text-center shadow-premium backdrop-blur-sm",
                accentStyles
              )}
            >
              <p className="font-semibold tracking-tight">{node.label}</p>
              <p className="mt-1 text-sm text-muted">{node.subtitle}</p>
            </motion.div>
            {index < nodes.length - 1 && (
              <div className="my-1 flex flex-col items-center gap-0.5 py-1 text-muted/40">
                <span className="h-4 w-px bg-gradient-to-b from-border to-accent/40" />
                <ArrowUpRight className="size-3 rotate-90" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
