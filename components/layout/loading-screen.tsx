"use client";

import { useReducedMotion } from "framer-motion";

export function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      {prefersReducedMotion ? (
        <div className="size-1.5 rounded-full bg-foreground/25" aria-hidden="true" />
      ) : (
        <div
          className="h-px w-16 overflow-hidden rounded-full bg-border-subtle"
          aria-hidden="true"
        >
          <div className="h-full w-full origin-left animate-loading-bar bg-foreground/35" />
        </div>
      )}
      <span className="sr-only">Loading page content</span>
    </div>
  );
}
