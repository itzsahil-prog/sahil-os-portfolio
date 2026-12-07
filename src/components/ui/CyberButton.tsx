/**
 * CyberButton Component
 * Styled buttons for SAHIL OS with neon effects
 */

import { motion, type HTMLMotionProps } from 'motion/react';
import { type ReactNode } from 'react';
import { cyberpunkSpring } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface CyberButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  glow?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

export function CyberButton({
  variant = 'primary',
  size = 'md',
  glow = false,
  fullWidth = false,
  children,
  className = '',
  disabled = false,
  ...props
}: CyberButtonProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const variantClasses: Record<ButtonVariant, string> = {
    primary: `
      bg-cyber-lime text-cyber-black border-cyber-lime
      hover:bg-cyber-lime/90
      active:bg-cyber-lime/80
      ${glow ? 'shadow-[var(--glow-lime)]' : ''}
    `,
    secondary: `
      bg-transparent text-cyber-blue border-cyber-blue
      hover:bg-cyber-blue/10
      active:bg-cyber-blue/20
      ${glow ? 'shadow-[var(--glow-blue)]' : ''}
    `,
    ghost: `
      bg-transparent text-cyber-lime border-transparent
      hover:bg-cyber-lime/10 hover:border-cyber-lime/50
      active:bg-cyber-lime/20
    `,
    danger: `
      bg-transparent text-cyber-magenta border-cyber-magenta
      hover:bg-cyber-magenta/10
      active:bg-cyber-magenta/20
      ${glow ? 'shadow-[var(--glow-magenta)]' : ''}
    `,
  };

  const sizeClasses: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-cyber-sm',
    md: 'px-4 py-2 text-cyber-base',
    lg: 'px-6 py-3 text-cyber-lg',
  };

  const baseClass = `
    relative
    font-cyber-body font-semibold
    border-2
    rounded-cyber-md
    transition-all duration-200
    disabled:opacity-50 disabled:cursor-not-allowed
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const hoverAnimation = !prefersReducedMotion && !disabled ? {
    scale: 1.05,
    transition: cyberpunkSpring,
  } : {};

  const tapAnimation = !prefersReducedMotion && !disabled ? {
    scale: 0.95,
  } : {};

  return (
    <motion.button
      className={baseClass}
      whileHover={hoverAnimation}
      whileTap={tapAnimation}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/**
 * Icon Button variant
 */
interface CyberIconButtonProps extends Omit<CyberButtonProps, 'children'> {
  icon: ReactNode;
  'aria-label': string;
}

export function CyberIconButton({
  icon,
  size = 'md',
  ...props
}: CyberIconButtonProps) {
  const sizeClasses: Record<ButtonSize, string> = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  return (
    <CyberButton
      size={size}
      className={`${sizeClasses[size]} !p-0 flex items-center justify-center`}
      {...props}
    >
      {icon}
    </CyberButton>
  );
}

/**
 * Button with loading state
 */
interface CyberButtonLoadingProps extends CyberButtonProps {
  loading?: boolean;
  loadingText?: string;
}

export function CyberButtonLoading({
  loading = false,
  loadingText = 'Loading...',
  children,
  disabled,
  ...props
}: CyberButtonLoadingProps) {
  return (
    <CyberButton disabled={disabled || loading} {...props}>
      {loading ? (
        <span className="flex items-center gap-2">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full"
          />
          {loadingText}
        </span>
      ) : (
        children
      )}
    </CyberButton>
  );
}
