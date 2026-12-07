/**
 * CyberProgress Component
 * Progress bars and loaders with cyberpunk styling
 */

import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../../lib/accessibility';

interface CyberProgressProps {
  value: number; // 0-100
  variant?: 'default' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  showValue?: boolean;
  animated?: boolean;
}

export function CyberProgress({
  value,
  variant = 'default',
  size = 'md',
  glow = true,
  showValue = false,
  animated = true,
}: CyberProgressProps) {
  const clampedValue = Math.min(Math.max(value, 0), 100);
  const prefersReducedMotion = usePrefersReducedMotion();

  const variantClasses: Record<string, string> = {
    default: 'bg-cyber-lime',
    success: 'bg-cyber-lime',
    warning: 'bg-cyber-blue',
    error: 'bg-cyber-magenta',
  };

  const glowClasses: Record<string, string> = {
    default: 'shadow-[var(--glow-lime)]',
    success: 'shadow-[var(--glow-lime)]',
    warning: 'shadow-[var(--glow-blue)]',
    error: 'shadow-[var(--glow-magenta)]',
  };

  const sizeClasses: Record<string, string> = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className="w-full">
      <div className={`w-full bg-cyber-gray rounded-cyber-pill overflow-hidden ${sizeClasses[size]}`}>
        <motion.div
          className={`h-full rounded-cyber-pill ${variantClasses[variant]} ${glow ? glowClasses[variant] : ''}`}
          initial={{ width: 0 }}
          animate={{ width: `${clampedValue}%` }}
          transition={
            prefersReducedMotion || !animated
              ? { duration: 0 }
              : { duration: 0.5, ease: 'easeOut' }
          }
        />
      </div>
      
      {showValue && (
        <div className="mt-1 text-cyber-sm font-cyber-mono text-cyber-lime text-right">
          {clampedValue}%
        </div>
      )}
    </div>
  );
}

/**
 * Circular Progress / Spinner
 */
interface CyberSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'success' | 'warning' | 'error';
  glow?: boolean;
}

export function CyberSpinner({
  size = 'md',
  variant = 'default',
  glow = true,
}: CyberSpinnerProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const sizeClasses: Record<string, string> = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3',
    xl: 'w-16 h-16 border-4',
  };

  const variantClasses: Record<string, string> = {
    default: 'border-cyber-lime border-t-transparent',
    success: 'border-cyber-lime border-t-transparent',
    warning: 'border-cyber-blue border-t-transparent',
    error: 'border-cyber-magenta border-t-transparent',
  };

  const glowClasses: Record<string, string> = {
    default: 'shadow-[var(--glow-lime)]',
    success: 'shadow-[var(--glow-lime)]',
    warning: 'shadow-[var(--glow-blue)]',
    error: 'shadow-[var(--glow-magenta)]',
  };

  return (
    <motion.div
      className={`
        rounded-full
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${glow ? glowClasses[variant] : ''}
      `}
      animate={prefersReducedMotion ? {} : { rotate: 360 }}
      transition={
        prefersReducedMotion
          ? {}
          : {
              duration: 1,
              repeat: Infinity,
              ease: 'linear',
            }
      }
    />
  );
}

/**
 * Loading skeleton
 */
interface CyberSkeletonProps {
  width?: string;
  height?: string;
  variant?: 'text' | 'rect' | 'circle';
  className?: string;
}

export function CyberSkeleton({
  width = '100%',
  height = '1rem',
  variant = 'rect',
  className = '',
}: CyberSkeletonProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const variantClasses: Record<string, string> = {
    text: 'rounded-cyber-sm h-4',
    rect: 'rounded-cyber-md',
    circle: 'rounded-full',
  };

  return (
    <motion.div
      className={`bg-cyber-gray ${variantClasses[variant]} ${className}`}
      style={{ width, height }}
      animate={
        prefersReducedMotion
          ? {}
          : {
              opacity: [0.5, 1, 0.5],
            }
      }
      transition={
        prefersReducedMotion
          ? {}
          : {
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
    />
  );
}

/**
 * Indeterminate progress bar
 */
interface CyberLoadingBarProps {
  variant?: 'default' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
}

export function CyberLoadingBar({
  variant = 'default',
  size = 'md',
}: CyberLoadingBarProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const variantClasses: Record<string, string> = {
    default: 'bg-cyber-lime shadow-[var(--glow-lime)]',
    success: 'bg-cyber-lime shadow-[var(--glow-lime)]',
    warning: 'bg-cyber-blue shadow-[var(--glow-blue)]',
    error: 'bg-cyber-magenta shadow-[var(--glow-magenta)]',
  };

  const sizeClasses: Record<string, string> = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className={`w-full bg-cyber-gray rounded-cyber-pill overflow-hidden ${sizeClasses[size]}`}>
      <motion.div
        className={`h-full w-1/3 rounded-cyber-pill ${variantClasses[variant]}`}
        animate={
          prefersReducedMotion
            ? {}
            : {
                x: ['-100%', '400%'],
              }
        }
        transition={
          prefersReducedMotion
            ? {}
            : {
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
      />
    </div>
  );
}
