import { motion } from 'motion/react';

interface IsometricGridProps {
  className?: string;
  color?: string;
  opacity?: number;
  cellSize?: number;
}

export function IsometricGrid({ 
  className = '', 
  color = 'rgba(255, 255, 255, 0.1)',
  opacity = 0.3,
  cellSize = 60
}: IsometricGridProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Isometric grid with 3D perspective */}
      <motion.div
        className="absolute inset-0"
        style={{
          perspective: '1000px',
          transformStyle: 'preserve-3d',
          opacity,
        }}
      >
        {/* Horizontal lines (receding into distance) */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="isometric-grid-h"
              x="0"
              y="0"
              width={cellSize * 2}
              height={cellSize}
              patternUnits="userSpaceOnUse"
              patternTransform="skewY(-30)"
            >
              <line
                x1="0"
                y1="0"
                x2={cellSize * 2}
                y2="0"
                stroke={color}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#isometric-grid-h)" />
        </svg>

        {/* Vertical lines (receding into distance) */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="isometric-grid-v"
              x="0"
              y="0"
              width={cellSize}
              height={cellSize * 2}
              patternUnits="userSpaceOnUse"
              patternTransform="skewX(-30)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2={cellSize * 2}
                stroke={color}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#isometric-grid-v)" />
        </svg>

        {/* Animated glow effect along grid lines */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, transparent 0%, ${color} 50%, transparent 100%)`,
            mixBlendMode: 'screen',
          }}
          animate={{
            y: ['-100%', '200%'],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </motion.div>

      {/* Fade overlay for depth effect */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, transparent 0%, rgba(0,0,0,0.6) 100%)',
        }}
      />
    </div>
  );
}
