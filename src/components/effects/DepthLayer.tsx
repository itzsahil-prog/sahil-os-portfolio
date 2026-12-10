import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface DepthLayerProps {
  children: ReactNode;
  depth?: number; 
  className?: string;
  enableParallax?: boolean;
}

export function DepthLayer({ 
  children, 
  depth = 50, 
  className = '',
  enableParallax = true 
}: DepthLayerProps) {
  
  const translateZ = (depth - 50) * 2; 
  
  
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
