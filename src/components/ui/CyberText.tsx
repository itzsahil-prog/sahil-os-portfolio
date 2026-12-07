/**
 * CyberText Component
 * Typography system for SAHIL OS cyberpunk theme
 */

import { motion, type HTMLMotionProps } from 'motion/react';
import { type ReactNode } from 'react';
import { fadeInUp } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';

type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'mono';
type GlowColor = 'lime' | 'blue' | 'magenta' | 'none';

interface CyberTextProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  variant?: TextVariant;
  glow?: GlowColor;
  glowStrong?: boolean;
  animated?: boolean;
  children: ReactNode;
}

export function CyberText({
  variant = 'body',
  glow = 'none',
  glowStrong = false,
  animated = false,
  children,
  className = '',
  ...props
}: CyberTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const variantClasses: Record<TextVariant, string> = {
    h1: 'text-cyber-5xl md:text-[6rem] font-cyber-heading font-black tracking-tighter leading-none',
    h2: 'text-cyber-4xl md:text-cyber-5xl font-cyber-heading font-bold tracking-tight',
    h3: 'text-cyber-3xl md:text-cyber-4xl font-cyber-heading font-bold',
    h4: 'text-cyber-2xl md:text-cyber-3xl font-cyber-heading font-semibold',
    body: 'text-cyber-base md:text-cyber-lg font-cyber-body font-normal',
    caption: 'text-cyber-sm font-cyber-body font-light',
    mono: 'text-cyber-base font-cyber-mono',
  };

  const glowClasses: Record<GlowColor, string> = {
    lime: glowStrong ? 'cyber-text-glow-lime-strong' : 'cyber-text-glow-lime',
    blue: glowStrong ? 'cyber-text-glow-blue-strong' : 'cyber-text-glow-blue',
    magenta: glowStrong ? 'cyber-text-glow-magenta-strong' : 'cyber-text-glow-magenta',
    none: '',
  };

  const baseClass = `${variantClasses[variant]} ${glowClasses[glow]} ${className}`;

  const animationProps = animated && !prefersReducedMotion
    ? { ...fadeInUp }
    : {};

  // Use appropriate HTML element based on variant
  if (variant === 'h1') {
    return (
      <motion.h1 className={baseClass} {...animationProps} {...props}>
        {children}
      </motion.h1>
    );
  }
  if (variant === 'h2') {
    return (
      <motion.h2 className={baseClass} {...animationProps} {...props}>
        {children}
      </motion.h2>
    );
  }
  if (variant === 'h3') {
    return (
      <motion.h3 className={baseClass} {...animationProps} {...props}>
        {children}
      </motion.h3>
    );
  }
  if (variant === 'h4') {
    return (
      <motion.h4 className={baseClass} {...animationProps} {...props}>
        {children}
      </motion.h4>
    );
  }

  return (
    <motion.p className={baseClass} {...animationProps} {...props}>
      {children}
    </motion.p>
  );
}

/**
 * Pre-configured heading components
 */
export function CyberH1(props: Omit<CyberTextProps, 'variant'>) {
  return <CyberText variant="h1" {...props} />;
}

export function CyberH2(props: Omit<CyberTextProps, 'variant'>) {
  return <CyberText variant="h2" {...props} />;
}

export function CyberH3(props: Omit<CyberTextProps, 'variant'>) {
  return <CyberText variant="h3" {...props} />;
}

export function CyberH4(props: Omit<CyberTextProps, 'variant'>) {
  return <CyberText variant="h4" {...props} />;
}

/**
 * Animated typing text effect
 */
interface TypewriterTextProps {
  text: string;
  speed?: number;
  glow?: GlowColor;
  className?: string;
}

export function TypewriterText({
  text,
  speed = 50,
  glow = 'lime',
  className = '',
}: TypewriterTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return (
      <CyberText variant="mono" glow={glow} className={className}>
        {text}
      </CyberText>
    );
  }

  return (
    <motion.span
      className={`font-cyber-mono ${glow !== 'none' ? `cyber-text-glow-${glow}` : ''} ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {text.split('').map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.1,
            delay: index * (speed / 1000),
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}

/**
 * Glitch text effect
 */
interface GlitchTextProps {
  text: string;
  glow?: GlowColor;
  className?: string;
}

export function GlitchText({
  text,
  glow = 'lime',
  className = '',
}: GlitchTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return (
      <CyberText variant="h1" glow={glow} className={className}>
        {text}
      </CyberText>
    );
  }

  return (
    <motion.div
      className={`relative inline-block ${className}`}
      whileHover={{
        x: [0, -2, 2, -2, 0],
        skewX: [0, -1, 1, -1, 0],
        transition: { duration: 0.2 },
      }}
    >
      <CyberText variant="h1" glow={glow}>
        {text}
      </CyberText>
    </motion.div>
  );
}
