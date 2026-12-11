import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../../lib/accessibility';

interface ScanlinesProps {
  opacity?: number;
  speed?: number;
  className?: string;
}

/**
 * CRT-style scanline overlay effect for cyberpunk aesthetics
 * Creates horizontal lines that slowly scroll down the screen
 * Respects prefers-reduced-motion for accessibility
 */
export function Scanlines({ 
  opacity = 0.03, 
  speed = 8,
  className = '' 
}: ScanlinesProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div 
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      style={{ zIndex: 9999 }}
    >
      {/* Static horizontal scanlines */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(57, 255, 20, 0.03) 2px, rgba(57, 255, 20, 0.03) 4px)',
          opacity: opacity,
        }}
      />
      
      {/* Animated scanline sweep effect */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute left-0 w-full h-[2px] opacity-30"
          style={{
            background: 'linear-gradient(to bottom, transparent, rgba(57, 255, 20, 0.8), transparent)',
            filter: 'blur(1px)',
          }}
          animate={{
            top: ['-2px', '100vh'],
          }}
          transition={{
            duration: speed,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}
    </div>
  );
}
