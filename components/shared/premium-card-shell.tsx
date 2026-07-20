import { cardShell } from "@/lib/card-styles";
import { cn } from "@/lib/utils";

type PremiumCardShellProps = {
  children: React.ReactNode;
  innerClassName?: string;
  rounded?: "2xl" | "wallet";
};

export function PremiumCardShell({
  children,
  innerClassName,
  rounded = "2xl",
}: PremiumCardShellProps) {
  const outerRadius = rounded === "wallet" ? "rounded-[1.75rem]" : "rounded-2xl";
  const innerRadius =
    rounded === "wallet" ? "rounded-[1.72rem]" : "rounded-[0.95rem]";

  return (
    <>
      <div aria-hidden="true" className={cardShell.glow} />

      <div className={cn("relative h-full p-px", outerRadius)}>
        <div aria-hidden="true" className={cn(cardShell.border, outerRadius)} />
        <div className={cn(cardShell.inner, innerRadius, innerClassName)}>
          {children}
        </div>
      </div>
    </>
  );
}
