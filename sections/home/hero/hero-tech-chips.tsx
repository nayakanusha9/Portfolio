"use client";

import { motion, useReducedMotion } from "framer-motion";

import { TechLogo } from "@/components/tech/tech-logo";
import { heroEntranceItem } from "@/animations/hero";
import { cn } from "@/lib/utils";

const heroTechChips = [
  { label: "AWS", iconKey: "siAmazonwebservices" },
  { label: "DevOps", iconKey: "siJenkins" },
  { label: "Python", iconKey: "siPython" },
  { label: "AI", iconKey: "siOpenai" },
  { label: "SQL", iconKey: "siPostgresql" },
  { label: "Git", iconKey: "siGit" },
] as const;

export function HeroTechChips() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={heroEntranceItem}
      className="mt-10 flex max-w-lg flex-wrap items-center justify-center gap-2 sm:gap-2.5"
    >
      {heroTechChips.map((chip) => (
        <motion.span
          key={chip.label}
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "hero-tech-chip group inline-flex items-center gap-2 rounded-full",
            "border border-white/8 bg-white/[0.04] px-3 py-1.5",
            "text-[11px] font-medium tracking-wide text-foreground/70",
            "backdrop-blur-md transition-[box-shadow,border-color,background-color] duration-300",
            "hover:border-white/14 hover:bg-white/[0.07] hover:text-foreground/90",
            "hover:shadow-[0_0_20px_rgba(99,102,241,0.14)]"
          )}
        >
          <TechLogo
            iconKey={chip.iconKey}
            size={14}
            className="opacity-80 transition-opacity duration-300 group-hover:opacity-100"
          />
          {chip.label}
        </motion.span>
      ))}
    </motion.div>
  );
}
