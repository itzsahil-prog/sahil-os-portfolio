/**
 * ExperienceSection Component
 * Interactive timeline view of work experience with real internship data
 */

import { motion } from 'motion/react';
import { useState } from 'react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { CyberCard } from '../ui/CyberCard';
import { CyberH2, CyberText } from '../ui/CyberText';
import { CyberBadge } from '../ui/CyberBadge';
import { staggerContainer, staggerItem } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

export function ExperienceSection() {
  const { experience } = usePortfolioStore();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="relative min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <CyberH2 glow="blue" className="mb-4">
            WORK EXPERIENCE
          </CyberH2>
          <CyberText variant="body" className="text-gray-400 max-w-2xl mx-auto">
            {experience.length} technical internships across full-stack development, frontend engineering, and data analytics
          </CyberText>
          <div className="mt-6">
            <CyberBadge variant="info" glow>
              {experience.length} Internships Completed
            </CyberBadge>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative space-y-6"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-lime via-cyber-blue to-cyber-magenta" />

          {experience.map((exp, index) => {
            const isExpanded = expandedIndex === index;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                variants={prefersReducedMotion ? undefined : staggerItem}
                className={`relative flex ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-start gap-8`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 -ml-2 rounded-full bg-cyber-lime border-4 border-cyber-dark shadow-[var(--glow-lime)] z-10" />

                {/* Spacer for desktop */}
                <div className="hidden md:block w-1/2" />

                {/* Content Card */}
                <CyberCard
                  variant={isExpanded ? "neon" : "default"}
                  glow={isExpanded}
                  className={`w-full md:w-1/2 p-6 ml-16 md:ml-0 cursor-pointer transition-all duration-300 ${
                    isExpanded ? 'scale-[1.02]' : 'hover:scale-[1.01]'
                  }`}
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <Briefcase 
                        className={isExpanded ? "text-cyber-lime" : "text-cyber-blue"} 
                        size={24} 
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-cyber-heading font-bold text-white mb-1">
                          {exp.role}
                        </h3>
                        <p className="font-cyber-body text-cyber-blue font-semibold">
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      className={`text-cyber-lime transition-transform ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                      size={20}
                    />
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar size={14} />
                      <span className="font-cyber-mono">{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <MapPin size={14} />
                      <span className="font-cyber-mono">Remote</span>
                    </div>
                  </div>

                  {/* Description - Expandable */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: isExpanded ? 'auto' : 0,
                      opacity: isExpanded ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 border-t border-cyber-lime/20">
                      <CyberText 
                        variant="body" 
                        className="text-gray-300 leading-relaxed whitespace-pre-line"
                      >
                        {exp.description}
                      </CyberText>
                    </div>
                  </motion.div>

                  {/* Expand Hint */}
                  {!isExpanded && (
                    <div className="mt-3 text-xs text-cyber-lime font-cyber-mono">
                      Click to expand ↓
                    </div>
                  )}
                </CyberCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <CyberCard variant="default" className="p-6 text-center">
            <div className="text-4xl font-cyber-heading font-black text-cyber-lime mb-2">
              6
            </div>
            <div className="font-cyber-body text-gray-400">
              Technical Internships
            </div>
          </CyberCard>
          
          <CyberCard variant="default" className="p-6 text-center">
            <div className="text-4xl font-cyber-heading font-black text-cyber-blue mb-2">
              5
            </div>
            <div className="font-cyber-body text-gray-400">
              Different Companies
            </div>
          </CyberCard>
          
          <CyberCard variant="default" className="p-6 text-center">
            <div className="text-4xl font-cyber-heading font-black text-cyber-magenta mb-2">
              1st
            </div>
            <div className="font-cyber-body text-gray-400">
              Year of B.Tech
            </div>
          </CyberCard>
        </motion.div>
      </div>
    </section>
  );
}
