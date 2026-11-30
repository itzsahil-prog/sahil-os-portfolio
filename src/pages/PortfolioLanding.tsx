/**
 * PortfolioLanding Page
 * Main landing page with all portfolio sections
 * Includes "Launch Desktop" button to enter OS mode
 */

import { motion } from 'motion/react';
import { 
  HeroSection,
  AboutSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
  CertificationsSection,
  ContactSection
} from '../components/sections';
import { CyberButton } from '../components/ui/CyberButton';
import { usePrefersReducedMotion } from '../lib/accessibility';
import { Monitor, ChevronDown } from 'lucide-react';

interface PortfolioLandingProps {
  onLaunchDesktop: () => void;
}

export function PortfolioLanding({ onLaunchDesktop }: PortfolioLandingProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-cyber-black min-h-screen">
      {/* Floating Desktop Launch Button */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed top-6 right-6 z-50"
      >
        <CyberButton
          variant="primary"
          glow
          onClick={onLaunchDesktop}
          className="shadow-[var(--glow-lime-strong)]"
        >
          <Monitor className="inline mr-2" size={20} />
          Launch Desktop OS
        </CyberButton>
      </motion.div>

      {/* Navigation Menu */}
      <motion.nav
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="fixed top-6 left-6 z-50 hidden lg:block"
      >
        <div className="flex flex-col gap-2 p-4 bg-cyber-charcoal/80 backdrop-blur-md border border-cyber-lime/20 rounded-cyber-lg">
          {[
            { id: 'hero', label: 'Home' },
            { id: 'about', label: 'About' },
            { id: 'experience', label: 'Experience' },
            { id: 'projects', label: 'Projects' },
            { id: 'skills', label: 'Skills' },
            { id: 'certifications', label: 'Certifications' },
            { id: 'contact', label: 'Contact' }
          ].map((item, index) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-left px-4 py-2 font-cyber-body text-sm text-gray-400 hover:text-cyber-lime hover:bg-cyber-lime/10 rounded-cyber-md transition-all"
            >
              {item.label}
            </button>
          ))}
        </div>
      </motion.nav>

      {/* Scroll Indicator */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 hidden md:block"
      >
        <motion.button
          onClick={() => scrollToSection('about')}
          className="flex flex-col items-center gap-2 text-cyber-lime hover:text-cyber-blue transition-colors"
          animate={prefersReducedMotion ? {} : {
            y: [0, 10, 0],
          }}
          transition={prefersReducedMotion ? {} : {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span className="font-cyber-mono text-xs">Scroll to explore</span>
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </motion.div>

      {/* Main Content - All Sections */}
      <main className="relative">
        <div id="hero">
          <HeroSection />
        </div>
        
        <div id="about">
          <AboutSection />
        </div>
        
        <div id="experience">
          <ExperienceSection />
        </div>
        
        <div id="projects">
          <ProjectsSection />
        </div>
        
        <div id="skills">
          <SkillsSection />
        </div>
        
        <div id="certifications">
          <CertificationsSection />
        </div>
        
        <div id="contact">
          <ContactSection />
        </div>
      </main>

      {/* Footer with Desktop Launch CTA */}
      <footer className="relative bg-cyber-dark border-t border-cyber-lime/20 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h3 className="text-2xl font-cyber-heading font-bold text-cyber-lime mb-4">
              Want the Full Experience?
            </h3>
            <p className="font-cyber-body text-gray-400 mb-6 max-w-2xl mx-auto">
              Launch the interactive Desktop OS mode with draggable windows, command palette, 
              voice commands, and 60+ features!
            </p>
            <CyberButton
              variant="primary"
              size="lg"
              glow
              onClick={onLaunchDesktop}
            >
              <Monitor className="inline mr-2" size={24} />
              Launch SAHIL OS Desktop
            </CyberButton>
          </motion.div>

          <div className="pt-8 border-t border-cyber-gray">
            <p className="font-cyber-mono text-sm text-gray-500">
              © 2024 Sahil Goyal. Built with React, TypeScript, and Cyberpunk Aesthetics.
            </p>
            <p className="font-cyber-mono text-xs text-gray-600 mt-2">
              Designed & Developed with ⚡ in Haryana, India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
