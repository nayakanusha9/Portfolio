import type { Variants } from "framer-motion";

import { easing } from "./variants";

export const heroEntrance: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

export const heroEntranceItem: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: easing.smooth },
  },
};

export const heroScrollPulse: Variants = {
  initial: { opacity: 0.35, y: 0 },
  animate: {
    opacity: [0.35, 0.85, 0.35],
    y: [0, 5, 0],
    transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
  },
};

/** Legacy exports */
export const heroWordReveal: Variants = heroEntranceItem;
export const heroArrowReveal: Variants = heroEntranceItem;
export const heroIdentityEntrance: Variants = heroEntrance;
export const heroIdentityItem: Variants = heroEntranceItem;
export const heroVisualEntrance: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: easing.smooth, delay: 0.25 },
  },
};
export const heroFloat = (distance = 8, seconds = 8): Variants => ({
  initial: { y: 0 },
  animate: {
    y: [0, -distance, 0],
    transition: { duration: seconds, repeat: Infinity, ease: "easeInOut" },
  },
});
export const heroDrift = (x = 6, y = 5, seconds = 10): Variants => ({
  initial: { x: 0, y: 0 },
  animate: {
    x: [0, x, 0],
    y: [0, -y, 0],
    transition: { duration: seconds, repeat: Infinity, ease: "easeInOut" },
  },
});
export const heroOrbit = (seconds = 28, offset = 0): Variants => ({
  initial: { rotate: offset },
  animate: {
    rotate: offset + 360,
    transition: { duration: seconds, repeat: Infinity, ease: "linear" },
  },
});
