"use client";

import { useEffect, useState, type RefObject } from "react";
import { useSpring, useTransform } from "framer-motion";

type HeroMouse = {
  springX: ReturnType<typeof useSpring>;
  springY: ReturnType<typeof useSpring>;
  rotateX: ReturnType<typeof useTransform<number, number>>;
  rotateY: ReturnType<typeof useTransform<number, number>>;
  glowX: ReturnType<typeof useTransform<number, number>>;
  glowY: ReturnType<typeof useTransform<number, number>>;
  isInside: boolean;
};

export function useHeroMouse(ref: RefObject<HTMLElement | null>): HeroMouse {
  const [state, setState] = useState({ x: 0, y: 0, isInside: false, w: 1, h: 1 });

  useEffect(() => {
    let frame = 0;

    const onMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const isInside =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;

        setState({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
          isInside,
          w: rect.width,
          h: rect.height,
        });
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
    };
  }, [ref]);

  const nx = state.isInside ? (state.x / state.w - 0.5) * 2 : 0;
  const ny = state.isInside ? (state.y / state.h - 0.5) * 2 : 0;

  const springX = useSpring(nx, { stiffness: 80, damping: 20 });
  const springY = useSpring(ny, { stiffness: 80, damping: 20 });

  useEffect(() => {
    springX.set(nx);
    springY.set(ny);
  }, [nx, ny, springX, springY]);

  const rotateY = useTransform(springX, [-1, 1], [-6, 6]);
  const rotateX = useTransform(springY, [-1, 1], [6, -6]);
  const glowX = useTransform(springX, [-1, 1], [-12, 12]);
  const glowY = useTransform(springY, [-1, 1], [-12, 12]);

  return {
    springX,
    springY,
    rotateX,
    rotateY,
    glowX,
    glowY,
    isInside: state.isInside,
  };
}
