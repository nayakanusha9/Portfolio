"use client";

import { motion, useReducedMotion } from "framer-motion";

import { revealVariants } from "@/animations/variants";
import { defaultViewport } from "@/animations/transitions";
import { cn } from "@/lib/utils";
import type { RevealProps } from "@/types";

export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration,
  once = true,
  amount = defaultViewport.amount as number,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants = revealVariants[direction];

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      transition={{
        delay,
        ...(duration !== undefined && { duration }),
      }}
    >
      {children}
    </motion.div>
  );
}
