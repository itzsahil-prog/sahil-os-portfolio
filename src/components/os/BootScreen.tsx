import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { useEffect, useState } from 'react';
import { useOSStore } from '../../store/osStore';

export function BootScreen() {
  const { setBooting, userName } = useOSStore();
  const [progress, setProgress] = useState(0);
  const motionProgress = useMotionValue(0);
  
  // Parallax effect values
  const y = useMotionValue(0);
  const opacity = useTransform(motionProgress, [0, 50, 100], [0.3, 1, 0.3]);
  const scale = useTransform(motionProgress, [0, 50, 100], [0.9, 1, 1.1]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setBooting(false), 500);
          return 100;
        }
        const newProgress = Math.min(p + Math.floor(Math.random() * 15) + 5, 100);
        motionProgress.set(newProgress);
        return newProgress;
      });
    }, 200);

    // Subtle floating animation
    const floatingAnimation = animate(y, [-5, 5], {
      duration: 2,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    });

    return () => {
      clearInterval(interval);
      floatingAnimation.stop();
    };
  }, [setBooting, motionProgress, y]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-black via-gray-900 to-black flex flex-col items-center justify-center z-[9999] text-white overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 200,
          damping: 20,
          duration: 1
        }}
        style={{ y }}
        className="flex flex-col items-center relative z-10"
      >
        {/* Logo with enhanced animations */}
        <motion.div
          className="w-24 h-24 mb-8 rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-[0_0_60px_rgba(59,130,246,0.6)] relative overflow-hidden"
          style={{ scale, opacity }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          {/* Animated gradient overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.span 
            className="text-4xl font-bold font-mono relative z-10"
            animate={{
              textShadow: [
                "0 0 10px rgba(255,255,255,0.5)",
                "0 0 20px rgba(255,255,255,0.8)",
                "0 0 10px rgba(255,255,255,0.5)",
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            OS
          </motion.span>
        </motion.div>

        {/* Title with stagger animation */}
        <motion.h1 
          className="text-3xl font-light tracking-widest mb-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {"SAHIL OS".split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: 0.3 + (i * 0.05),
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p 
          className="text-gray-400 text-sm mb-12 tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          Welcome back, {userName}
        </motion.p>
        
        {/* Enhanced progress bar */}
        <div className="w-64 h-1.5 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 rounded-full overflow-hidden relative shadow-inner">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 relative"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut", duration: 0.3 }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </motion.div>
        </div>

        {/* Progress percentage */}
        <motion.p
          className="text-white/60 text-xs mt-4 font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          {progress}%
        </motion.p>
      </motion.div>
    </div>
  );
}
