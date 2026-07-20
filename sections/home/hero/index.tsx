"use client";

import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { heroScrollPulse } from "@/animations/hero";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { cn } from "@/lib/utils";
import { HeroContent } from "./hero-content";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[calc(100dvh-4rem)] items-center justify-center overflow-hidden border-b-0 !py-0"
    >
      <Container className="relative z-10 flex w-full flex-col items-center justify-center px-4 py-12 sm:py-14">
        <HeroContent />
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: prefersReducedMotion ? 0 : 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 sm:bottom-8"
      >
        <Link
          href="#featured-projects"
          className={cn(
            "group inline-flex flex-col items-center gap-2 text-foreground/40",
            "transition-colors hover:text-foreground/65 focus-ring rounded-sm"
          )}
          aria-label="Scroll to featured projects"
        >
          <motion.span
            variants={prefersReducedMotion ? undefined : heroScrollPulse}
            initial="initial"
            animate={prefersReducedMotion ? undefined : "animate"}
          >
            <ArrowDown className="size-4" strokeWidth={1.5} />
          </motion.span>
          <span className="label-mono text-[0.6rem] tracking-[0.16em]">Scroll</span>
        </Link>
      </motion.div>
    </Section>
  );
}
