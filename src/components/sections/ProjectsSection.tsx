/**
 * ProjectsSection Component
 * Interactive project showcase with detail modals
 */

import { motion } from 'motion/react';
import { useState } from 'react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { CyberCard, CyberCardHover } from '../ui/CyberCard';
import { CyberH2, CyberText } from '../ui/CyberText';
import { CyberBadge } from '../ui/CyberBadge';
import { CyberButton } from '../ui/CyberButton';
import { CyberModal } from '../ui/CyberModal';
import { staggerContainer, staggerItem } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';
import { Code2, ExternalLink, Github, Zap, Database, Server } from 'lucide-react';
import type { Project } from '../../store/portfolioStore';

export function ProjectsSection() {
  const { projects } = usePortfolioStore();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getProjectIcon = (tech: string) => {
    if (tech.includes('React') || tech.includes('Next')) return Code2;
    if (tech.includes('MongoDB') || tech.includes('Database')) return Database;
    if (tech.includes('Node') || tech.includes('Express')) return Server;
    return Zap;
  };

  const getProjectBadgeVariant = (index: number) => {
    const variants = ['success', 'warning', 'info', 'default'] as const;
    return variants[index % variants.length];
  };

  return (
    <section id="projects" className="relative min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <CyberH2 glow="magenta" className="mb-4">
            FEATURED PROJECTS
          </CyberH2>
          <CyberText variant="body" className="text-gray-400 max-w-2xl mx-auto">
            Innovative solutions built with modern technologies - from AI-powered tools to full-stack platforms
          </CyberText>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <CyberBadge variant="success" glow>
              {projects.length} Projects
            </CyberBadge>
            <CyberBadge variant="info">
              Full-Stack Development
            </CyberBadge>
            <CyberBadge variant="warning">
              AI & Machine Learning
            </CyberBadge>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => {
            const Icon = getProjectIcon(project.tech);
            const badgeVariant = getProjectBadgeVariant(index);
            
            return (
              <motion.div
                key={index}
                variants={prefersReducedMotion ? undefined : staggerItem}
              >
                <CyberCardHover
                  variant="default"
                  className="p-6 h-full flex flex-col cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                  hoverScale={1.03}
                >
                  {/* Project Icon/Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-cyber-dark border border-cyber-lime/20 rounded-cyber-md">
                      <Icon className="text-cyber-lime" size={28} />
                    </div>
                    <CyberBadge variant={badgeVariant} size="sm">
                      {index === 0 ? 'Latest' : 'Featured'}
                    </CyberBadge>
                  </div>

                  {/* Project Name */}
                  <h3 className="text-xl font-cyber-heading font-bold text-white mb-2">
                    {project.name}
                  </h3>

                  {/* Description */}
                  <CyberText 
                    variant="caption" 
                    className="text-gray-400 mb-4 flex-1 line-clamp-3"
                  >
                    {project.desc}
                  </CyberText>

                  {/* Tech Stack */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.split(',').slice(0, 3).map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs font-cyber-mono bg-cyber-lime/10 text-cyber-lime border border-cyber-lime/30 rounded-cyber-sm"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                      {project.tech.split(',').length > 3 && (
                        <span className="px-2 py-1 text-xs font-cyber-mono text-gray-500">
                          +{project.tech.split(',').length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Hint */}
                  <div className="flex items-center gap-2 text-sm text-cyber-lime font-cyber-mono">
                    <span>View Details</span>
                    <ExternalLink size={14} />
                  </div>
                </CyberCardHover>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <CyberText variant="body" className="text-gray-400 mb-6">
            Want to see more? Check out my GitHub profile for additional projects
          </CyberText>
          <CyberButton
            variant="secondary"
            glow
            onClick={() => window.open('https://github.com/itzsahil-prog', '_blank')}
          >
            <Github className="inline mr-2" size={20} />
            View GitHub Profile
          </CyberButton>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <CyberModal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.name}
          size="lg"
        >
          <div className="space-y-6">
            {/* Description */}
            <div>
              <h4 className="text-lg font-cyber-heading font-bold text-cyber-lime mb-3">
                About This Project
              </h4>
              <CyberText variant="body" className="text-gray-300">
                {selectedProject.desc}
              </CyberText>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-lg font-cyber-heading font-bold text-cyber-blue mb-3">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.split(',').map((tech, i) => (
                  <CyberBadge key={i} variant="info">
                    {tech.trim()}
                  </CyberBadge>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-cyber-lime/20">
              {selectedProject.link && selectedProject.link !== '#' && (
                <CyberButton
                  variant="primary"
                  glow
                  onClick={() => window.open(
                    selectedProject.link.startsWith('http') 
                      ? selectedProject.link 
                      : `https://${selectedProject.link}`,
                    '_blank'
                  )}
                >
                  <ExternalLink className="inline mr-2" size={16} />
                  View Project
                </CyberButton>
              )}
              <CyberButton
                variant="secondary"
                onClick={() => window.open('https://github.com/itzsahil-prog', '_blank')}
              >
                <Github className="inline mr-2" size={16} />
                View on GitHub
              </CyberButton>
            </div>
          </div>
        </CyberModal>
      )}
    </section>
  );
}
