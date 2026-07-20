"use client";

import { motion } from "framer-motion";

import type { AboutInfoCard } from "@/content/placeholders/about";
import { cn } from "@/lib/utils";

type AboutInfoCardProps = {
  card: AboutInfoCard;
  className?: string;
};

export function AboutInfoCardComponent({ card, className }: AboutInfoCardProps) {
  const Icon = card.icon;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group glass flex h-full flex-col items-center rounded-2xl px-6 py-7 text-center shadow-premium",
        "transition-shadow duration-500 hover:shadow-[0_20px_50px_-24px_rgba(99,102,241,0.22)]",
        className
      )}
    >
      <div className="flex size-11 items-center justify-center rounded-xl border border-white/6 bg-white/[0.04] transition-colors duration-300 group-hover:border-white/10 group-hover:bg-white/[0.07]">
        <Icon
          className="size-[18px] text-muted-foreground transition-colors duration-300 group-hover:text-foreground"
          strokeWidth={1.5}
        />
      </div>

      <p className="label-mono mt-5 mb-2 text-[0.65rem]">{card.label}</p>
      <h3 className="text-base font-semibold tracking-tight sm:text-lg">
        {card.value}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{card.detail}</p>
    </motion.article>
  );
}
