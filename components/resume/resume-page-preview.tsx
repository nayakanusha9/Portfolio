import { cn } from "@/lib/utils";

import { resumePreviewPlaceholder } from "@/content/placeholders/resume-preview";

type ResumePagePreviewProps = {
  className?: string;
};

export function ResumePagePreview({ className }: ResumePagePreviewProps) {
  return (
    <div
      className={cn(
        "relative aspect-[8.5/11] w-full overflow-hidden rounded-xl",
        "border border-border-subtle bg-background/40 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]",
        className
      )}
    >
      <object
        data={resumePreviewPlaceholder.resumeSrc}
        type="application/pdf"
        className="pointer-events-none h-full w-full"
        aria-label={`${resumePreviewPlaceholder.name} resume preview`}
      >
        <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted">
          Resume preview unavailable.{" "}
          <a
            href={resumePreviewPlaceholder.resumeSrc}
            className="link-underline text-foreground"
          >
            Open resume PDF
          </a>
        </div>
      </object>
    </div>
  );
}
