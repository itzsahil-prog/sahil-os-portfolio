/**
 * CyberCard Component
 * Glassmorphism panel with cyberpunk styling and variants
 */

import { motion, type HTMLMotionProps } from 'motion/react';
import { type ReactNode } from 'react';
import { cyberpunkSpring } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';

interface CyberCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  variant?: 'default' | 'neon' | 'blue' | 'magenta' | 'danger';
  glow?: boolean;
  animated?: boolean;
  children: ReactNode;
}

export function CyberCard({ 
  variant = 'default', 
  glow = false,
  animated = true,
  children,
  className = '',
  ...props 
}: CyberCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const variants: Record<string, string> = {
    default: 'cyber-glass',
    neon: 'cyber-glass border-cyber-lime cyber-border-glow',
    blue: 'cyber-glass-blue border-cyber-blue cyber-border-glow-blue',
    magenta: 'cyber-glass-magenta border-cyber-magenta cyber-border-glow-magenta',
    danger: 'cyber-glass-magenta border-cyber-magenta/50',
  };

  const glowStyles: Record<string, string> = {
    default: '[box-shadow:var(--glow-lime)]',
    neon: '[box-shadow:var(--glow-lime-strong)]',
    blue: '[box-shadow:var(--glow-blue-strong)]',
    magenta: '[box-shadow:var(--glow-magenta-strong)]',
    danger: '[box-shadow:var(--glow-magenta)]',
  };

  const baseClass = `${variants[variant]} ${glow ? glowStyles[variant] : ''} ${className}`;

  const animationProps = animated && !prefersReducedMotion ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: cyberpunkSpring,
  } : {};

  return (
    <motion.div
      className={baseClass}
      {...animationProps}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * CyberCard with hover effect
 */
interface CyberCardHoverProps extends CyberCardProps {
  hoverScale?: number;
  hoverGlow?: boolean;
}

export function CyberCardHover({
  hoverScale = 1.02,
  hoverGlow = true,
  children,
  ...props
}: CyberCardHoverProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const hoverAnimation = !prefersReducedMotion ? {
    scale: hoverScale,
    boxShadow: hoverGlow ? 'var(--glow-lime-strong)' : undefined,
  } : {};

  return (
    <CyberCard
      whileHover={hoverAnimation}
      transition={cyberpunkSpring}
      {...props}
    >
      {children}
    </CyberCard>
  );
}

/**
 * CyberCard with 3D tilt effect
 */
interface CyberCard3DProps extends CyberCardProps {
  tiltIntensity?: number;
}

export function CyberCard3D({
  tiltIntensity = 10,
  children,
  className = '',
  ...props
}: CyberCard3DProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <CyberCard
      className={`perspective-1000 preserve-3d ${className}`}
      onMouseMove={(e) => {
        if (prefersReducedMotion) return;
        
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        card.style.transform = `
          perspective(1000px)
          rotateX(${y * tiltIntensity}deg)
          rotateY(${x * tiltIntensity}deg)
        `;
      }}
      onMouseLeave={(e) => {
        if (prefersReducedMotion) return;
        e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      }}
      {...props}
    >
      {children}
    </CyberCard>
  );
}
