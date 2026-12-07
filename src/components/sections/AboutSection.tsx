/**
 * AboutSection Component
 * Professional about section with real data and interactive elements
 */

import { motion } from 'motion/react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { CyberCard, CyberCardHover } from '../ui/CyberCard';
import { CyberH2, CyberText } from '../ui/CyberText';
import { CyberBadge } from '../ui/CyberBadge';
import { staggerContainer, staggerItem } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';
import { 
  Code2, 
  Briefcase, 
  GraduationCap, 
  Award,
  MapPin,
  Calendar,
  Users,
  BookOpen
} from 'lucide-react';

export function AboutSection() {
  const { profile, education } = usePortfolioStore();
  const prefersReducedMotion = usePrefersReducedMotion();

  const highlights = [
    {
      icon: Briefcase,
      title: "6 Technical Internships",
      description: "Completed during first year of B.Tech",
      color: "lime"
    },
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "MERN Stack, Python, C Programming",
      color: "blue"
    },
    {
      icon: Users,
      title: "Live Coding Instructor",
      description: "Teaching Python & JavaScript to K-12 students",
      color: "magenta"
    },
    {
      icon: Award,
      title: "13+ Certifications",
      description: "AI, Cloud, Data Analytics, Web Development",
      color: "cyan"
    }
  ];

  const achievements = [
    "Completed 6 technical internships across full-stack development, frontend engineering and data analytics",
    "Recognised by CSED Incubation Cell, MMEC for entrepreneurial and technical contributions",
    "Published author of two literary pieces: The Night Being to Shine and Thoughts like Rainbow",
    "Built applications scoring 92-94/100 on Google PageSpeed and Lighthouse",
  ];

  return (
    <section id="about" className="relative min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <CyberH2 glow="lime" className="mb-4">
            ABOUT ME
          </CyberH2>
          <CyberText variant="body" className="text-gray-400 max-w-2xl mx-auto">
            {profile.headline}
          </CyberText>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Profile Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -50 }}
            whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <CyberCard variant="neon" glow className="p-6">
              <div className="flex flex-col items-center text-center">
                <motion.img
                  src={profile.profileImageUrl}
                  alt={profile.name}
                  className="w-32 h-32 rounded-full border-4 border-cyber-lime mb-4 shadow-[var(--glow-lime)]"
                  whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                <h3 className="text-2xl font-cyber-heading font-bold text-cyber-lime mb-2">
                  {profile.name}
                </h3>
                <div className="flex items-center gap-2 text-gray-400 mb-2">
                  <MapPin size={16} />
                  <span className="font-cyber-body">{profile.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 mb-4">
                  <Users size={16} />
                  <span className="font-cyber-body">{profile.connections} connections</span>
                </div>
                <CyberBadge variant="success" glow pulse>
                  Available for Opportunities
                </CyberBadge>
              </div>
            </CyberCard>

            {/* Education Card */}
            <CyberCard variant="default" className="p-6 mt-6">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="text-cyber-blue" size={24} />
                <h4 className="text-lg font-cyber-heading font-bold text-cyber-blue">
                  Education
                </h4>
              </div>
              {education.map((edu, index) => (
                <div key={index} className="space-y-2">
                  <p className="font-cyber-body font-semibold text-white">
                    {edu.degree}
                  </p>
                  <p className="font-cyber-body text-sm text-gray-400">
                    {edu.institution}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar size={14} />
                    <span className="font-cyber-mono">{edu.duration}</span>
                  </div>
                </div>
              ))}
            </CyberCard>
          </motion.div>

          {/* Bio and Highlights */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 50 }}
            whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Bio */}
            <CyberCard variant="default" className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="text-cyber-lime" size={24} />
                <h4 className="text-lg font-cyber-heading font-bold text-cyber-lime">
                  Professional Summary
                </h4>
              </div>
              <CyberText variant="body" className="text-gray-300 leading-relaxed">
                {profile.about}
              </CyberText>
            </CyberCard>

            {/* Highlights Grid */}
            <motion.div
              variants={prefersReducedMotion ? undefined : staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                const colorMap = {
                  lime: 'text-cyber-lime border-cyber-lime',
                  blue: 'text-cyber-blue border-cyber-blue',
                  magenta: 'text-cyber-magenta border-cyber-magenta',
                  cyan: 'text-cyber-cyan border-cyber-cyan',
                };
                
                return (
                  <motion.div
                    key={index}
                    variants={prefersReducedMotion ? undefined : staggerItem}
                  >
                    <CyberCardHover 
                      variant="default" 
                      className="p-4 h-full border-l-4"
                      style={{ borderLeftColor: `var(--cyber-${highlight.color})` }}
                    >
                      <div className="flex items-start gap-3">
                        <Icon className={colorMap[highlight.color as keyof typeof colorMap].split(' ')[0]} size={28} />
                        <div>
                          <h5 className="font-cyber-heading font-bold text-white mb-1">
                            {highlight.title}
                          </h5>
                          <p className="font-cyber-body text-sm text-gray-400">
                            {highlight.description}
                          </p>
                        </div>
                      </div>
                    </CyberCardHover>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Key Achievements */}
            <CyberCard variant="default" className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-cyber-magenta" size={24} />
                <h4 className="text-lg font-cyber-heading font-bold text-cyber-magenta">
                  Key Achievements
                </h4>
              </div>
              <ul className="space-y-3">
                {achievements.map((achievement, index) => (
                  <motion.li
                    key={index}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
                    whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3 font-cyber-body text-gray-300"
                  >
                    <span className="text-cyber-lime mt-1">▸</span>
                    <span>{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </CyberCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
