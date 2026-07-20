"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { ProjectGalleryImage } from "@/lib/project-output";
import { cn } from "@/lib/utils";

type ProjectImageCarouselProps = {
  images: ProjectGalleryImage[];
  className?: string;
};

export function ProjectImageCarousel({
  images,
  className,
}: ProjectImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goTo = useCallback(
    (index: number) => {
      if (images.length === 0) return;
      setDirection(index > activeIndex ? 1 : -1);
      setActiveIndex((index + images.length) % images.length);
    },
    [activeIndex, images.length]
  );

  const goNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (images.length === 0) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, images.length]);

  if (images.length === 0) {
    return null;
  }

  const activeImage = images[activeIndex];

  return (
    <div className={cn("mx-auto w-full max-w-5xl", className)}>
      <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface/30 p-3 shadow-premium backdrop-blur-md sm:p-4">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-black/20">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeImage.src}
              custom={direction}
              initial={{ opacity: 0, x: direction >= 0 ? 48 : -48, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction >= 0 ? -48 : 48, scale: 0.985 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
                priority={activeIndex === 0}
              />
            </motion.div>
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={goPrev}
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/10 bg-black/45 p-2.5 text-white/90 backdrop-blur-md transition-all hover:bg-black/60 hover:shadow-[0_0_24px_-6px_rgba(99,102,241,0.55)] focus-ring"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={goNext}
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/10 bg-black/45 p-2.5 text-white/90 backdrop-blur-md transition-all hover:bg-black/60 hover:shadow-[0_0_24px_-6px_rgba(99,102,241,0.55)] focus-ring"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
        </div>

        <div className="mt-4 flex flex-col items-center gap-3 px-2 text-center sm:px-4">
          <p className="text-sm font-medium tracking-tight text-foreground/90">
            {activeImage.caption}
          </p>

          {images.length > 1 && (
            <div className="flex items-center gap-2">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  aria-label={`View ${image.caption}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    index === activeIndex
                      ? "w-6 bg-accent"
                      : "w-1.5 bg-white/25 hover:bg-white/45"
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
