"use client";

import type { TechSkillItem } from "@/content/placeholders/tech-arsenal";
import { TechLogo } from "@/components/tech/tech-logo";
import { cn } from "@/lib/utils";

type TechSkillCardProps = {
  tech: TechSkillItem;
};

export function TechSkillCard({ tech }: TechSkillCardProps) {
  const usageItems = [
    ...tech.usedIn.projects.map((item) => ({ type: "project" as const, label: item })),
    ...tech.usedIn.experience.map((item) => ({
      type: "experience" as const,
      label: item,
    })),
  ];
  const hasUsage = usageItems.length > 0;

  return (
    <div className="group/skill relative">
      <article
        className={cn(
          "tech-skill-shell relative flex min-h-[108px] flex-col items-center justify-center gap-3",
          "rounded-2xl border border-border-subtle bg-surface/50 p-4 backdrop-blur-sm",
          "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "hover:-translate-y-1 hover:border-accent/25 hover:bg-surface/70",
          "hover:shadow-[0_18px_40px_-22px_rgba(99,102,241,0.45)]",
          "focus-within:-translate-y-1 focus-within:border-accent/25 focus-within:shadow-[0_18px_40px_-22px_rgba(99,102,241,0.45)]"
        )}
        aria-label={tech.name}
        tabIndex={0}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-violet/0 via-accent-blue/0 to-accent-cyan/0 opacity-0 transition-opacity duration-300 group-hover/skill:from-accent-violet/10 group-hover/skill:via-accent-blue/5 group-hover/skill:to-accent-cyan/10 group-hover/skill:opacity-100 group-focus-within/skill:opacity-100"
        />

        <div className="relative flex size-11 items-center justify-center rounded-xl border border-white/8 bg-white/5">
          <TechLogo iconKey={tech.iconKey} size={24} />
        </div>
        <p className="relative text-center text-sm font-medium tracking-tight">
          {tech.name}
        </p>
      </article>

      <div
        className={cn(
          "pointer-events-none absolute top-[calc(100%+0.75rem)] left-1/2 z-30 w-[min(18rem,calc(100vw-2rem))] -translate-x-1/2",
          "rounded-2xl border border-border-subtle bg-surface/95 p-4 shadow-premium-lg backdrop-blur-xl",
          "opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover/skill:opacity-100 group-hover/skill:translate-y-0 group-focus-within/skill:opacity-100",
          "translate-y-1 group-hover/skill:pointer-events-auto"
        )}
        role="tooltip"
      >
        <p className="text-sm font-medium text-foreground">{tech.description}</p>

        {hasUsage && (
          <div className="mt-3 border-t border-border-subtle pt-3">
            <p className="label-mono mb-2 text-[0.62rem]">Used in</p>
            <ul className="space-y-1.5">
              {usageItems.map((item) => (
                <li
                  key={`${item.type}-${item.label}`}
                  className="flex items-start gap-2 text-sm text-muted"
                >
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent/80" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div
          aria-hidden="true"
          className="absolute bottom-full left-1/2 mb-[-0.35rem] h-2 w-2 -translate-x-1/2 rotate-45 border-l border-t border-border-subtle bg-surface/95"
        />
      </div>
    </div>
  );
}
