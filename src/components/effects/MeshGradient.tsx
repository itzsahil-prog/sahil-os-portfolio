import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface MeshGradientProps {
  className?: string;
  colorScheme?: 'default' | 'purple' | 'blue' | 'sunset' | 'ocean' | 'forest' | 'aurora';
}

const colorSchemes = {
  default: {
    colors: ['#667eea', '#764ba2', '#f093fb', '#4facfe'],
    positions: ['0% 0%', '100% 0%', '100% 100%', '0% 100%']
  },
  purple: {
    colors: ['#a855f7', '#ec4899', '#8b5cf6', '#d946ef'],
    positions: ['0% 0%', '100% 0%', '100% 100%', '0% 100%']
  },
  blue: {
    colors: ['#3b82f6', '#06b6d4', '#0ea5e9', '#6366f1'],
    positions: ['0% 0%', '100% 0%', '100% 100%', '0% 100%']
  },
  sunset: {
    colors: ['#f97316', '#ec4899', '#fbbf24', '#ef4444'],
    positions: ['0% 0%', '100% 0%', '100% 100%', '0% 100%']
  },
  ocean: {
    colors: ['#06b6d4', '#3b82f6', '#0891b2', '#1e40af'],
    positions: ['0% 0%', '100% 0%', '100% 100%', '0% 100%']
  },
  forest: {
    colors: ['#10b981', '#059669', '#34d399', '#14b8a6'],
    positions: ['0% 0%', '100% 0%', '100% 100%', '0% 100%']
  },
  aurora: {
    colors: ['#8b5cf6', '#06b6d4', '#10b981', '#ec4899'],
    positions: ['0% 0%', '100% 0%', '100% 100%', '0% 100%']
  }
};

export function MeshGradient({ className = '', colorScheme = 'default' }: MeshGradientProps) {
  const scheme = colorSchemes[colorScheme];
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Animated mesh gradient orbs */}
      {scheme.colors.map((color, index) => {
        const baseDelay = index * 2;
        const duration = 20 + (index * 3);
        
        return (
          <motion.div
            key={index}
            className="absolute rounded-full blur-3xl opacity-30"
            style={{
              width: '50%',
              height: '50%',
              background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
            }}
            initial={{
              x: scheme.positions[index].split(' ')[0],
              y: scheme.positions[index].split(' ')[1],
            }}
            animate={{
              x: [
                scheme.positions[index].split(' ')[0],
                scheme.positions[(index + 1) % 4].split(' ')[0],
                scheme.positions[(index + 2) % 4].split(' ')[0],
                scheme.positions[index].split(' ')[0],
              ],
              y: [
                scheme.positions[index].split(' ')[1],
                scheme.positions[(index + 1) % 4].split(' ')[1],
                scheme.positions[(index + 2) % 4].split(' ')[1],
                scheme.positions[index].split(' ')[1],
              ],
              scale: [1, 1.2, 0.8, 1],
              rotate: [0, 90, 180, 360],
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "linear",
              delay: baseDelay,
            }}
          />
        );
      })}
      
      {/* Additional animated overlay for depth */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,0.3) 100%)',
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
