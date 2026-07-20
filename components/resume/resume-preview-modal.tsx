"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import { resumePreviewPlaceholder } from "@/content/placeholders/resume-preview";
import { cn } from "@/lib/utils";

type ResumePreviewModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ResumePreviewModal({ open, onClose }: ResumePreviewModalProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-md sm:items-center sm:p-4 md:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative flex max-h-[100dvh] w-full flex-col overflow-hidden",
              "border border-border-subtle bg-surface/95 shadow-premium-lg backdrop-blur-xl",
              "rounded-t-2xl sm:max-h-[92vh] sm:max-w-5xl sm:rounded-2xl lg:max-w-6xl"
            )}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            <button
              type="button"
              aria-label="Close resume preview"
              className="absolute right-4 top-4 z-20 flex size-10 items-center justify-center rounded-full border border-border-subtle bg-background text-lg font-medium text-foreground shadow-premium transition-colors hover:bg-surface-elevated"
              onClick={onClose}
            >
              <X className="size-5" strokeWidth={2} />
            </button>

            <div className="border-b border-border-subtle px-5 pb-4 pt-6 sm:px-8 sm:pt-7">
              <p className="label-mono mb-2 pr-12 text-[0.65rem]">Resume</p>
              <h2
                id="resume-modal-title"
                className="pr-12 text-xl font-semibold tracking-tight sm:text-2xl"
              >
                {resumePreviewPlaceholder.name}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {resumePreviewPlaceholder.fileName}
              </p>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6">
              <div className="overflow-hidden rounded-2xl border border-border-subtle bg-background/40">
                <object
                  data={resumePreviewPlaceholder.resumeSrc}
                  type="application/pdf"
                  className="min-h-[70vh] w-full sm:min-h-[78vh]"
                  aria-label={`${resumePreviewPlaceholder.name} resume`}
                >
                  <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-8 text-center text-sm text-muted">
                    <p>Unable to display this resume preview.</p>
                    <a
                      href={resumePreviewPlaceholder.resumeSrc}
                      className="link-underline text-foreground"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open resume PDF
                    </a>
                  </div>
                </object>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
