import { motion, type HTMLMotionProps } from 'motion/react';
import { type ReactNode, useState } from 'react';
import { CyberButton } from './CyberButton';
import { usePrefersReducedMotion } from '../../lib/accessibility';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface GlitchButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  /**
   * Visual style variant
   */
  variant?: ButtonVariant;
  /**
   * Button size
   */
  size?: ButtonSize;
  /**
   * Enable neon glow effect
   */
  glow?: boolean;
  /**
   * Full width button
   */
  fullWidth?: boolean;
  /**
   * Glitch effect trigger mode
   * - 'hover': Glitch on hover
   * - 'click': Glitch on click
   * - 'always': Continuous subtle glitch
   * @default 'hover'
   */
  glitchMode?: 'hover' | 'click' | 'always';
  /**
   * Intensity of glitch effect (0-1)
   * @default 0.5
   */
  glitchIntensity?: number;
  /**
   * Button content
   */
  children: ReactNode;
}

/**
 * GlitchButton - Button component with integrated glitch animation effects
 * 
 * Extends CyberButton with glitch animations that trigger on hover, click, or continuously.
 * Respects prefers-reduced-motion accessibility setting.
 * 
 * @example
 * ```tsx
 * <GlitchButton variant="primary" glow glitchMode="hover">
 *   Click Me
 * </GlitchButton>
 * ```
 */
export function GlitchButton({
  variant = 'primary',
  size = 'md',
  glow = false,
  fullWidth = false,
  glitchMode = 'hover',
  glitchIntensity = 0.5,
  children,
  className = '',
  disabled = false,
  onClick,
  ...props
}: GlitchButtonProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isGlitching, setIsGlitching] = useState(false);

  // If reduced motion is preferred, just render a regular CyberButton
  if (prefersReducedMotion) {
    return (
      <CyberButton
        variant={variant}
        size={size}
        glow={glow}
        fullWidth={fullWidth}
        className={className}
        disabled={disabled}
        onClick={onClick}
        {...props}
      >
        {children}
      </CyberButton>
    );
  }

  const maxSkew = glitchIntensity * 2; // 0-2 degrees
  const maxTranslate = glitchIntensity * 4; // 0-4 pixels

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (glitchMode === 'click' && !disabled) {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }
    onClick?.(e);
  };

  const shouldGlitch = 
    (glitchMode === 'always') || 
    (glitchMode === 'click' && isGlitching);

  return (
    <div className={`relative inline-block ${fullWidth ? 'w-full' : ''}`}>
      {/* RGB split ghost layers for glitch effect */}
      {shouldGlitch && (
        <>
          {/* Red channel */}
          <motion.div
            className="absolute inset-0 opacity-50"
            animate={{
              x: [-maxTranslate, maxTranslate, -maxTranslate / 2],
              skewX: [-maxSkew, maxSkew, 0],
            }}
            transition={{
              duration: 0.2,
              repeat: glitchMode === 'always' ? Infinity : 0,
              repeatDelay: glitchMode === 'always' ? 2 : 0,
            }}
          >
            <div className="w-full h-full mix-blend-screen bg-red-500/20 rounded-cyber-md" />
          </motion.div>

          {/* Blue channel */}
          <motion.div
            className="absolute inset-0 opacity-50"
            animate={{
              x: [maxTranslate, -maxTranslate, maxTranslate / 2],
              skewX: [maxSkew, -maxSkew, 0],
            }}
            transition={{
              duration: 0.2,
              delay: 0.05,
              repeat: glitchMode === 'always' ? Infinity : 0,
              repeatDelay: glitchMode === 'always' ? 2 : 0,
            }}
          >
            <div className="w-full h-full mix-blend-screen bg-blue-500/20 rounded-cyber-md" />
          </motion.div>
        </>
      )}

      {/* Main button with glitch animation on hover */}
      <motion.div
        className={fullWidth ? 'w-full' : ''}
        whileHover={
          glitchMode === 'hover' && !disabled
            ? {
                x: [0, -maxTranslate, maxTranslate, -maxTranslate / 2, 0],
                skewX: [0, -maxSkew, maxSkew, -maxSkew / 2, 0],
                transition: { duration: 0.3 },
              }
            : undefined
        }
      >
        <CyberButton
          variant={variant}
          size={size}
          glow={glow}
          fullWidth={fullWidth}
          className={className}
          disabled={disabled}
          onClick={handleClick}
          {...props}
        >
          {children}
        </CyberButton>
      </motion.div>

      {/* Scanline glitch effect overlay */}
      {shouldGlitch && (
        <motion.div
          className="absolute inset-0 pointer-events-none overflow-hidden rounded-cyber-md"
          animate={{
            clipPath: [
              'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
              'polygon(0 20%, 100% 20%, 100% 25%, 0% 25%)',
              'polygon(0 60%, 100% 60%, 100% 65%, 0% 65%)',
              'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
            ],
          }}
          transition={{
            duration: 0.2,
            repeat: glitchMode === 'always' ? Infinity : 0,
            repeatDelay: glitchMode === 'always' ? 2 : 0,
            ease: 'linear',
          }}
        >
          <div className="w-full h-full bg-white opacity-10" />
        </motion.div>
      )}
    </div>
  );
}

/**
 * GlitchIconButton - Icon-only button with glitch effect
 */
interface GlitchIconButtonProps extends Omit<GlitchButtonProps, 'children'> {
  icon: ReactNode;
  'aria-label': string;
}

export function GlitchIconButton({
  icon,
  size = 'md',
  ...props
}: GlitchIconButtonProps) {
  const sizeClasses: Record<ButtonSize, string> = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  return (
    <GlitchButton
      size={size}
      className={`${sizeClasses[size]} !p-0 flex items-center justify-center`}
      {...props}
    >
      {icon}
    </GlitchButton>
  );
}

/**
 * GlitchButtonLoading - Button with glitch effect and loading state
 */
interface GlitchButtonLoadingProps extends GlitchButtonProps {
  loading?: boolean;
  loadingText?: string;
}

export function GlitchButtonLoading({
  loading = false,
  loadingText = 'Loading...',
  children,
  disabled,
  glitchMode = 'always',
  ...props
}: GlitchButtonLoadingProps) {
  return (
    <GlitchButton
      disabled={disabled || loading}
      glitchMode={loading ? 'always' : glitchMode}
      glitchIntensity={loading ? 0.3 : props.glitchIntensity}
      {...props}
    >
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
    </GlitchButton>
  );
}
