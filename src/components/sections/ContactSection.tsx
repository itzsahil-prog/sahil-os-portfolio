import { motion } from 'motion/react';
import { useState } from 'react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { CyberCard } from '../ui/CyberCard';
import { CyberH2, CyberText } from '../ui/CyberText';
import { CyberInput, CyberTextarea } from '../ui/CyberInput';
import { CyberButton } from '../ui/CyberButton';
import { CyberBadge } from '../ui/CyberBadge';
import { showToast } from '../ui/Toast';
import { usePrefersReducedMotion } from '../../lib/accessibility';
import { db } from '../../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { retryWithBackoff } from '../../lib/retry';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { withTimeout } from '../../lib/firebase-utils';
import { sanitizeText } from '../../lib/sanitize';
import { 
  Mail, 
  Linkedin, 
  Github, 
  MessageSquare,
  Phone,
  MapPin,
  Send,
  WifiOff
} from 'lucide-react';

export function ContactSection() {
  const { contact, profile } = usePortfolioStore();
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isOnline } = useOnlineStatus();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const getFirebaseErrorMessage = (error: any): string => {
    const code = error?.code;

    if (!isOnline) {
      return 'You are currently offline. Please check your connection.';
    }

    switch (code) {
      case 'permission-denied':
        return 'You do not have permission to send messages.';
      case 'unavailable':
        return 'Service is currently unavailable. Please try again.';
      case 'deadline-exceeded':
        return 'Request timed out. Please try again.';
      case 'resource-exhausted':
      case 'quota-exceeded':
        return 'Message quota exceeded. Please try again later.';
      default:
        return 'Failed to send message. Please try again or email directly.';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isOnline) {
      showToast('You are currently offline. Please check your connection.', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      await retryWithBackoff(
        async () => {
          await withTimeout(
            addDoc(collection(db, 'contact_messages'), {
              name: sanitizeText(formData.name.trim()),
              email: sanitizeText(formData.email.trim()),
              subject: 'Portfolio Landing Inquiry',
              message: sanitizeText(formData.message.trim()),
              createdAt: serverTimestamp(),
            }),
            10000
          );
        },
        {
          maxRetries: 3,
          baseDelay: 1000,
          onRetry: (attempt, error) => {
            console.log(`Retry attempt ${attempt} for contact:`, error.message);
          }
        }
      );
      
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      showToast('Message sent successfully!', 'success');
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error saving contact message:', error);
      showToast(getFirebaseErrorMessage(error), 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      link: `mailto:${contact.email}`,
      color: 'lime'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      link: contact.linkedin,
      color: 'blue'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@itzsahil-prog',
      link: contact.github,
      color: 'magenta'
    },
    {
      icon: MessageSquare,
      label: 'WhatsApp',
      value: contact.phone,
      link: contact.whatsapp,
      color: 'cyan'
    }
  ];

  return (
    <section id="contact" className="relative min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <CyberH2 glow="lime" className="mb-4">
            GET IN TOUCH
          </CyberH2>
          <CyberText variant="body" className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or want to discuss opportunities? Feel free to reach out!
          </CyberText>
          <div className="mt-6">
            <CyberBadge variant="success" glow pulse>
              Available for Opportunities
            </CyberBadge>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -50 }}
            whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <CyberCard variant="neon" glow className="p-8">
              <h3 className="text-2xl font-cyber-heading font-bold text-cyber-lime mb-6">
                Send a Message
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="text-6xl mb-4">✓</div>
                  <CyberText variant="h4" glow="lime" className="mb-2">
                    Message Sent!
                  </CyberText>
                  <CyberText variant="body" className="text-gray-400">
                    Thank you for reaching out. I'll get back to you soon!
                  </CyberText>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Offline Warning */}
                  {!isOnline && (
                    <div className="bg-yellow-50 text-yellow-800 p-4 rounded-lg flex items-start gap-3 border border-yellow-200">
                      <WifiOff className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">You are currently offline</p>
                        <p className="text-sm">Please check your connection to send messages.</p>
                      </div>
                    </div>
                  )}

                  <CyberInput
                    label="Your Name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    variant="neon"
                  />

                  <CyberInput
                    label="Email Address"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    variant="neon"
                  />

                  <CyberTextarea
                    label="Message"
                    placeholder="Tell me about your project or inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    variant="neon"
                  />

                  <CyberButton
                    type="submit"
                    variant="primary"
                    glow
                    fullWidth
                    disabled={isSubmitting || !isOnline}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full mr-2"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="inline mr-2" size={16} />
                        Send Message
                      </>
                    )}
                  </CyberButton>
                </form>
              )}
            </CyberCard>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 50 }}
            whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Location */}
            <CyberCard variant="default" className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="text-cyber-lime" size={24} />
                <h4 className="text-lg font-cyber-heading font-bold text-white">
                  Location
                </h4>
              </div>
              <CyberText variant="body" className="text-gray-300">
                {profile.location}
              </CyberText>
              <CyberText variant="caption" className="text-gray-500 mt-2">
                Available for remote opportunities worldwide
              </CyberText>
            </CyberCard>

            {/* Contact Methods */}
            <CyberCard variant="default" className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="text-cyber-blue" size={24} />
                <h4 className="text-lg font-cyber-heading font-bold text-white">
                  Contact Methods
                </h4>
              </div>
              <div className="space-y-4">
                {socialLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <motion.a
                      key={index}
                      href={link.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-cyber-md bg-cyber-dark border border-transparent hover:border-cyber-lime/30 transition-all group"
                      whileHover={prefersReducedMotion ? {} : { x: 5 }}
                    >
                      <Icon 
                        className={`text-cyber-${link.color} group-hover:text-cyber-lime transition-colors`}
                        style={{ color: `var(--cyber-${link.color})` }}
                        size={20} 
                      />
                      <div className="flex-1">
                        <div className="font-cyber-body text-sm text-gray-400">
                          {link.label}
                        </div>
                        <div className="font-cyber-mono text-sm text-white">
                          {link.value}
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </CyberCard>

            {/* Quick Stats */}
            <CyberCard variant="default" className="p-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-3xl font-cyber-heading font-black text-cyber-lime mb-1">
                    24h
                  </div>
                  <div className="font-cyber-body text-xs text-gray-400">
                    Response Time
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-cyber-heading font-black text-cyber-blue mb-1">
                    100%
                  </div>
                  <div className="font-cyber-body text-xs text-gray-400">
                    Client Satisfaction
                  </div>
                </div>
              </div>
            </CyberCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
