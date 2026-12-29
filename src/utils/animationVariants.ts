import type { Variants } from 'motion/react';

export const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

export const sectionHeaderVariants: Variants = {
  offscreen: {
    opacity: 0,
    y: 16,
  },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: SMOOTH_EASE,
    },
  },
};

export const featuredCardVariants: Variants = {
  offscreen: {
    opacity: 0,
    y: 22,
  },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: SMOOTH_EASE,
    },
  },
};

export const staggeredCardVariants: Variants = {
  offscreen: {
    opacity: 0,
    y: 18,
  },
  onscreen: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: Math.min(i * 0.06, 0.24),
      ease: SMOOTH_EASE,
    },
  }),
};
