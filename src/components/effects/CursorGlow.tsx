import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect } from 'react';

export function CursorGlow() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Outer glow */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-[10000]"
        style={{
          background: `radial-gradient(600px at ${cursorXSpring}px ${cursorYSpring}px, rgba(255,255,255,0.03), transparent 40%)`,
        }}
      />
      
      {/* Inner spotlight */}
      <motion.div
        className="pointer-events-none fixed w-96 h-96 rounded-full blur-3xl opacity-20 z-[10000]"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: '-50%',
          y: '-50%',
          background: 'radial-gradient(circle, rgba(100,150,255,0.4) 0%, transparent 70%)',
        }}
      />
    </>
  );
}
