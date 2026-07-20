"use client";

import { motion, useReducedMotion } from "framer-motion";

import { CARD_LIFT, CARD_LIFT_STRONG } from "@/lib/card-styles";
import { cn } from "@/lib/utils";

type HoverLiftProps = {
  children: React.ReactNode;
  className?: string;
  strength?: "default" | "strong";
};

export function HoverLift({
  children,
  className,
  strength = "default",
}: HoverLiftProps) {
  const prefersReducedMotion = useReducedMotion();
  const hover = strength === "strong" ? CARD_LIFT_STRONG : CARD_LIFT;

  if (prefersReducedMotion) {
    return <div className={cn("group relative h-full", className)}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={hover}
      className={cn("group relative h-full", className)}
    >
      {children}
    </motion.div>
  );
}
