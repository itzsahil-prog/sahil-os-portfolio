import { motion } from 'motion/react';

interface WaveGradientProps {
  className?: string;
  colors?: string[];
}

export function WaveGradient({ 
  className = '', 
  colors = ['#667eea', '#764ba2', '#f093fb']
}: WaveGradientProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Animated wave layers */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="wave-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors[0]} stopOpacity="0.3" />
            <stop offset="100%" stopColor={colors[1]} stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="wave-gradient-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={colors[1]} stopOpacity="0.2" />
            <stop offset="100%" stopColor={colors[2]} stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="wave-gradient-3" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={colors[2]} stopOpacity="0.15" />
            <stop offset="100%" stopColor={colors[0]} stopOpacity="0.15" />
          </linearGradient>
        </defs>
        
        {/* Wave 1 */}
        <motion.path
          d="M0,160 Q400,100 800,160 T1600,160 L1600,800 L0,800 Z"
          fill="url(#wave-gradient-1)"
          animate={{
            d: [
              "M0,160 Q400,100 800,160 T1600,160 L1600,800 L0,800 Z",
              "M0,140 Q400,180 800,140 T1600,140 L1600,800 L0,800 Z",
              "M0,160 Q400,100 800,160 T1600,160 L1600,800 L0,800 Z",
            ],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Wave 2 */}
        <motion.path
          d="M0,240 Q400,200 800,240 T1600,240 L1600,800 L0,800 Z"
          fill="url(#wave-gradient-2)"
          animate={{
            d: [
              "M0,240 Q400,200 800,240 T1600,240 L1600,800 L0,800 Z",
              "M0,260 Q400,220 800,260 T1600,260 L1600,800 L0,800 Z",
              "M0,240 Q400,200 800,240 T1600,240 L1600,800 L0,800 Z",
            ],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        
        {/* Wave 3 */}
        <motion.path
          d="M0,320 Q400,280 800,320 T1600,320 L1600,800 L0,800 Z"
          fill="url(#wave-gradient-3)"
          animate={{
            d: [
              "M0,320 Q400,280 800,320 T1600,320 L1600,800 L0,800 Z",
              "M0,300 Q400,340 800,300 T1600,300 L1600,800 L0,800 Z",
              "M0,320 Q400,280 800,320 T1600,320 L1600,800 L0,800 Z",
            ],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </svg>
    </div>
  );
}
