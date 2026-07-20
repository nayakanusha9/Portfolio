import { cn } from "@/lib/utils";
import type { ContainerProps } from "@/types";

const sizeClasses = {
  default: "container-max",
  narrow: "max-w-3xl mx-auto px-4 sm:px-6",
  wide: "max-w-[90rem] mx-auto px-4 sm:px-8",
};

export function Container({
  className,
  children,
  size = "default",
}: ContainerProps) {
  return (
    <div className={cn(sizeClasses[size], className)}>{children}</div>
  );
}
