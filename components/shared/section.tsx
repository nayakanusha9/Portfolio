import { cn } from "@/lib/utils";
import type { SectionProps } from "@/types";

export function Section({
  id,
  className,
  children,
  as: Component = "section",
  "aria-label": ariaLabel,
}: SectionProps) {
  return (
    <Component
      id={id}
      aria-label={ariaLabel}
      className={cn("relative section-padding", className)}
    >
      {children}
    </Component>
  );
}
