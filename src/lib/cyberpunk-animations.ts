/**
 * SAHIL OS Cyberpunk Animation Presets
 * Spring-based animations for smooth, natural motion
 */

import type { Transition, Variants } from 'motion/react';

// ===== SPRING PRESETS =====
export const cyberpunkSpring: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 30,
};

export const cyberpunkSpringBouncy: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  mass: 0.8,
};

export const cyberpunkSpringGentle: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 35,
  mass: 1,
};

// ===== TIMING PRESETS =====
export const cyberpunkTransitions = {
  fast: { duration: 0.2, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
  normal: { duration: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
  slow: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
  bounce: { duration: 0.6, ease: [0.68, -0.55, 0.265, 1.55] as [number, number, number, number] },
};

// ===== FADE ANIMATIONS =====
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: cyberpunkTransitions.normal,
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: cyberpunkSpring,
  },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: cyberpunkSpring,
  },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: cyberpunkSpring,
  },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: cyberpunkSpring,
  },
};

// ===== SCALE ANIMATIONS =====
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: cyberpunkSpring,
  },
};

export const scaleInBounce: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: cyberpunkSpringBouncy,
  },
};

// ===== GLITCH ANIMATION =====
export const glitchAnimation: Variants = {
  hidden: { opacity: 0, x: -20, skewX: -5 },
  visible: {
    opacity: 1,
    x: 0,
    skewX: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

export const glitchHover: Variants = {
  initial: { x: 0, skewX: 0 },
  hover: {
    x: [0, -2, 2, -2, 0],
    skewX: [0, -1, 1, -1, 0],
    transition: {
      duration: 0.2,
      ease: "easeInOut",
    },
  },
};

// ===== NEON PULSE ANIMATION =====
export const neonPulse: Variants = {
  initial: { 
    scale: 1, 
    opacity: 1,
  },
  animate: {
    scale: [1, 1.02, 1],
    opacity: [1, 0.9, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const neonGlow: Variants = {
  initial: {
    filter: "drop-shadow(0 0 10px rgba(0, 255, 65, 0.5))",
  },
  animate: {
    filter: [
      "drop-shadow(0 0 10px rgba(0, 255, 65, 0.5))",
      "drop-shadow(0 0 20px rgba(0, 255, 65, 0.8))",
      "drop-shadow(0 0 10px rgba(0, 255, 65, 0.5))",
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// ===== SLIDE ANIMATIONS =====
export const slideInFromLeft: Variants = {
  hidden: { x: "-100%", opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: cyberpunkSpring,
  },
  exit: {
    x: "-100%",
    opacity: 0,
    transition: cyberpunkTransitions.normal,
  },
};

export const slideInFromRight: Variants = {
  hidden: { x: "100%", opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: cyberpunkSpring,
  },
  exit: {
    x: "100%",
    opacity: 0,
    transition: cyberpunkTransitions.normal,
  },
};

export const slideInFromBottom: Variants = {
  hidden: { y: "100%", opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: cyberpunkSpring,
  },
  exit: {
    y: "100%",
    opacity: 0,
    transition: cyberpunkTransitions.normal,
  },
};

// ===== STAGGER CHILDREN =====
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: cyberpunkSpring,
  },
};

// ===== 3D TILT ANIMATION =====
export const tilt3D: Variants = {
  initial: { 
    rotateX: 0, 
    rotateY: 0,
    transformPerspective: 1000,
  },
  hover: (custom: { x: number; y: number }) => ({
    rotateX: custom.y * -10,
    rotateY: custom.x * 10,
    transition: cyberpunkTransitions.fast,
  }),
};

// ===== FLOAT ANIMATION =====
export const floatAnimation: Variants = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// ===== ROTATION ANIMATION =====
export const rotateAnimation: Variants = {
  initial: { rotate: 0 },
  animate: {
    rotate: 360,
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear",
    },
  },
};

// ===== UTILITY: Get animation based on reduced motion preference =====
export function getAnimation(
  animation: Variants,
  prefersReducedMotion: boolean
): Variants {
  if (prefersReducedMotion) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0 } },
    };
  }
  return animation;
}

// ===== UTILITY: Spring config based on reduced motion =====
export function getSpring(
  prefersReducedMotion: boolean
): Transition {
  if (prefersReducedMotion) {
    return { duration: 0 };
  }
  return cyberpunkSpring;
}
