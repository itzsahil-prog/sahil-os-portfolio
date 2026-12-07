import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../../lib/accessibility';
import { glitchAnimation } from '../../lib/cyberpunk-animations';
import { CyberTerminalPreview } from '../terminal/CyberTerminalPreview';
import { CyberButton } from '../ui/CyberButton';
import { ChevronDown } from 'lucide-react';

export function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Large SAHIL OS title with neon glow */}
      <motion.h1
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[8rem] font-cyber-heading font-black text-center tracking-tighter mb-4"
        style={{
          color: 'var(--cyber-lime)',
          textShadow: 'var(--glow-lime)',
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={prefersReducedMotion ? { duration: 0 } : { 
          type: "spring", 
          stiffness: 200, 
          damping: 20,
          delay: 0.1 
        }}
      >
        SAHIL OS
      </motion.h1>
      
      {/* Subtitle with glitch effect */}
      <motion.p
        className="text-xl sm:text-2xl md:text-3xl font-cyber-body text-center mb-2"
        style={{ color: 'var(--cyber-blue)' }}
        initial="hidden"
        animate="visible"
        variants={prefersReducedMotion ? undefined : glitchAnimation}
        transition={{ delay: 0.3 }}
      >
        Full-Stack Developer | Cyberpunk Portfolio
      </motion.p>
      
      <motion.p
        className="text-sm sm:text-base md:text-lg font-cyber-mono text-gray-400 text-center mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        Building the future, one line of code at a time
      </motion.p>
      
      {/* CTA Buttons */}
      <motion.div
        className="flex flex-col sm:flex-row gap-4 mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <CyberButton 
          variant="primary" 
          glow
          onClick={scrollToProjects}
        >
          View Projects
        </CyberButton>
        <CyberButton 
          variant="secondary"
          onClick={() => {
            const contactSection = document.getElementById('contact');
            contactSection?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Get in Touch
        </CyberButton>
      </motion.div>
      
      {/* Interactive Terminal Component */}
      <motion.div
        className="w-full max-w-3xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <CyberTerminalPreview />
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <motion.button
          onClick={scrollToProjects}
          className="text-cyber-lime hover:text-cyber-blue transition-colors"
          animate={prefersReducedMotion ? {} : {
            y: [0, 10, 0],
          }}
          transition={prefersReducedMotion ? {} : {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.button>
      </motion.div>
    </section>
  );
}
