/**
 * CyberTooltip Component
 * Hover tooltips with cyberpunk styling
 */

import { motion, AnimatePresence } from 'motion/react';
import { type ReactNode, useState, useRef, useEffect } from 'react';
import { fadeInUp } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

interface CyberTooltipProps {
  content: string | ReactNode;
  position?: TooltipPosition;
  delay?: number;
  children: ReactNode;
  disabled?: boolean;
}

export function CyberTooltip({
  content,
  position = 'top',
  delay = 500,
  children,
  disabled = false,
}: CyberTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (disabled) return;

    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setCoords({
        x: rect.left + rect.width / 2,
        y: rect.top,
      });
    }

    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  const positionClasses: Record<TooltipPosition, string> = {
    top: '-translate-x-1/2 -translate-y-full mb-2',
    bottom: '-translate-x-1/2 translate-y-full mt-2',
    left: '-translate-x-full -translate-y-1/2 mr-2',
    right: 'translate-x-full -translate-y-1/2 ml-2',
  };

  const arrowClasses: Record<TooltipPosition, string> = {
    top: 'bottom-[-4px] left-1/2 -translate-x-1/2 border-t-cyber-lime',
    bottom: 'top-[-4px] left-1/2 -translate-x-1/2 border-b-cyber-lime',
    left: 'right-[-4px] top-1/2 -translate-y-1/2 border-l-cyber-lime',
    right: 'left-[-4px] top-1/2 -translate-y-1/2 border-r-cyber-lime',
  };

  return (
    <div
      ref={triggerRef}
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : (fadeInUp.hidden as any)}
            animate={prefersReducedMotion ? { opacity: 1 } : (fadeInUp.visible as any)}
            exit={{ opacity: 0 }}
            className={`
              fixed z-[9999]
              ${positionClasses[position]}
            `}
            style={{
              left: position === 'left' || position === 'right' ? undefined : coords.x,
              top: position === 'top' || position === 'bottom' ? coords.y : coords.y + 20,
            }}
          >
            <div className="relative">
              <div
                className="
                  px-3 py-2
                  bg-cyber-charcoal
                  border border-cyber-lime
                  rounded-cyber-md
                  shadow-[var(--glow-lime)]
                  text-cyber-sm font-cyber-body text-white
                  whitespace-nowrap
                  max-w-xs
                "
              >
                {content}
              </div>
              
              {/* Arrow */}
              <div
                className={`
                  absolute
                  w-0 h-0
                  border-4 border-transparent
                  ${arrowClasses[position]}
                `}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Simple inline tooltip without positioning logic
 */
interface CyberInlineTooltipProps {
  content: string | ReactNode;
  children: ReactNode;
}

export function CyberInlineTooltip({ content, children }: CyberInlineTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.2 }}
            className="
              absolute bottom-full left-1/2 -translate-x-1/2 mb-2
              px-3 py-2
              bg-cyber-charcoal
              border border-cyber-lime
              rounded-cyber-md
              shadow-[var(--glow-lime)]
              text-cyber-sm font-cyber-body text-white
              whitespace-nowrap
              z-50
            "
          >
            {content}
            <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-0 h-0 border-4 border-transparent border-t-cyber-lime" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
