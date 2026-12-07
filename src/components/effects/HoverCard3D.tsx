import { ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect } from 'react';

interface HoverCard3DProps {
  children: ReactNode;
  className?: string;
  shine?: boolean;
  glowColor?: string;
}

export function HoverCard3D({ 
  children, 
  className = '',
  shine = true,
  glowColor = 'rgba(255, 255, 255, 0.2)'
}: HoverCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  const springConfig = { damping: 20, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), springConfig);
  
  const shineX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const shineY = useTransform(mouseY, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      
      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      
      mouseX.set(x);
      mouseY.set(y);
    };

    const handleMouseLeave = () => {
      mouseX.set(0.5);
      mouseY.set(0.5);
    };

    const element = ref.current;
    if (element) {
      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      style={{
        perspective: '1500px',
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full"
      >
        {children}
        
        {/* Shine overlay */}
        {shine && (
          <motion.div
            className="absolute inset-0 rounded-[inherit] pointer-events-none overflow-hidden"
            style={{
              background: useTransform(
                [shineX, shineY],
                ([x, y]) => `radial-gradient(circle at ${x} ${y}, ${glowColor} 0%, transparent 60%)`
              ),
            }}
          />
        )}
        
        {/* Edge glow */}
        <motion.div
          className="absolute inset-0 rounded-[inherit] pointer-events-none"
          style={{
            boxShadow: useTransform(
              [rotateX, rotateY],
              ([x, y]) => `0 ${y}px 40px rgba(0, 0, 0, 0.3), ${y}px 0 40px rgba(0, 0, 0, 0.3)`
            ),
          }}
        />
      </motion.div>
    </motion.div>
  );
}
