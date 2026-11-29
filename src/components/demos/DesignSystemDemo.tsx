import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles } from 'lucide-react';
import { CyberCard } from '../ui/CyberCard';
import { CyberButton } from '../ui/CyberButton';
import { CyberText } from '../ui/CyberText';
import { CyberInput } from '../ui/CyberInput';
import { CyberContainer } from '../layout/CyberContainer';
import { CyberGridLayout } from '../layout/CyberGrid';

interface DesignSystemDemoProps {
  onClose: () => void;
}

export function DesignSystemDemo({ onClose }: DesignSystemDemoProps) {
  const [inputValue, setInputValue] = useState('');
  
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="w-full max-w-6xl max-h-[90vh] overflow-y-auto cyber-glass border border-cyber-lime/30 rounded-cyber-lg p-8"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-cyber-lime" />
              <CyberText variant="h1" glow="lime" className="text-cyber-3xl">
                SAHIL OS Design System
              </CyberText>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-cyber-md hover:bg-cyber-charcoal transition-colors"
            >
              <X className="w-6 h-6 text-cyber-lime" />
            </button>
          </div>

          <CyberContainer>
            {/* Typography Section */}
            <section className="mb-12">
              <CyberText variant="h2" glow="blue" className="mb-6">
                Typography System
              </CyberText>
              <div className="space-y-4">
                <CyberText variant="h1">Heading 1 - Cyber Display</CyberText>
                <CyberText variant="h2" glow="lime">Heading 2 with Lime Glow</CyberText>
                <CyberText variant="h3" glow="blue">Heading 3 with Blue Glow</CyberText>
                <CyberText variant="h4" glow="magenta">Heading 4 with Magenta Glow</CyberText>
                <CyberText variant="body">Body Text - Rajdhani Regular</CyberText>
                <CyberText variant="mono">Monospace Text - Share Tech Mono</CyberText>
              </div>
            </section>

            {/* Button Section */}
            <section className="mb-12">
              <CyberText variant="h2" glow="blue" className="mb-6">
                Button Variants
              </CyberText>
              <div className="flex flex-wrap gap-4">
                <CyberButton variant="primary">Primary Button</CyberButton>
                <CyberButton variant="secondary">Secondary Button</CyberButton>
                <CyberButton variant="ghost">Ghost Button</CyberButton>
                <CyberButton variant="danger">Danger Button</CyberButton>
                <CyberButton variant="primary" glow>Button with Glow</CyberButton>
              </div>
              
              <div className="flex flex-wrap gap-4 mt-4">
                <CyberButton variant="primary" size="sm">Small</CyberButton>
                <CyberButton variant="primary" size="md">Medium</CyberButton>
                <CyberButton variant="primary" size="lg">Large</CyberButton>
              </div>
            </section>

            {/* Card Section */}
            <section className="mb-12">
              <CyberText variant="h2" glow="blue" className="mb-6">
                Glassmorphism Cards
              </CyberText>
              <CyberGridLayout cols={{ base: 1, md: 2, lg: 3 }} gap={6}>
                <CyberCard variant="default">
                  <div className="p-6">
                    <CyberText variant="h3" className="mb-2">Default Card</CyberText>
                    <CyberText variant="body" className="text-gray-300">
                      Standard cyberpunk glassmorphism with subtle border
                    </CyberText>
                  </div>
                </CyberCard>

                <CyberCard variant="neon">
                  <div className="p-6">
                    <CyberText variant="h3" glow="lime" className="mb-2">Neon Card</CyberText>
                    <CyberText variant="body" className="text-gray-300">
                      Enhanced with neon lime border and glow effect
                    </CyberText>
                  </div>
                </CyberCard>

                <CyberCard variant="blue">
                  <div className="p-6">
                    <CyberText variant="h3" glow="blue" className="mb-2">Blue Card</CyberText>
                    <CyberText variant="body" className="text-gray-300">
                      Cyberpunk blue accent for information highlights
                    </CyberText>
                  </div>
                </CyberCard>

                <CyberCard variant="magenta">
                  <div className="p-6">
                    <CyberText variant="h3" glow="magenta" className="mb-2">Magenta Card</CyberText>
                    <CyberText variant="body" className="text-gray-300">
                      Vibrant magenta accent for creative content
                    </CyberText>
                  </div>
                </CyberCard>

                <CyberCard variant="danger">
                  <div className="p-6">
                    <CyberText variant="h3" glow="magenta" className="mb-2">Danger Card</CyberText>
                    <CyberText variant="body" className="text-gray-300">
                      Warning or error state with magenta theme
                    </CyberText>
                  </div>
                </CyberCard>

                <CyberCard variant="neon" glow>
                  <div className="p-6">
                    <CyberText variant="h3" glow="lime" glowStrong className="mb-2">Glow Card</CyberText>
                    <CyberText variant="body" className="text-gray-300">
                      Maximum neon intensity with strong glow
                    </CyberText>
                  </div>
                </CyberCard>
              </CyberGridLayout>
            </section>

            {/* Input Section */}
            <section className="mb-12">
              <CyberText variant="h2" glow="blue" className="mb-6">
                Form Components
              </CyberText>
              <div className="space-y-6 max-w-2xl">
                <CyberInput
                  label="Text Input"
                  placeholder="Enter your name..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                <CyberInput
                  label="Email Input"
                  type="email"
                  placeholder="your@email.com"
                />
                <CyberInput
                  label="With Error"
                  error="This field is required"
                  value=""
                />
              </div>
            </section>

            {/* Color Palette */}
            <section className="mb-12">
              <CyberText variant="h2" glow="blue" className="mb-6">
                Color Palette
              </CyberText>
              <CyberGridLayout cols={{ base: 2, md: 3, lg: 5 }} gap={4}>
                <div className="text-center">
                  <div className="w-full h-24 bg-cyber-lime rounded-cyber-md mb-2 shadow-[0_0_20px_rgba(57,255,20,0.5)]"></div>
                  <CyberText variant="mono" className="text-cyber-xs">cyber-lime</CyberText>
                  <CyberText variant="mono" className="text-cyber-xs text-gray-400">#39FF14</CyberText>
                </div>
                <div className="text-center">
                  <div className="w-full h-24 bg-cyber-blue rounded-cyber-md mb-2 shadow-[0_0_20px_rgba(0,212,255,0.5)]"></div>
                  <CyberText variant="mono" className="text-cyber-xs">cyber-blue</CyberText>
                  <CyberText variant="mono" className="text-cyber-xs text-gray-400">#00d4ff</CyberText>
                </div>
                <div className="text-center">
                  <div className="w-full h-24 bg-cyber-magenta rounded-cyber-md mb-2 shadow-[0_0_20px_rgba(255,0,255,0.5)]"></div>
                  <CyberText variant="mono" className="text-cyber-xs">cyber-magenta</CyberText>
                  <CyberText variant="mono" className="text-cyber-xs text-gray-400">#ff00ff</CyberText>
                </div>
                <div className="text-center">
                  <div className="w-full h-24 bg-cyber-purple rounded-cyber-md mb-2"></div>
                  <CyberText variant="mono" className="text-cyber-xs">cyber-purple</CyberText>
                  <CyberText variant="mono" className="text-cyber-xs text-gray-400">#9d00ff</CyberText>
                </div>
                <div className="text-center">
                  <div className="w-full h-24 bg-cyber-pink rounded-cyber-md mb-2"></div>
                  <CyberText variant="mono" className="text-cyber-xs">cyber-pink</CyberText>
                  <CyberText variant="mono" className="text-cyber-xs text-gray-400">#ff10f0</CyberText>
                </div>
              </CyberGridLayout>
            </section>

            {/* Accessibility Notice */}
            <section>
              <CyberCard variant="blue">
                <div className="p-6">
                  <CyberText variant="h3" glow="blue" className="mb-2">
                    Accessibility Features
                  </CyberText>
                  <CyberText variant="body" className="text-gray-300">
                    All components support prefers-reduced-motion. Animations are automatically disabled when users have motion sensitivity enabled in their system settings.
                  </CyberText>
                </div>
              </CyberCard>
            </section>
          </CyberContainer>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
