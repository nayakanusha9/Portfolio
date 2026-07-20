"use client";

import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeader({
  label,
  title,
  description,
  className,
  align = "left",
  id,
}: SectionHeaderProps) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", className)}>
      <p className="label-mono mb-4">{label}</p>
      <h2 id={id} className="heading-lg max-w-3xl text-balance">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "body-lg mt-5 max-w-2xl text-balance",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
