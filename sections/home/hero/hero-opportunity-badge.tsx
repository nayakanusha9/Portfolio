"use client";

import { motion, useReducedMotion } from "framer-motion";

import { heroEntranceItem } from "@/animations/hero";
import { heroPlaceholder } from "@/content/placeholders/home";
import { cn } from "@/lib/utils";

export function HeroOpportunityBadge() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div variants={heroEntranceItem} className="mb-5 sm:mb-6">
      <motion.span
        whileHover={
          prefersReducedMotion
            ? undefined
            : { y: -1, scale: 1.02 }
        }
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "hero-opportunity-badge inline-flex items-center gap-2 rounded-full",
          "border border-white/10 bg-white/[0.04] px-3.5 py-1.5",
          "text-[11px] font-medium tracking-wide text-foreground/75",
          "backdrop-blur-md transition-[box-shadow,border-color,background-color] duration-300",
          "hover:border-emerald-400/20 hover:bg-white/[0.06] hover:text-foreground/90",
          "hover:shadow-[0_0_24px_rgba(52,211,153,0.12)]"
        )}
      >
        <span
          aria-hidden="true"
          className="relative flex size-2 shrink-0 items-center justify-center"
        >
          {!prefersReducedMotion && (
            <span className="absolute size-2 animate-ping rounded-full bg-emerald-400/40" />
          )}
          <span className="relative size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.65)]" />
        </span>
        {heroPlaceholder.opportunityBadge}
      </motion.span>
    </motion.div>
  );
}
