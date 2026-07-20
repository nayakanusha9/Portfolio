import { cn } from "@/lib/utils";
import type { GlassCardProps } from "@/types";

export function GlassCard({
  className,
  children,
  hover = false,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass rounded-xl p-6 shadow-premium",
        hover && "hover-lift cursor-default",
        className
      )}
    >
      {children}
    </div>
  );
}
