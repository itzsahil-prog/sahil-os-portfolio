import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface DepthLayerProps {
  children: ReactNode;
  depth?: number; // 0-100, higher = closer to viewer
  className?: string;
  enableParallax?: boolean;
}

export function DepthLayer({ 
  children, 
  depth = 50, 
  className = '',
  enableParallax = true 
}: DepthLayerProps) {
  // Calculate translateZ based on depth (0-100 scale)
  const translateZ = (depth - 50) * 2; // -100 to +100px range
  
  // Calculate scale to maintain apparent size
  const scale = 1 + (translateZ / 1000);

  return (
    <motion.div
      className={className}
      style={{
        transformStyle: 'preserve-3d',
        transform: `translateZ(${translateZ}px) scale(${scale})`,
      }}
      whileHover={enableParallax ? {
        z: translateZ + 20,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 20,
        }
      } : undefined}
    >
      {children}
    </motion.div>
  );
}
