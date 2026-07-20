import {
  Activity,
  CalendarDays,
  ClipboardList,
  Stethoscope,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";

type ArthomaxHeroBannerProps = {
  compact?: boolean;
  className?: string;
};

const modules = [
  { label: "EMR", icon: ClipboardList },
  { label: "Appointments", icon: CalendarDays },
  { label: "Patients", icon: Users },
  { label: "Analytics", icon: Activity },
] as const;

export function ArthomaxHeroBanner({
  compact = false,
  className,
}: ArthomaxHeroBannerProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 bg-gradient-to-br from-[#0c2e33] via-[#0f3d45] to-[#071a1f]",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(45,212,191,0.22),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_75%,rgba(34,211,238,0.12),transparent_45%)]" />

      <div
        className={cn(
          "relative flex h-full flex-col justify-between",
          compact ? "p-3" : "p-4 sm:p-5"
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex size-7 items-center justify-center rounded-xl border border-teal-300/20 bg-teal-400/10 backdrop-blur-md">
                <Stethoscope
                  className={cn("text-teal-200", compact ? "size-3.5" : "size-4")}
                />
              </div>
              <div>
                <p
                  className={cn(
                    "font-semibold tracking-tight text-white/90",
                    compact ? "text-[10px]" : "text-xs"
                  )}
                >
                  ArthoMax EMR
                </p>
                <p className={cn("text-teal-200/60", compact ? "text-[7px]" : "text-[9px]")}>
                  Healthcare Platform
                </p>
              </div>
            </div>
          </div>
          <span
            className={cn(
              "rounded-full border border-teal-300/20 bg-teal-400/10 px-2 py-0.5 font-medium text-teal-100/80 backdrop-blur-md",
              compact ? "text-[7px]" : "text-[9px]"
            )}
          >
            Live
          </span>
        </div>

        <div
          className={cn(
            "grid gap-2",
            compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"
          )}
        >
          {modules.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className={cn(
                "rounded-xl border border-white/10 bg-white/[0.05] backdrop-blur-md",
                compact ? "p-2" : "p-3"
              )}
            >
              <div
                className={cn(
                  "mb-1.5 flex items-center justify-center rounded-lg bg-teal-400/10",
                  compact ? "size-6" : "size-8"
                )}
              >
                <Icon
                  className={cn("text-teal-200/90", compact ? "size-3" : "size-3.5")}
                />
              </div>
              <p
                className={cn(
                  "font-medium text-white/80",
                  compact ? "text-[7px]" : "text-[9px]"
                )}
              >
                {label}
              </p>
            </div>
          ))}
        </div>

        <div
          className={cn(
            "rounded-xl border border-cyan-300/15 bg-gradient-to-r from-cyan-400/10 to-teal-400/5 backdrop-blur-md",
            compact ? "p-2" : "p-3"
          )}
        >
          <p
            className={cn(
              "font-medium text-cyan-100/80",
              compact ? "text-[7px]" : "text-[9px]"
            )}
          >
            Medical dashboard · Records · Patient management · Healthcare analytics
          </p>
          {!compact && (
            <div className="mt-2 flex h-8 items-end gap-1">
              {[35, 55, 42, 68, 48, 72, 58].map((height, index) => (
                <div
                  key={index}
                  className="flex-1 rounded-sm bg-gradient-to-t from-teal-500/35 to-cyan-300/75"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
