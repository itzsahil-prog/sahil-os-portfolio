import { motion } from 'motion/react';

interface GridPatternProps {
  className?: string;
  size?: number;
  color?: string;
  opacity?: number;
}

export function GridPattern({ 
  className = '', 
  size = 50,
  color = 'rgba(255, 255, 255, 0.05)',
  opacity = 0.3
}: GridPatternProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Animated grid with perspective */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(${color} 1px, transparent 1px),
            linear-gradient(90deg, ${color} 1px, transparent 1px)
          `,
          backgroundSize: `${size}px ${size}px`,
          opacity,
          perspective: '1000px',
          transformStyle: 'preserve-3d',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Pulsing grid overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(${color} 2px, transparent 2px),
            linear-gradient(90deg, ${color} 2px, transparent 2px)
          `,
          backgroundSize: `${size * 2}px ${size * 2}px`,
        }}
        animate={{
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Radial fade from center */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.5) 100%)',
        }}
      />
    </div>
  );
}
