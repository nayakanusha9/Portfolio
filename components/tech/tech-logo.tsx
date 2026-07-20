import { getTechIcon } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";

type TechLogoProps = {
  iconKey: string;
  className?: string;
  size?: number;
};

export function TechLogo({ iconKey, className, size = 28 }: TechLogoProps) {
  const icon = getTechIcon(iconKey);

  if (!icon) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-lg bg-foreground/10 text-xs font-bold text-muted",
          className
        )}
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        ?
      </div>
    );
  }

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      aria-label={icon.title}
    >
      <path fill={`#${icon.hex}`} d={icon.path} />
    </svg>
  );
}
