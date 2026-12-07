import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../../lib/accessibility';

interface AmbientLightProps {
  color: 'lime' | 'blue' | 'magenta';
  position: { x: string; y: string };
  size?: number;
  delay?: number;
}

const colorMap = {
  lime: 'rgba(57,255,20,0.3)',
  blue: 'rgba(0,217,255,0.3)',
  magenta: 'rgba(255,0,255,0.3)',
};

export function AmbientLight({ color, position, size = 400, delay = 0 }: AmbientLightProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  
  return (
    <motion.div
      className="absolute rounded-full blur-3xl pointer-events-none"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${colorMap[color]} 0%, transparent 70%)`,
        left: position.x,
        top: position.y,
      }}
      animate={prefersReducedMotion ? {} : {
        x: [0, 100, -50, 0],
        y: [0, -80, 120, 0],
        scale: [1, 1.2, 0.9, 1],
      }}
      transition={prefersReducedMotion ? {} : {
        duration: 25 + Math.random() * 10,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}
