"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Download, FileText } from "lucide-react";
import { motion } from "framer-motion";

import { resumePreviewPlaceholder } from "@/content/placeholders/resume-preview";
import { ResumePagePreview } from "@/components/resume/resume-page-preview";
import { ResumePreviewModal } from "@/components/resume/resume-preview-modal";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { cn } from "@/lib/utils";

export function ResumeWalletCard() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { quickFacts } = resumePreviewPlaceholder;

  return (
    <>
      <div className="relative mx-auto max-w-6xl">
        <div
          aria-hidden="true"
          className="absolute inset-x-6 top-6 bottom-0 rounded-[1.75rem] bg-foreground/[0.02] shadow-premium-lg"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-3 top-3 bottom-0 rounded-[1.85rem] bg-foreground/[0.03] shadow-premium"
        />

        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "relative overflow-hidden rounded-[1.75rem] glass",
            "border border-border-subtle shadow-premium-lg",
            "transition-shadow duration-500 hover:shadow-[0_32px_80px_-24px_rgba(99,102,241,0.22)]"
          )}
        >
          <div className="relative overflow-hidden border-b border-border-subtle px-6 py-5 sm:px-8">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-accent-violet/20 via-accent-blue/15 to-accent-cyan/20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(139,92,246,0.12),transparent_55%)]"
            />

            <div className="relative flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-background/60 backdrop-blur-sm">
                  <FileText className="size-[18px] text-foreground/80" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-tight">
                    {resumePreviewPlaceholder.fileName}
                  </p>
                  <p className="text-xs text-muted">
                    {resumePreviewPlaceholder.updatedAt}
                  </p>
                </div>
              </div>
              <span className="label-mono hidden text-[0.65rem] sm:inline">
                PDF · 1 page
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <div className="relative border-b border-border-subtle bg-surface/40 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(99,102,241,0.06),transparent_60%)]"
              />

              <motion.div
                whileHover={{ rotate: -1.5, scale: 1.01 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-[320px] sm:max-w-[360px] lg:max-w-none"
                style={{ perspective: "1200px" }}
              >
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-2xl bg-black/[0.04] blur-xl dark:bg-black/30"
                  />
                  <ResumePagePreview className="relative" />
                </div>
              </motion.div>
            </div>

            <div className="flex flex-col p-6 sm:p-8 lg:p-10">
              <div>
                <p className="label-mono mb-3 text-[0.65rem]">Resume</p>
                <h3 className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
                  {resumePreviewPlaceholder.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {resumePreviewPlaceholder.role}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  {resumePreviewPlaceholder.summary}
                </p>
              </div>

              <div className="mt-8">
                <p className="label-mono mb-4 text-[0.65rem]">Quick facts</p>
                <dl className="grid gap-3 sm:grid-cols-2">
                  {quickFacts.map((fact) => (
                    <div
                      key={fact.id}
                      className={cn(
                        "rounded-2xl border border-border-subtle bg-background/40 px-4 py-3.5",
                        "backdrop-blur-sm transition-colors duration-300 hover:bg-background/60"
                      )}
                    >
                      <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-snug text-foreground/90">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row sm:items-center">
                <MagneticButton
                  variant="gradient"
                  size="lg"
                  strength={0.2}
                  onClick={() => setIsResumeOpen(true)}
                  className="group"
                >
                  View Resume
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </MagneticButton>
                <MagneticButton variant="outline" size="lg" asChild strength={0.18}>
                  <Link
                    href={resumePreviewPlaceholder.downloadHref}
                    download
                    className="group"
                    aria-label="Download resume"
                  >
                    <Download className="size-4" />
                    Download Resume
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <ResumePreviewModal
        open={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </>
  );
}
