"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { ContactCardItem } from "@/content/placeholders/contact";
import { HoverLift } from "@/components/shared/hover-lift";
import { PremiumCardShell } from "@/components/shared/premium-card-shell";
import { cardShell } from "@/lib/card-styles";
import { cn } from "@/lib/utils";

type ContactCardProps = {
  card: ContactCardItem & { valueDetail?: string };
};

function ContactCardContent({
  card,
  isInteractive,
}: {
  card: ContactCardProps["card"];
  isInteractive: boolean;
}) {
  const Icon = card.icon;

  return (
    <PremiumCardShell innerClassName="flex min-h-[160px] flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className={cn(cardShell.iconWrap, "size-11")}>
          <Icon className="size-[18px] text-foreground/80" strokeWidth={1.5} />
        </div>
        {isInteractive && (
          <ArrowUpRight
            className="size-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
            aria-hidden="true"
          />
        )}
      </div>

      <div className="mt-5 flex min-w-0 flex-1 flex-col">
        <p className="label-mono text-[0.65rem]">{card.label}</p>
        <p
          className={cn(
            "mt-2 text-base font-semibold tracking-tight leading-snug",
            card.id === "linkedin" || card.id === "github" || card.id === "email"
              ? "break-all text-pretty sm:break-words"
              : "text-balance"
          )}
          title={card.value}
        >
          {card.value}
        </p>
        {card.valueDetail && (
          <p className="mt-1.5 text-sm text-muted">{card.valueDetail}</p>
        )}
      </div>
    </PremiumCardShell>
  );
}

export function ContactCard({ card }: ContactCardProps) {
  const isInteractive = Boolean(card.href);

  if (isInteractive) {
    return (
      <HoverLift>
        <Link
          href={card.href!}
          target={card.external ? "_blank" : undefined}
          rel={card.external ? "noopener noreferrer" : undefined}
          className="group block h-full min-w-0 focus-ring rounded-2xl"
          aria-label={`${card.label}: ${card.value}`}
        >
          <ContactCardContent card={card} isInteractive />
        </Link>
      </HoverLift>
    );
  }

  return (
    <HoverLift>
      <article className="group h-full min-w-0" aria-label={`${card.label}: ${card.value}`}>
        <ContactCardContent card={card} isInteractive={false} />
      </article>
    </HoverLift>
  );
}
