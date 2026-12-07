import { ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef } from 'react';

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  shadowIntensity?: number;
}

export function FloatingCard({ 
  children, 
  className = '',
  intensity = 15,
  shadowIntensity = 30
}: FloatingCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [intensity, -intensity]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-intensity, intensity]), springConfig);
  
  const shadowX = useTransform(mouseX, [-0.5, 0.5], [-shadowIntensity, shadowIntensity]);
  const shadowY = useTransform(mouseY, [-0.5, 0.5], [-shadowIntensity, shadowIntensity]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const x = (e.clientX - centerX) / (rect.width / 2);
      const y = (e.clientY - centerY) / (rect.height / 2);
      
      mouseX.set(x);
      mouseY.set(y);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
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
    <div ref={ref} className={`relative ${className}`} style={{ perspective: '1500px' }}>
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          boxShadow: useTransform(
            [shadowX, shadowY],
            ([x, y]) => `${x}px ${y}px 50px rgba(0, 0, 0, 0.3)`
          ),
        }}
        whileHover={{ scale: 1.05, z: 50 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {children}
        
        {/* Shine effect overlay */}
        <motion.div
          className="absolute inset-0 rounded-[inherit] pointer-events-none overflow-hidden"
          style={{
            background: useTransform(
              [mouseX, mouseY],
              ([x, y]: [number, number]) => `radial-gradient(circle at ${(x * 50) + 50}% ${(y * 50) + 50}%, rgba(255,255,255,0.15) 0%, transparent 50%)`
            ),
          }}
        />
      </motion.div>
    </div>
  );
}
