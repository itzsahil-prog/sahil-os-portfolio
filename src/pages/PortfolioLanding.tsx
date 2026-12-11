import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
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
import { Monitor, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface PortfolioLandingProps {
  onLaunchDesktop: () => void;
}

export function PortfolioLanding({ onLaunchDesktop }: PortfolioLandingProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileNavOpen(false);
  };

  return (
    <>
      <Helmet>
        <title>Sahil Goyal - Full Stack Developer | React, TypeScript, Python Portfolio</title>
        <meta name="description" content="Innovative full-stack developer specializing in React, TypeScript, Node.js, and Python. Explore SAHIL OS - an interactive cyberpunk portfolio with 24 functional apps showcasing real-world projects, 6 internships, and 44+ technical skills." />
        <link rel="canonical" href="https://sahil-goyal.runs-on.dev/" />
      </Helmet>
      <div className="relative bg-cyber-black min-h-screen">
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
      <div className="fixed top-6 left-6 z-50 lg:hidden">
        <button
          onClick={() => setMobileNavOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="p-3 bg-cyber-charcoal/90 backdrop-blur-md border border-cyber-lime/30 rounded-cyber-lg text-cyber-lime shadow-[var(--glow-lime)]"
        >
          {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        {mobileNavOpen && (
          <div className="mt-2 flex flex-col gap-1 p-3 bg-cyber-charcoal/95 backdrop-blur-md border border-cyber-lime/30 rounded-cyber-lg min-w-[160px] shadow-2xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left px-3 py-2 font-cyber-body text-sm text-gray-300 hover:text-cyber-lime hover:bg-cyber-lime/10 rounded-cyber-md transition-all"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <motion.nav
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="fixed top-6 left-6 z-50 hidden lg:block"
      >
        <div className="flex flex-col gap-2 p-4 bg-cyber-charcoal/80 backdrop-blur-md border border-cyber-lime/20 rounded-cyber-lg">
          {navItems.map((item) => (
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
              © {new Date().getFullYear()} Sahil Goyal. Built with React, TypeScript, and Cyberpunk Aesthetics.
            </p>
            <p className="font-cyber-mono text-xs text-gray-600 mt-2">
              Designed & Developed with ⚡ in Haryana, India
            </p>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
