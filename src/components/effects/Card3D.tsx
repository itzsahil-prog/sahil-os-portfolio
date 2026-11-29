import { ReactNode, useState } from 'react';
import { motion } from 'motion/react';

interface Card3DProps {
  children: ReactNode;
  backContent?: ReactNode;
  className?: string;
  flipOnHover?: boolean;
  flipOnClick?: boolean;
}

export function Card3D({ 
  children, 
  backContent,
  className = '', 
  flipOnHover = false,
  flipOnClick = true
}: Card3DProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleInteraction = () => {
    if (flipOnClick) {
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <motion.div
      className={`relative ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      onHoverStart={() => flipOnHover && setIsFlipped(true)}
      onHoverEnd={() => flipOnHover && setIsFlipped(false)}
      onClick={handleInteraction}
    >
      <motion.div
        style={{
          transformStyle: 'preserve-3d',
        }}
        animate={{
          rotateY: isFlipped ? 180 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 25,
        }}
      >
        {/* Front Face */}
        <motion.div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className="w-full h-full"
        >
          {children}
        </motion.div>

        {/* Back Face */}
        {backContent && (
          <motion.div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              rotateY: 180,
            }}
            className="absolute inset-0 w-full h-full"
          >
            {backContent}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
