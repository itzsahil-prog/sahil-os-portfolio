import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../../lib/accessibility';

export function CyberGrid() {
  const prefersReducedMotion = usePrefersReducedMotion();
  
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Base black background */}
      <div className="absolute inset-0 bg-cyber-black" />
      
      {/* Animated perspective grid */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cyber-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path 
                d="M 40 0 L 0 0 0 40" 
                fill="none" 
                stroke="rgba(57,255,20,0.2)" 
                strokeWidth="0.5"
              />
            </pattern>
            <linearGradient id="grid-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(57,255,20,0.3)" />
              <stop offset="50%" stopColor="rgba(0,217,255,0.2)" />
              <stop offset="100%" stopColor="rgba(255,0,255,0.1)" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#cyber-grid)" />
        </svg>
      </div>
      
      {/* Ambient light orb 1 - Neon lime */}
      <motion.div
        className="absolute w-96 h-96 rounded-full blur-3xl opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(57,255,20,0.4) 0%, transparent 70%)',
          left: '10%',
          top: '20%',
        }}
        animate={prefersReducedMotion ? {} : {
          x: [0, 100, 0],
          y: [0, 150, 0],
        }}
        transition={prefersReducedMotion ? {} : {
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Ambient light orb 2 - Electric blue */}
      <motion.div
        className="absolute w-80 h-80 rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(0,217,255,0.4) 0%, transparent 70%)',
          right: '15%',
          top: '30%',
        }}
        animate={prefersReducedMotion ? {} : {
          x: [0, -120, 0],
          y: [0, 100, 0],
        }}
        transition={prefersReducedMotion ? {} : {
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      
      {/* Ambient light orb 3 - Magenta */}
      <motion.div
        className="absolute w-72 h-72 rounded-full blur-3xl opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(255,0,255,0.3) 0%, transparent 70%)',
          left: '50%',
          bottom: '20%',
        }}
        animate={prefersReducedMotion ? {} : {
          x: [0, 80, 0],
          y: [0, -100, 0],
        }}
        transition={prefersReducedMotion ? {} : {
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
      />
      
      {/* Scanline effect overlay */}
      <motion.div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(57,255,20,0.03) 2px, rgba(57,255,20,0.03) 4px)',
        }}
        animate={prefersReducedMotion ? {} : {
          y: [0, 20, 0],
        }}
        transition={prefersReducedMotion ? {} : {
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}
