import type { Variants } from 'motion/react';

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const sectionHeaderVariants: Variants = {
  offscreen: {
    opacity: 0,
    transform: 'translateY(14px)',
  },
  onscreen: {
    opacity: 1,
    transform: 'translateY(0px)',
    transition: {
      duration: 0.4,
      ease: EASE_OUT,
    },
  },
};

export const featuredCardVariants: Variants = {
  offscreen: {
    opacity: 0,
    transform: 'translateY(18px)',
  },
  onscreen: {
    opacity: 1,
    transform: 'translateY(0px)',
    transition: {
      duration: 0.45,
      ease: EASE_OUT,
    },
  },
};

export const staggeredCardVariants: Variants = {
  offscreen: {
    opacity: 0,
    transform: 'translateY(16px)',
  },
  onscreen: (i: number = 0) => ({
    opacity: 1,
    transform: 'translateY(0px)',
    transition: {
      duration: 0.38,
      // Non-uniform shrinking gap (feels organic, never mechanical)
      delay: i === 0 ? 0 : i === 1 ? 0.06 : i === 2 ? 0.11 : 0.15,
      ease: EASE_OUT,
    },
  }),
};
