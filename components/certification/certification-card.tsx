"use client";

import { ExternalLink } from "lucide-react";

import type { CertificationItem } from "@/content/placeholders/certifications";
import { HoverLift } from "@/components/shared/hover-lift";
import { PremiumCardShell } from "@/components/shared/premium-card-shell";
import { TechLogo } from "@/components/tech/tech-logo";
import { Button } from "@/components/ui/button";
import { cardShell } from "@/lib/card-styles";
import { cn } from "@/lib/utils";

type CertificationCardProps = {
  certification: CertificationItem;
  onViewCertificate: (certification: CertificationItem) => void;
};

export function CertificationCard({
  certification,
  onViewCertificate,
}: CertificationCardProps) {
  return (
    <HoverLift strength="strong">
      <article className="h-full">
        <PremiumCardShell innerClassName="relative flex min-h-[280px] flex-col overflow-hidden">
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -right-8 -top-8 size-32 rounded-full opacity-[0.035]",
              "bg-gradient-to-br from-accent-violet to-accent-cyan"
            )}
          />

          <div className="relative flex flex-1 flex-col p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className={cn(cardShell.iconWrap, "size-14")}>
                <TechLogo iconKey={certification.iconKey} size={30} />
              </div>
              <span className="label-mono text-[0.65rem] text-muted">
                {certification.completedAt}
              </span>
            </div>

            <div className="mt-6 flex flex-1 flex-col">
              <h3 className="text-lg font-semibold tracking-tight leading-snug">
                {certification.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{certification.provider}</p>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="mt-6 w-full border-border-subtle bg-background/50 backdrop-blur-sm"
              aria-label={`View ${certification.title} certificate`}
              onClick={() => onViewCertificate(certification)}
            >
              View Certificate
              <ExternalLink className="size-3.5 opacity-70" />
            </Button>
          </div>
        </PremiumCardShell>
      </article>
    </HoverLift>
  );
}
