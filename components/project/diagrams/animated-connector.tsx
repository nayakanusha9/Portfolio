import { cn } from "@/lib/utils";

type AnimatedConnectorProps = {
  animated?: boolean;
  className?: string;
  accent?: "azure" | "violet" | "teal";
};

const accentColors = {
  azure: { from: "#0078D4", to: "#50E6FF" },
  violet: { from: "#8B5CF6", to: "#6366F1" },
  teal: { from: "#2DD4BF", to: "#22D3EE" },
};

export function AnimatedConnector({
  animated = true,
  className,
  accent = "azure",
}: AnimatedConnectorProps) {
  const colors = accentColors[accent];

  return (
    <div className={cn("flex h-5 w-full items-center justify-center", className)}>
      <svg
        width="2"
        height="20"
        viewBox="0 0 2 20"
        fill="none"
        aria-hidden="true"
        className="overflow-visible"
      >
        <defs>
          <linearGradient id={`connector-${accent}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colors.from} stopOpacity="0.35" />
            <stop offset="100%" stopColor={colors.to} stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <line
          x1="1"
          y1="0"
          x2="1"
          y2="20"
          stroke={`url(#connector-${accent})`}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 5"
        >
          {animated && (
            <animate
              attributeName="stroke-dashoffset"
              values="0;-18"
              dur="1.2s"
              repeatCount="indefinite"
            />
          )}
        </line>
      </svg>
    </div>
  );
}
