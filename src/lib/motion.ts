/**
 * Motion System Tokens & Variants — Frontend Pro (Arah 2: Ergonomis Modern & Adaptif)
 * 
 * Karakter: Transisi fluida natural 250-300ms, cubic-bezier(0.16, 1, 0.3, 1),
 * dan penghormatan penuh terhadap preferensi 'prefers-reduced-motion'.
 */

import { Transition, Variants } from "motion/react";

// Standard fluid transition timing
export const fluidTransition: Transition = {
  duration: 0.25,
  ease: [0.16, 1, 0.3, 1],
};

// Gentle spring physics for interactive selections and switches
export const gentleSpring: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 28,
};

// Card / Section reveal animation
export const fadeInUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: fluidTransition,
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

// Staggered list container
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
};

// Accordion Collapsible reveal
export const accordionVariants: Variants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
      opacity: { duration: 0.15, ease: "easeOut" },
    },
  },
  expanded: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
      opacity: { duration: 0.2, delay: 0.05, ease: "easeIn" },
    },
  },
};

// Option Card Tap Micro-Interaction
export const optionCardVariants: Variants = {
  idle: { scale: 1 },
  hover: { scale: 1.006, transition: { duration: 0.15 } },
  tap: { scale: 0.992, transition: { duration: 0.1 } },
};
