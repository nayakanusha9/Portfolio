"use client";

import type { TechArsenalItem } from "@/content/placeholders/tech-arsenal";
import { HoverLift } from "@/components/shared/hover-lift";
import { PremiumCardShell } from "@/components/shared/premium-card-shell";
import { TechLogo } from "@/components/tech/tech-logo";
import { cardShell } from "@/lib/card-styles";
import { cn } from "@/lib/utils";

type TechCardProps = {
  tech: TechArsenalItem;
};

export function TechCard({ tech }: TechCardProps) {
  return (
    <HoverLift>
      <article
        className="h-full"
        aria-label={`${tech.name} — ${tech.category}`}
      >
        <PremiumCardShell
          innerClassName="relative flex min-h-[220px] flex-col overflow-hidden"
        >
          <div className="flex flex-1 flex-col p-5 transition-opacity duration-300 group-hover:opacity-0">
            <div className="flex items-start justify-between gap-3">
              <div className={cn(cardShell.iconWrap, "size-11")}>
                <TechLogo iconKey={tech.iconKey} size={26} />
              </div>
              <span className="rounded-full border border-border-subtle px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted">
                {tech.category}
              </span>
            </div>

            <h3 className="mt-4 text-base font-semibold tracking-tight">
              {tech.name}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
              {tech.description}
            </p>
          </div>

          <div
            className={cn(
              "absolute inset-0 flex flex-col justify-center p-5 opacity-0 transition-opacity duration-300",
              "group-hover:opacity-100",
              "bg-background/88 backdrop-blur-md"
            )}
            aria-hidden="true"
          >
            <p className="label-mono mb-4 text-[0.65rem]">Used in</p>
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Experience
                </p>
                <ul className="space-y-1">
                  {tech.usedIn.experience.map((item) => (
                    <li key={item} className="text-sm text-foreground/90">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Projects
                </p>
                <ul className="space-y-1">
                  {tech.usedIn.projects.map((item) => (
                    <li key={item} className="text-sm text-foreground/90">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </PremiumCardShell>
      </article>
    </HoverLift>
  );
}
