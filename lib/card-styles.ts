/** Shared motion + surface tokens for interactive cards. */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const CARD_LIFT = {
  y: -4,
  transition: { duration: 0.32, ease: MOTION_EASE },
} as const;

export const CARD_LIFT_STRONG = {
  y: -5,
  scale: 1.015,
  transition: { duration: 0.32, ease: MOTION_EASE },
} as const;

export const cardShell = {
  glow: [
    "pointer-events-none absolute -inset-2 rounded-3xl opacity-0 blur-2xl",
    "bg-gradient-to-br from-accent-violet/18 via-accent-blue/10 to-accent-cyan/14",
    "transition-opacity duration-500",
    "group-hover:opacity-100 group-focus-within:opacity-100 group-focus-visible:opacity-100",
  ].join(" "),
  border: [
    "absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500",
    "bg-gradient-to-br from-accent-violet/40 via-accent-blue/28 to-accent-cyan/36",
    "group-hover:opacity-100 group-focus-within:opacity-100 group-focus-visible:opacity-100",
  ].join(" "),
  inner: [
    "relative glass shadow-premium transition-shadow duration-500",
    "group-hover:shadow-[0_20px_50px_-18px_rgba(99,102,241,0.18)]",
    "group-focus-within:shadow-[0_20px_50px_-18px_rgba(99,102,241,0.18)]",
    "group-focus-visible:shadow-[0_20px_50px_-18px_rgba(99,102,241,0.18)]",
  ].join(" "),
  iconWrap: [
    "flex items-center justify-center rounded-xl border border-border-subtle bg-background/50",
    "transition-transform duration-500 group-hover:scale-[1.03] group-focus-within:scale-[1.03]",
  ].join(" "),
} as const;
