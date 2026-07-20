import type { LucideIcon } from "lucide-react";

import { TechLogo } from "@/components/tech/tech-logo";
import { cn } from "@/lib/utils";

type PipelineNodeProps = {
  label: string;
  subtitle?: string;
  iconKey?: string;
  Icon?: LucideIcon;
  compact?: boolean;
  accent?: "azure" | "violet" | "teal";
};

export function PipelineNode({
  label,
  subtitle,
  iconKey,
  Icon,
  compact = false,
  accent = "azure",
}: PipelineNodeProps) {
  const accentBorder = {
    azure: "border-[#0078D4]/25 bg-[#0078D4]/[0.06]",
    violet: "border-violet-400/25 bg-violet-500/[0.06]",
    teal: "border-teal-400/25 bg-teal-500/[0.06]",
  }[accent];

  return (
    <div
      className={cn(
        "flex w-full items-center gap-2 rounded-xl border backdrop-blur-sm",
        accentBorder,
        compact ? "px-2 py-1.5" : "px-3 py-2.5"
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06]",
          compact ? "size-6" : "size-8"
        )}
      >
        {iconKey ? (
          <TechLogo iconKey={iconKey} size={compact ? 12 : 16} />
        ) : Icon ? (
          <Icon className={cn("text-white/75", compact ? "size-3" : "size-4")} />
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "truncate font-medium text-white/90",
            compact ? "text-[7px]" : "text-[10px] sm:text-[11px]"
          )}
        >
          {label}
        </p>
        {subtitle && !compact && (
          <p className="truncate text-[8px] text-white/45">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
