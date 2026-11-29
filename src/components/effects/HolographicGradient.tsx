import { motion } from 'motion/react';

interface HolographicGradientProps {
  className?: string;
  intensity?: number;
}

export function HolographicGradient({ className = '', intensity = 0.3 }: HolographicGradientProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Base holographic shimmer */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(
              45deg,
              rgba(255, 0, 255, ${intensity}) 0%,
              rgba(0, 255, 255, ${intensity}) 25%,
              rgba(255, 255, 0, ${intensity}) 50%,
              rgba(0, 255, 0, ${intensity}) 75%,
              rgba(255, 0, 255, ${intensity}) 100%
            )
          `,
          mixBlendMode: 'screen',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          backgroundSize: ['200% 200%', '200% 200%'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Rainbow sweep effect */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(
              90deg,
              transparent 0%,
              rgba(255, 0, 128, ${intensity * 0.5}) 20%,
              rgba(128, 0, 255, ${intensity * 0.5}) 40%,
              rgba(0, 128, 255, ${intensity * 0.5}) 60%,
              rgba(0, 255, 128, ${intensity * 0.5}) 80%,
              transparent 100%
            )
          `,
        }}
        animate={{
          x: ['-100%', '200%'],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Rotating color wheel */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            conic-gradient(
              from 0deg,
              rgba(255, 0, 0, ${intensity * 0.4}),
              rgba(255, 255, 0, ${intensity * 0.4}),
              rgba(0, 255, 0, ${intensity * 0.4}),
              rgba(0, 255, 255, ${intensity * 0.4}),
              rgba(0, 0, 255, ${intensity * 0.4}),
              rgba(255, 0, 255, ${intensity * 0.4}),
              rgba(255, 0, 0, ${intensity * 0.4})
            )
          `,
          mixBlendMode: 'overlay',
        }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Iridescent overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              circle at 50% 50%,
              rgba(138, 43, 226, ${intensity * 0.3}),
              rgba(75, 0, 130, ${intensity * 0.2}),
              rgba(0, 0, 255, ${intensity * 0.2}),
              rgba(0, 128, 128, ${intensity * 0.2}),
              rgba(0, 255, 0, ${intensity * 0.2}),
              transparent
            )
          `,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Sparkle effect */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.8), transparent)',
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}
