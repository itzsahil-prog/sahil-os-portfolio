import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface Stack3DProps {
  items: ReactNode[];
  className?: string;
  spacing?: number;
  enableHover?: boolean;
}

export function Stack3D({ 
  items, 
  className = '',
  spacing = 20,
  enableHover = true
}: Stack3DProps) {
  return (
    <div 
      className={`relative ${className}`}
      style={{ 
        perspective: '1500px',
        transformStyle: 'preserve-3d'
      }}
    >
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ 
            z: -index * spacing,
            opacity: 1 - (index * 0.15),
            scale: 1 - (index * 0.05)
          }}
          whileHover={enableHover ? {
            z: index * spacing * 2,
            scale: 1 + (index * 0.1),
            opacity: 1,
            transition: {
              type: 'spring',
              stiffness: 300,
              damping: 25
            }
          } : undefined}
          className="absolute inset-0"
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          {item}
        </motion.div>
      ))}
    </div>
  );
}
