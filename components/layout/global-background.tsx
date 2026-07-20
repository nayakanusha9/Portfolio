"use client";

import { useEffect } from "react";

export function GlobalBackground() {
  useEffect(() => {
    const root = document.documentElement;

    const updateScrollProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="site-background pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="site-aurora-base absolute inset-0" />
      <div className="site-aurora-scroll absolute inset-0" />

      <div className="site-aurora-blob site-aurora-blob-1" />
      <div className="site-aurora-blob site-aurora-blob-2" />
      <div className="site-aurora-blob site-aurora-blob-3" />
      <div className="site-aurora-blob site-aurora-blob-4" />

      <div className="site-aurora-shimmer absolute inset-0" />
      <div className="site-noise absolute inset-0" />
      <div className="site-aurora-vignette absolute inset-0" />
    </div>
  );
}
