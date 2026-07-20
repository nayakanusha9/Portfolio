"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import { TechLogo } from "@/components/tech/tech-logo";
import type { ProjectTechItem } from "@/types/project";
import { cn } from "@/lib/utils";

type OrbitalTechVisualizationProps = {
  technologies: ProjectTechItem[];
  className?: string;
};

export function OrbitalTechVisualization({
  technologies,
  className,
}: OrbitalTechVisualizationProps) {
  const orbitTech = technologies;
  const orbitDuration = 52;
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const orbitRadius = useMemo(() => {
    const iconDiameter = 56;
    const gap = 16;
    const minRadius = ((iconDiameter + gap) * orbitTech.length) / (2 * Math.PI);
    return Math.max(112, minRadius);
  }, [orbitTech.length]);

  return (
    <div
      className={cn(
        "relative mx-auto aspect-square w-full max-w-[380px]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full border border-accent/10 bg-accent/[0.04] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10"
      />

      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: orbitDuration, repeat: Infinity, ease: "linear" }}
      >
        {orbitTech.map((tech, index) => {
          const angle = (360 / orbitTech.length) * index;

          return (
            <div
              key={`${tech.iconKey}-${tech.name}`}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `rotate(${angle}deg) translateY(-${orbitRadius}px)`,
              }}
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: orbitDuration,
                  repeat: Infinity,
                  ease: "linear",
                }}
                onMouseEnter={() => setHoveredTech(tech.name)}
                onMouseLeave={() => setHoveredTech(null)}
                className="group relative -translate-x-1/2"
              >
                <div
                  className={cn(
                    "flex size-[3.25rem] items-center justify-center rounded-full border border-border-subtle bg-surface/90 shadow-premium backdrop-blur-md transition-all duration-300 sm:size-14",
                    hoveredTech === tech.name &&
                      "border-accent/40 shadow-[0_0_28px_-4px_rgba(99,102,241,0.65)]"
                  )}
                >
                  <TechLogo iconKey={tech.iconKey} size={24} />
                </div>

                {hoveredTech === tech.name && (
                  <div className="pointer-events-none absolute left-1/2 top-[calc(100%+0.5rem)] z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-border-subtle bg-surface/95 px-3 py-1 text-[11px] font-medium text-foreground shadow-premium backdrop-blur-md">
                    {tech.name}
                  </div>
                )}
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      <div className="absolute left-1/2 top-1/2 z-10 flex size-[4.5rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-accent/20 bg-surface/85 shadow-[0_0_32px_-10px_rgba(99,102,241,0.4)] backdrop-blur-md sm:size-20">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent/75">
          Stack
        </p>
      </div>
    </div>
  );
}
