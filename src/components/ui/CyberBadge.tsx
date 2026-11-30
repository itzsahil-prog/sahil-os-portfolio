/**
 * CyberBadge Component
 * Status badges and labels with cyberpunk styling
 */

import { motion, type HTMLMotionProps } from 'motion/react';
import { type ReactNode } from 'react';
import { cyberpunkSpring } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info';
type BadgeSize = 'sm' | 'md' | 'lg';

interface CyberBadgeProps extends Omit<HTMLMotionProps<'span'>, 'children'> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  glow?: boolean;
  pulse?: boolean;
  children: ReactNode;
}

export function CyberBadge({
  variant = 'default',
  size = 'md',
  glow = false,
  pulse = false,
  children,
  className = '',
  ...props
}: CyberBadgeProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const variantClasses: Record<BadgeVariant, string> = {
    default: 'bg-cyber-gray text-cyber-lime border-cyber-lime',
    success: 'bg-cyber-lime/10 text-cyber-lime border-cyber-lime',
    warning: 'bg-cyber-blue/10 text-cyber-blue border-cyber-blue',
    error: 'bg-cyber-magenta/10 text-cyber-magenta border-cyber-magenta',
    info: 'bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan',
  };

  const sizeClasses: Record<BadgeSize, string> = {
    sm: 'px-2 py-0.5 text-cyber-xs',
    md: 'px-3 py-1 text-cyber-sm',
    lg: 'px-4 py-1.5 text-cyber-base',
  };

  const glowStyles: Record<BadgeVariant, string> = {
    default: 'shadow-[var(--glow-lime)]',
    success: 'shadow-[var(--glow-lime)]',
    warning: 'shadow-[var(--glow-blue)]',
    error: 'shadow-[var(--glow-magenta)]',
    info: 'shadow-[var(--glow-blue)]',
  };

  const baseClass = `
    inline-flex items-center justify-center
    font-cyber-body font-semibold
    border
    rounded-cyber-pill
    transition-all duration-200
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${glow ? glowStyles[variant] : ''}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const pulseAnimation = pulse && !prefersReducedMotion ? {
    scale: [1, 1.05, 1],
    opacity: [1, 0.9, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  } : {} as any;

  return (
    <motion.span
      className={baseClass}
      animate={pulseAnimation}
      {...props}
    >
      {children}
    </motion.span>
  );
}

/**
 * Dot Badge - Small status indicator
 */
interface CyberDotBadgeProps extends Omit<HTMLMotionProps<'span'>, 'children'> {
  variant?: BadgeVariant;
  pulse?: boolean;
}

export function CyberDotBadge({
  variant = 'success',
  pulse = true,
  className = '',
  ...props
}: CyberDotBadgeProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const variantClasses: Record<BadgeVariant, string> = {
    default: 'bg-cyber-gray',
    success: 'bg-cyber-lime shadow-[var(--glow-lime)]',
    warning: 'bg-cyber-blue shadow-[var(--glow-blue)]',
    error: 'bg-cyber-magenta shadow-[var(--glow-magenta)]',
    info: 'bg-cyber-cyan shadow-[var(--glow-blue)]',
  };

  const pulseAnimation = pulse && !prefersReducedMotion ? {
    scale: [1, 1.2, 1],
    opacity: [1, 0.7, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  } : {} as any;

  return (
    <motion.span
      className={`inline-block w-2 h-2 rounded-full ${variantClasses[variant]} ${className}`}
      animate={pulseAnimation}
      {...props}
    />
  );
}

/**
 * Counter Badge - Notification count
 */
interface CyberCounterBadgeProps {
  count: number;
  max?: number;
  variant?: BadgeVariant;
  glow?: boolean;
}

export function CyberCounterBadge({
  count,
  max = 99,
  variant = 'error',
  glow = true,
}: CyberCounterBadgeProps) {
  const displayCount = count > max ? `${max}+` : count.toString();

  if (count === 0) return null;

  return (
    <CyberBadge variant={variant} size="sm" glow={glow} pulse={true}>
      {displayCount}
    </CyberBadge>
  );
}
