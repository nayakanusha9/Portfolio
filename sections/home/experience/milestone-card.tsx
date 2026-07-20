"use client";

import { motion } from "framer-motion";

import type { TimelineMilestone } from "@/content/placeholders/experience";
import { cn } from "@/lib/utils";

type MilestoneCardProps = {
  milestone: TimelineMilestone;
  index: number;
};

export function MilestoneCard({ milestone, index }: MilestoneCardProps) {
  const Icon = milestone.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.45, margin: "-40px" }}
      transition={{
        duration: 0.65,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative w-full max-w-md",
        milestone.align === "left" ? "mr-auto lg:pr-12" : "ml-auto lg:pl-12"
      )}
    >
      <div
        className={cn(
          "glass rounded-2xl p-6 shadow-premium transition-shadow duration-500",
          "group-hover:shadow-[0_20px_50px_-18px_rgba(99,102,241,0.2)]"
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-foreground/[0.05] transition-colors duration-300 group-hover:bg-foreground/[0.08]">
            <Icon
              className="size-[18px] text-muted-foreground transition-colors duration-300 group-hover:text-foreground"
              strokeWidth={1.5}
            />
          </div>
          <p className="label-mono shrink-0 text-[0.65rem] normal-case tracking-normal">
            {milestone.period}
          </p>
        </div>

        <h3 className="mt-4 text-lg font-semibold tracking-tight">
          {milestone.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          {milestone.subtitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {milestone.description}
        </p>
      </div>
    </motion.article>
  );
}
