import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface RippleEffectProps {
  color?: string;
  duration?: number;
  className?: string;
  children?: React.ReactNode;
}

export function RippleEffect({ 
  color = 'rgba(255, 255, 255, 0.5)',
  duration = 0.6,
  className = '',
  children
}: RippleEffectProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const addRipple = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = {
      id: Date.now(),
      x,
      y,
    };
    
    setRipples(prev => [...prev, newRipple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== newRipple.id));
    }, duration * 1000);
  };

  return (
    <div 
      onClick={addRipple}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      
      <AnimatePresence>
        {ripples.map(ripple => (
          <motion.span
            key={ripple.id}
            initial={{
              width: 0,
              height: 0,
              opacity: 1,
              x: ripple.x,
              y: ripple.y,
            }}
            animate={{
              width: 500,
              height: 500,
              opacity: 0,
              x: ripple.x - 250,
              y: ripple.y - 250,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration }}
            className="absolute rounded-full pointer-events-none"
            style={{ backgroundColor: color }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
