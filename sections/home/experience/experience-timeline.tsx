"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import {
  experienceTimeline,
  TIMELINE_NODE_POSITIONS,
  TIMELINE_PATH,
} from "@/content/placeholders/experience";
import { MilestoneCard } from "./milestone-card";

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.25"],
  });

  const pathProgress = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );
  const glowOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.15, 0.5, 0.75]);

  return (
    <div ref={containerRef} className="relative section-stack">
      {/* Desktop: curved glowing path */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <svg
          viewBox="0 0 400 720"
          preserveAspectRatio="xMidYMid meet"
          className="absolute left-1/2 top-0 h-full w-[min(440px,38%)] -translate-x-1/2 overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient id="timeline-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(139,92,246,0.2)" />
              <stop offset="50%" stopColor="rgba(99,102,241,0.9)" />
              <stop offset="100%" stopColor="rgba(6,182,212,0.8)" />
            </linearGradient>
            <filter id="timeline-glow" x="-80%" y="-20%" width="260%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d={TIMELINE_PATH}
            stroke="var(--border-subtle)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity={0.5}
          />

          <motion.path
            d={TIMELINE_PATH}
            stroke="url(#timeline-gradient)"
            strokeWidth="8"
            strokeLinecap="round"
            opacity={0.25}
            filter="url(#timeline-glow)"
            style={{ pathLength: pathProgress }}
          />

          <motion.path
            d={TIMELINE_PATH}
            stroke="url(#timeline-gradient)"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#timeline-glow)"
            style={{ pathLength: pathProgress }}
          />

          {TIMELINE_NODE_POSITIONS.map((node, index) => (
            <g key={experienceTimeline[index]?.id ?? index}>
              <circle
                cx={node.x}
                cy={node.y}
                r="11"
                className="fill-background"
                stroke="var(--border)"
                strokeWidth="2"
              />
              <motion.circle
                cx={node.x}
                cy={node.y}
                r="11"
                fill="url(#timeline-gradient)"
                style={{ opacity: glowOpacity }}
              />
              <circle cx={node.x} cy={node.y} r="4" className="fill-foreground" />
            </g>
          ))}
        </svg>
      </div>

      {/* Milestones */}
      <div className="relative space-y-14 lg:space-y-[5rem]">
        {experienceTimeline.map((milestone, index) => (
          <div
            key={milestone.id}
            className={
              milestone.align === "left"
                ? "relative lg:flex lg:justify-start"
                : "relative lg:flex lg:justify-end"
            }
          >
            {/* Mobile spine dot */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-8 flex w-8 justify-center lg:hidden"
            >
              <div className="size-2.5 rounded-full border-2 border-background bg-accent shadow-[0_0_12px_rgba(99,102,241,0.45)]" />
            </div>

            <div className="pl-10 lg:pl-0 lg:w-[calc(50%-2rem)]">
              <MilestoneCard milestone={milestone} index={index} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
