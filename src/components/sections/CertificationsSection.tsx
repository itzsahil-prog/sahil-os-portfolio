import { motion } from 'motion/react';
import { useState, useMemo } from 'react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { CyberCard, CyberCardHover } from '../ui/CyberCard';
import { CyberH2, CyberText } from '../ui/CyberText';
import { CyberBadge } from '../ui/CyberBadge';
import { CyberInput } from '../ui/CyberInput';
import { staggerContainer, staggerItem } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';
import { Award, Calendar, Building2, Search } from 'lucide-react';
import { debounce } from '../../utils/performance';

export function CertificationsSection() {
  const { certifications } = usePortfolioStore();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  // Debounce search to avoid filtering on every keystroke
  const debouncedSetSearchTerm = useMemo(
    () => debounce((value: string) => setDebouncedSearchTerm(value), 300),
    []
  );

  const filteredCertifications = certifications.filter(cert =>
    cert.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    cert.issuer.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
  );

  const getCertBadgeVariant = (issuer: string) => {
    if (issuer.includes('Microsoft') || issuer.includes('Google')) return 'success';
    if (issuer.includes('LinkedIn') || issuer.includes('Coursera')) return 'info';
    if (issuer.includes('Udemy') || issuer.includes('Forage')) return 'warning';
    return 'default';
  };

  return (
    <section id="certifications" className="relative min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <CyberH2 glow="lime" className="mb-4">
            CERTIFICATIONS & ACHIEVEMENTS
          </CyberH2>
          <CyberText variant="body" className="text-gray-400 max-w-2xl mx-auto">
            Professional certifications across AI, Cloud, Data Analytics, and Web Development
          </CyberText>
          <div className="mt-6">
            <CyberBadge variant="success" glow pulse>
              {certifications.length} Certifications Earned
            </CyberBadge>
          </div>
        </motion.div>
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-md mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <CyberInput
              variant="neon"
              placeholder="Search certifications..."
              value={searchTerm}
              onChange={(e) => {
                const value = e.target.value;
                setSearchTerm(value);
                debouncedSetSearchTerm(value);
              }}
              className="pl-12"
            />
          </div>
        </motion.div>
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCertifications.map((cert, index) => {
            const badgeVariant = getCertBadgeVariant(cert.issuer);
            
            return (
              <motion.div
                key={index}
                variants={prefersReducedMotion ? undefined : staggerItem}
              >
                <CyberCardHover
                  variant="default"
                  className="p-6 h-full"
                  hoverScale={1.02}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-cyber-dark border border-cyber-lime/20 rounded-cyber-md">
                      <Award className="text-cyber-lime" size={24} />
                    </div>
                    <CyberBadge variant={badgeVariant} size="sm">
                      {cert.date}
                    </CyberBadge>
                  </div>
                  <h3 className="text-lg font-cyber-heading font-bold text-white mb-3 leading-tight">
                    {cert.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 size={14} className="text-cyber-blue" />
                    <span className="font-cyber-body text-sm text-cyber-blue">
                      {cert.issuer}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-gray-400" />
                    <span className="font-cyber-mono text-xs text-gray-400">
                      Issued: {cert.date}
                    </span>
                  </div>
                  {cert.credentialUrl && (
                    <div className="mt-4 pt-4 border-t border-cyber-gray">
                      <button
                        onClick={() => window.open(cert.credentialUrl, '_blank')}
                        className="text-sm font-cyber-mono text-cyber-lime hover:text-cyber-blue transition-colors"
                      >
                        View Credential →
                      </button>
                    </div>
                  )}
                </CyberCardHover>
              </motion.div>
            );
          })}
        </motion.div>
        {filteredCertifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <CyberText variant="body" className="text-gray-400">
              No certifications found matching "{searchTerm}"
            </CyberText>
          </motion.div>
        )}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <CyberCard variant="default" className="p-4 text-center">
            <div className="text-2xl font-cyber-heading font-black text-cyber-lime mb-1">
              5+
            </div>
            <div className="font-cyber-body text-xs text-gray-400">
              AI & Machine Learning
            </div>
          </CyberCard>
          
          <CyberCard variant="default" className="p-4 text-center">
            <div className="text-2xl font-cyber-heading font-black text-cyber-blue mb-1">
              3+
            </div>
            <div className="font-cyber-body text-xs text-gray-400">
              Cloud & Cybersecurity
            </div>
          </CyberCard>
          
          <CyberCard variant="default" className="p-4 text-center">
            <div className="text-2xl font-cyber-heading font-black text-cyber-magenta mb-1">
              2+
            </div>
            <div className="font-cyber-body text-xs text-gray-400">
              Data Analytics
            </div>
          </CyberCard>
          
          <CyberCard variant="default" className="p-4 text-center">
            <div className="text-2xl font-cyber-heading font-black text-cyber-cyan mb-1">
              3+
            </div>
            <div className="font-cyber-body text-xs text-gray-400">
              Web Development
            </div>
          </CyberCard>
        </motion.div>
      </div>
    </section>
  );
}
