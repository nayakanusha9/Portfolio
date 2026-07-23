"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, X } from "lucide-react";

import type { CertificationItem } from "@/content/placeholders/certifications";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CertificationPreviewModalProps = {
  certification: CertificationItem | null;
  onClose: () => void;
};

function isImageFile(path: string) {
  return /\.(png|jpe?g|webp|gif)$/i.test(path);
}

function getDownloadFileName(path: string) {
  return decodeURIComponent(path.split("/").pop() ?? "certificate");
}

export function CertificationPreviewModal({
  certification,
  onClose,
}: CertificationPreviewModalProps) {
  useEffect(() => {
    if (!certification) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [certification, onClose]);

  const certificateFile = certification?.certificateFile;
  const hasDownload = Boolean(certificateFile);
  const hasVerification = Boolean(certification?.credentialUrl);
  const previewIsImage = certificateFile ? isImageFile(certificateFile) : false;

  return (
    <AnimatePresence>
      {certification && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-md sm:p-4 md:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl flex-col overflow-hidden",
              "border border-border-subtle bg-surface/95 shadow-premium-lg backdrop-blur-xl",
              "rounded-2xl sm:max-h-[calc(100dvh-3rem)] lg:max-w-5xl"
            )}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certification-modal-title"
          >
            <div className="relative shrink-0 border-b border-border-subtle px-5 pb-5 pt-5 sm:px-8 sm:pt-6">
              <button
                type="button"
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 z-20 flex size-10 items-center justify-center rounded-full border border-border-subtle bg-background text-foreground shadow-premium transition-colors hover:bg-surface-elevated"
                onClick={onClose}
              >
                <X className="size-5" strokeWidth={2} />
              </button>

              <p className="label-mono mb-3 pr-12 text-[0.65rem]">
                {certification.provider}
              </p>
              <h2
                id="certification-modal-title"
                className="pr-12 text-xl font-semibold tracking-tight sm:text-2xl"
              >
                {certification.title}
              </h2>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                <span>Issued · {certification.completedAt}</span>
                {certification.credentialId && (
                  <span>Credential ID · {certification.credentialId}</span>
                )}
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-6">
              <div className="overflow-hidden rounded-2xl border border-border-subtle bg-background/40">
                {certificateFile ? (
                  previewIsImage ? (
                    <div className="flex max-h-[min(62dvh,720px)] w-full items-center justify-center p-3 sm:p-4">
                      <Image
                        src={certificateFile}
                        alt={`${certification.title} certificate`}
                        width={1600}
                        height={1200}
                        sizes="(max-width: 768px) 100vw, 896px"
                        className="h-auto max-h-[min(62dvh,720px)] w-auto max-w-full object-contain"
                        priority
                      />
                    </div>
                  ) : (
                    <iframe
                      src={certificateFile}
                      title={`${certification.title} certificate preview`}
                      className="h-[min(62dvh,720px)] w-full bg-background/40"
                    />
                  )
                ) : (
                  <div className="flex min-h-[200px] items-center justify-center p-8 text-center text-sm text-muted">
                    Certificate preview is not available for this credential.
                  </div>
                )}
              </div>
            </div>

            {(hasDownload || hasVerification) && (
              <div className="flex shrink-0 flex-col gap-3 border-t border-border-subtle px-5 py-4 sm:flex-row sm:px-8 sm:py-5">
                {hasDownload && certificateFile && (
                  <Button variant="gradient" className="rounded-full sm:flex-1" asChild>
                    <a
                      href={certificateFile}
                      download={getDownloadFileName(certificateFile)}
                    >
                      <Download className="size-4" />
                      Download Certificate
                    </a>
                  </Button>
                )}
                {hasVerification && certification.credentialUrl && (
                  <Button variant="outline" className="rounded-full sm:flex-1" asChild>
                    <Link
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Original
                      <ExternalLink className="size-4" />
                    </Link>
                  </Button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
