import { motion } from 'motion/react';

interface AnimatedGradientProps {
  className?: string;
  colors?: string[];
}

export function AnimatedGradient({ 
  className = '', 
  colors = ['from-blue-500/30', 'via-purple-500/30', 'to-pink-500/30']
}: AnimatedGradientProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Primary gradient orb */}
      <motion.div
        className={`absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r ${colors[0]} ${colors[1]} blur-3xl`}
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ top: '10%', left: '10%' }}
      />
      
      {/* Secondary gradient orb */}
      <motion.div
        className={`absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r ${colors[1]} ${colors[2]} blur-3xl`}
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1.2, 1, 1.2],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ bottom: '10%', right: '10%' }}
      />
      
      {/* Tertiary gradient orb */}
      <motion.div
        className={`absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r ${colors[0]} ${colors[2]} blur-3xl opacity-50`}
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
      />
    </div>
  );
}
