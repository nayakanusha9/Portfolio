"use client";

import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";

import { heroEntrance, heroEntranceItem } from "@/animations/hero";
import { heroPlaceholder } from "@/content/placeholders/home";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { HeroOpportunityBadge } from "./hero-opportunity-badge";
import { HeroTechChips } from "./hero-tech-chips";

export function HeroContent() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={heroEntrance}
      className="mx-auto flex w-full max-w-2xl flex-col items-center text-center"
    >
      <HeroOpportunityBadge />

      <motion.div variants={heroEntranceItem}>
        <p className="hero-intro-greeting text-foreground/75">
          {heroPlaceholder.greeting}
        </p>
        <h1 className="hero-intro-name mt-1 text-foreground">
          {heroPlaceholder.intro}
        </h1>
      </motion.div>

      <motion.p
        variants={heroEntranceItem}
        className="mt-5 text-sm font-medium tracking-[0.18em] text-foreground/55 uppercase sm:text-[0.8125rem]"
      >
        {heroPlaceholder.role}
      </motion.p>

      <motion.div variants={heroEntranceItem} className="mt-8 space-y-0.5">
        <p className="hero-intro-tagline text-foreground/85">
          {heroPlaceholder.taglineLine1}
        </p>
        <p className="hero-intro-tagline text-foreground/85">
          {heroPlaceholder.taglineLine2}
        </p>
      </motion.div>

      <motion.div
        variants={heroEntranceItem}
        className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
      >
        <MagneticButton variant="gradient" size="lg" asChild strength={0.2}>
          <Link href={heroPlaceholder.primaryCta.href} className="group">
            {heroPlaceholder.primaryCta.label}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </MagneticButton>
        <MagneticButton variant="outline" size="lg" asChild strength={0.16}>
          <Link
            href={heroPlaceholder.secondaryCta.href}
            className="group border-foreground/12 bg-foreground/[0.04] text-foreground backdrop-blur-sm hover:bg-foreground/[0.08]"
          >
            <Download className="size-4" />
            {heroPlaceholder.secondaryCta.label}
          </Link>
        </MagneticButton>
      </motion.div>

      <HeroTechChips />
    </motion.div>
  );
}
