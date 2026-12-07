import { motion } from 'motion/react';
import { Mail, Github, Linkedin, ChevronRight, Sparkles, Code, Briefcase } from 'lucide-react';
import { portfolioData, getFeaturedProjects } from '../../data/portfolioData';
import { useOSStore } from '../../store/osStore';
import { CyberButton } from '../ui/CyberButton';
import { CyberBadge } from '../ui/CyberBadge';

interface DesktopIntroProps {
  onMinimize?: () => void;
}

export function DesktopIntro({ onMinimize }: DesktopIntroProps) {
  const { openWindow } = useOSStore();
  const featured = getFeaturedProjects();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-20 left-6 right-6 md:left-auto md:right-6 md:w-[420px] z-30 pointer-events-auto"
    >
      <div className="glass-morphism-strong backdrop-blur-2xl border border-white/20 rounded-2xl p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            className="relative"
          >
            <img
              src={portfolioData.profile.profileImageUrl}
              alt={portfolioData.profile.name}
              className="w-16 h-16 rounded-full border-2 border-cyan-400 shadow-lg"
            />
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-1 rounded-full border-2 border-cyan-400"
            />
          </motion.div>

          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
              {portfolioData.profile.name}
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </motion.span>
            </h2>
            <p className="text-sm text-cyan-400 font-medium mb-2">
              {portfolioData.profile.title}
            </p>
            <CyberBadge variant="success" className="text-xs">
              {portfolioData.profile.availability}
            </CyberBadge>
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm text-gray-300 leading-relaxed mb-4 line-clamp-3">
          {portfolioData.profile.about.split('.')[0]}.
        </p>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-lg p-2 border border-purple-500/20">
            <div className="text-xl font-bold text-purple-400">{portfolioData.stats.totalProjects}</div>
            <div className="text-[10px] text-gray-400">Projects</div>
          </div>
          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg p-2 border border-blue-500/20">
            <div className="text-xl font-bold text-blue-400">{portfolioData.stats.totalInternships}</div>
            <div className="text-[10px] text-gray-400">Internships</div>
          </div>
          <div className="bg-gradient-to-br from-cyan-900/30 to-teal-900/30 rounded-lg p-2 border border-cyan-500/20">
            <div className="text-xl font-bold text-cyan-400">{portfolioData.stats.totalCertifications}</div>
            <div className="text-[10px] text-gray-400">Certificates</div>
          </div>
        </div>

        {/* Featured Projects */}
        <div className="mb-4">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Code className="w-3 h-3" />
            Featured Projects
          </h3>
          <div className="space-y-2">
            {featured.map((project, index) => (
              <motion.button
                key={project.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                onClick={() => window.open(project.link, '_blank')}
                className="w-full text-left p-2 rounded-lg bg-gray-800/50 border border-gray-700 hover:border-cyan-500 hover:bg-gray-800 transition-all group"
              >
                <div className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white group-hover:text-cyan-400 transition-colors truncate">
                      {project.name}
                    </div>
                    <div className="text-xs text-gray-400 truncate">
                      {project.tech.split(',').slice(0, 3).join(', ')}
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <CyberButton
            onClick={() => openWindow('about', 'About Me')}
            variant="primary"
            className="flex-1 gap-2 text-sm"
          >
            <Briefcase className="w-4 h-4" />
            View Profile
          </CyberButton>
          <CyberButton
            onClick={() => openWindow('contact', 'Contact')}
            variant="ghost"
            className="flex-1 gap-2 text-sm"
          >
            <Mail className="w-4 h-4" />
            Contact
          </CyberButton>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-3 mt-4 pt-4 border-t border-gray-700">
          <motion.a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-lg bg-gray-800 border border-gray-700 hover:border-white flex items-center justify-center text-white hover:text-cyan-400 transition-all"
          >
            <Github className="w-4 h-4" />
          </motion.a>
          <motion.a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-lg bg-gray-800 border border-gray-700 hover:border-[#0a66c2] flex items-center justify-center text-white hover:text-[#0a66c2] transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </motion.a>
          <motion.a
            href={`mailto:${portfolioData.contact.email}`}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-lg bg-gray-800 border border-gray-700 hover:border-purple-500 flex items-center justify-center text-white hover:text-purple-400 transition-all"
          >
            <Mail className="w-4 h-4" />
          </motion.a>
        </div>

        {/* Close button */}
        {onMinimize && (
          <button
            onClick={onMinimize}
            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gray-800/50 hover:bg-red-500/20 border border-gray-700 hover:border-red-500 flex items-center justify-center text-gray-400 hover:text-red-400 transition-all"
          >
            <span className="text-xs">×</span>
          </button>
        )}
      </div>
    </motion.div>
  );
}
