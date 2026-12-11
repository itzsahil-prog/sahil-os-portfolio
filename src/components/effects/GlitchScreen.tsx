import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../../lib/accessibility';

interface GlitchScreenProps {
  /**
   * Whether the glitch screen overlay is active
   */
  active?: boolean;
  /**
   * Intensity of the glitch effect (0-1)
   * @default 0.5
   */
  intensity?: number;
  /**
   * Frequency of glitch occurrences in ms
   * @default 3000
   */
  frequency?: number;
  /**
   * Duration of each glitch effect in ms
   * @default 200
   */
  duration?: number;
  /**
   * Optional callback when glitch animation completes
   */
  onComplete?: () => void;
  /**
   * Optional CSS class name
   */
  className?: string;
}

/**
 * GlitchScreen - Full-screen glitch overlay effect component
 * 
 * Provides a full-screen overlay with glitch animations for transitions,
 * loading states, or dramatic visual effects. Respects prefers-reduced-motion.
 * 
 * @example
 * ```tsx
 * <GlitchScreen active={isLoading} intensity={0.8} />
 * ```
 */
export function GlitchScreen({
  active = false,
  intensity = 0.5,
  frequency = 3000,
  duration = 200,
  onComplete,
  className = '',
}: GlitchScreenProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Don't render anything if not active or if user prefers reduced motion
  if (!active || prefersReducedMotion) {
    return null;
  }

  // Scale intensity to animation parameters
  const maxSkew = intensity * 4; // 0-4 degrees
  const maxTranslate = intensity * 10; // 0-10 pixels
  const maxOpacity = 0.1 + (intensity * 0.4); // 0.1-0.5

  return (
    <motion.div
      className={`fixed inset-0 z-[9999] pointer-events-none overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onAnimationComplete={onComplete}
    >
      {/* Red channel glitch layer */}
      <motion.div
        className="absolute inset-0 bg-red-500 mix-blend-screen"
        animate={{
          x: [0, -maxTranslate, maxTranslate, -maxTranslate / 2, 0],
          skewX: [0, -maxSkew, maxSkew, -maxSkew / 2, 0],
          opacity: [0, maxOpacity, 0, maxOpacity / 2, 0],
        }}
        transition={{
          duration: duration / 1000,
          repeat: Infinity,
          repeatDelay: frequency / 1000,
          ease: 'easeInOut',
        }}
      />

      {/* Green channel glitch layer */}
      <motion.div
        className="absolute inset-0 bg-green-500 mix-blend-screen"
        animate={{
          x: [0, maxTranslate, -maxTranslate, maxTranslate / 2, 0],
          skewX: [0, maxSkew, -maxSkew, maxSkew / 2, 0],
          opacity: [0, maxOpacity, 0, maxOpacity / 2, 0],
        }}
        transition={{
          duration: duration / 1000,
          repeat: Infinity,
          repeatDelay: frequency / 1000,
          delay: 0.05,
          ease: 'easeInOut',
        }}
      />

      {/* Blue channel glitch layer */}
      <motion.div
        className="absolute inset-0 bg-blue-500 mix-blend-screen"
        animate={{
          y: [0, -maxTranslate, maxTranslate, -maxTranslate / 2, 0],
          skewY: [0, -maxSkew, maxSkew, -maxSkew / 2, 0],
          opacity: [0, maxOpacity, 0, maxOpacity / 2, 0],
        }}
        transition={{
          duration: duration / 1000,
          repeat: Infinity,
          repeatDelay: frequency / 1000,
          delay: 0.1,
          ease: 'easeInOut',
        }}
      />

      {/* Scanline glitch bars */}
      <motion.div
        className="absolute inset-0"
        animate={{
          clipPath: [
            'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
            'polygon(0 20%, 100% 20%, 100% 25%, 0% 25%)',
            'polygon(0 60%, 100% 60%, 100% 65%, 0% 65%)',
            'polygon(0 80%, 100% 80%, 100% 85%, 0% 85%)',
            'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
          ],
        }}
        transition={{
          duration: duration / 1000,
          repeat: Infinity,
          repeatDelay: frequency / 1000,
          ease: 'linear',
        }}
      >
        <div className="w-full h-full bg-white opacity-20" />
      </motion.div>
    </motion.div>
  );
}

/**
 * GlitchScreenTransition - Helper component for page transitions with glitch effect
 * 
 * @example
 * ```tsx
 * <GlitchScreenTransition show={isTransitioning} />
 * ```
 */
interface GlitchScreenTransitionProps {
  show: boolean;
  onComplete?: () => void;
}

export function GlitchScreenTransition({ show, onComplete }: GlitchScreenTransitionProps) {
  return (
    <GlitchScreen
      active={show}
      intensity={0.7}
      frequency={500}
      duration={150}
      onComplete={onComplete}
    />
  );
}
