import { cn } from "@/lib/utils";
import type { GradientTextProps } from "@/types";

export function GradientText({
  children,
  className,
  as: Component = "span",
}: GradientTextProps) {
  return (
    <Component className={cn("text-gradient", className)}>{children}</Component>
  );
}
