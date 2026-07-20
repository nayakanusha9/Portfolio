import type { Variants } from "framer-motion";

import { duration, easing } from "./variants";

export const revealBlurUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: easing.smooth },
  },
};

export const sectionStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const sectionStaggerItem: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: easing.smooth },
  },
};

export const cardHover = {
  y: -4,
  transition: { duration: 0.3, ease: easing.smooth },
};
