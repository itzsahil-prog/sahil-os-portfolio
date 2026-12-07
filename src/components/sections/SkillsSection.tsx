/**
 * SkillsSection Component  
 * Interactive skills display with proficiency indicators
 */

import { motion } from 'motion/react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { CyberCard } from '../ui/CyberCard';
import { CyberH2, CyberText } from '../ui/CyberText';
import { CyberProgress } from '../ui/CyberProgress';
import { CyberTooltip } from '../ui/CyberTooltip';
import { staggerContainer, staggerItem } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';
import { 
  Code2, 
  Layout, 
  Server, 
  Database,
  Cloud,
  BarChart3,
  Brain
} from 'lucide-react';

export function SkillsSection() {
  const { skills } = usePortfolioStore();
  const prefersReducedMotion = usePrefersReducedMotion();

  const categoryIcons = {
    'Languages': Code2,
    'Frontend': Layout,
    'Backend': Server,
    'Databases': Database,
    'Cloud & DevOps': Cloud,
    'Data & Analytics': BarChart3,
    'Concepts': Brain,
  };

  const categoryColors = {
    'Languages': 'lime',
    'Frontend': 'blue',
    'Backend': 'magenta',
    'Databases': 'cyan',
    'Cloud & DevOps': 'purple',
    'Data & Analytics': 'pink',
    'Concepts': 'lime',
  };

  return (
    <section id="skills" className="relative min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <CyberH2 glow="blue" className="mb-4">
            TECHNICAL SKILLS
          </CyberH2>
          <CyberText variant="body" className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive skill set across full-stack development, cloud technologies, and data analytics
          </CyberText>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((category, index) => {
            const Icon = categoryIcons[category.title as keyof typeof categoryIcons] || Code2;
            const color = categoryColors[category.title as keyof typeof categoryColors] || 'lime';
            const skillsList = category.skills.split(',').map(s => s.trim());
            
            return (
              <motion.div
                key={index}
                variants={prefersReducedMotion ? undefined : staggerItem}
              >
                <CyberCard 
                  variant="default" 
                  className="p-6 h-full border-t-4"
                  style={{ borderTopColor: `var(--cyber-${color})` }}
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <Icon 
                      className={`text-cyber-${color}`}
                      style={{ color: `var(--cyber-${color})` }}
                      size={28} 
                    />
                    <h3 className="text-lg font-cyber-heading font-bold text-white">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-2">
                    {skillsList.map((skill, skillIndex) => (
                      <CyberTooltip
                        key={skillIndex}
                        content={`${skill} - Used in multiple projects`}
                        position="top"
                      >
                        <div className="group">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-cyber-body text-sm text-gray-300 group-hover:text-white transition-colors">
                              {skill}
                            </span>
                          </div>
                          <div className="h-1 bg-cyber-dark rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: '85%' }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: skillIndex * 0.1 }}
                              className="h-full rounded-full"
                              style={{ 
                                background: `var(--cyber-${color})`,
                                boxShadow: `0 0 10px var(--cyber-${color})`
                              }}
                            />
                          </div>
                        </div>
                      </CyberTooltip>
                    ))}
                  </div>

                  {/* Skill Count */}
                  <div className="mt-4 pt-4 border-t border-cyber-gray">
                    <span className="font-cyber-mono text-xs text-gray-500">
                      {skillsList.length} skills in this category
                    </span>
                  </div>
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
          className="mt-12 text-center"
        >
          <CyberCard variant="neon" glow className="p-8 inline-block">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-cyber-heading font-black text-cyber-lime mb-2">
                  {skills.length}
                </div>
                <div className="font-cyber-body text-sm text-gray-400">
                  Categories
                </div>
              </div>
              <div>
                <div className="text-4xl font-cyber-heading font-black text-cyber-blue mb-2">
                  {skills.reduce((acc, cat) => acc + cat.skills.split(',').length, 0)}
                </div>
                <div className="font-cyber-body text-sm text-gray-400">
                  Total Skills
                </div>
              </div>
              <div>
                <div className="text-4xl font-cyber-heading font-black text-cyber-magenta mb-2">
                  85%+
                </div>
                <div className="font-cyber-body text-sm text-gray-400">
                  Proficiency
                </div>
              </div>
            </div>
          </CyberCard>
        </motion.div>
      </div>
    </section>
  );
}
