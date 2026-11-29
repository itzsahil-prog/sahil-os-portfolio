import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FloatingCard } from '../effects/FloatingCard';
import { HoverCard3D } from '../effects/HoverCard3D';
import { Card3D } from '../effects/Card3D';
import { RippleEffect } from '../effects/RippleEffect';
import { MagneticButton } from '../interactive/MagneticButton';
import { X, Sparkles, Zap, Layers } from 'lucide-react';

interface ShowcaseDemoProps {
  onClose?: () => void;
}

export function ShowcaseDemo({ onClose }: ShowcaseDemoProps) {
  const [activeTab, setActiveTab] = useState<'3d' | 'effects' | 'interactive'>('3d');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10000] glass-morphism-strong backdrop-blur-3xl flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl h-[80vh] glass-morphism-strong rounded-3xl border border-white/20 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 h-16 glass-morphism border-b border-white/20 flex items-center justify-between px-6 z-10">
          <h2 className="text-white text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            Component Showcase
          </h2>
          <button
            onClick={onClose}
            className="glass-morphism-strong p-2 rounded-lg hover:bg-white/20 transition-all"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Tabs */}
        <div className="absolute top-20 left-0 right-0 flex gap-2 px-6 z-10">
          {[
            { id: '3d', label: '3D Effects', icon: Layers },
            { id: 'effects', label: 'Visual Effects', icon: Sparkles },
            { id: 'interactive', label: 'Interactive', icon: Zap },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`relative px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'text-white'
                    : 'text-white/50 hover:text-white/80'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4 inline mr-2" />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 glass-morphism-strong rounded-lg border border-white/30"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Content */}
        <div className="absolute top-36 left-0 right-0 bottom-0 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {activeTab === '3d' && (
              <motion.div
                key="3d"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {/* FloatingCard Demo */}
                <div>
                  <h3 className="text-white text-sm font-semibold mb-3">Floating Card</h3>
                  <FloatingCard className="w-full h-48">
                    <div className="w-full h-full glass-morphism rounded-2xl border border-white/20 p-6 flex flex-col justify-center items-center">
                      <Layers className="w-12 h-12 text-purple-400 mb-2" />
                      <p className="text-white text-sm text-center">Hover to see 3D tilt with dynamic shadows</p>
                    </div>
                  </FloatingCard>
                </div>

                {/* HoverCard3D Demo */}
                <div>
                  <h3 className="text-white text-sm font-semibold mb-3">Hover Card 3D</h3>
                  <HoverCard3D className="w-full h-48">
                    <div className="w-full h-full glass-morphism rounded-2xl border border-white/20 p-6 flex flex-col justify-center items-center">
                      <Sparkles className="w-12 h-12 text-blue-400 mb-2" />
                      <p className="text-white text-sm text-center">Advanced 3D with shine effect</p>
                    </div>
                  </HoverCard3D>
                </div>

                {/* Card3D Demo */}
                <div>
                  <h3 className="text-white text-sm font-semibold mb-3">Flip Card</h3>
                  <Card3D
                    className="w-full h-48"
                    backContent={
                      <div className="w-full h-full glass-morphism rounded-2xl border border-white/20 p-6 flex flex-col justify-center items-center bg-gradient-to-br from-pink-500/20 to-purple-500/20">
                        <p className="text-white text-sm text-center">🎉 Back Side!</p>
                      </div>
                    }
                  >
                    <div className="w-full h-full glass-morphism rounded-2xl border border-white/20 p-6 flex flex-col justify-center items-center">
                      <Zap className="w-12 h-12 text-yellow-400 mb-2" />
                      <p className="text-white text-sm text-center">Click to flip</p>
                    </div>
                  </Card3D>
                </div>
              </motion.div>
            )}

            {activeTab === 'effects' && (
              <motion.div
                key="effects"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div>
                  <h3 className="text-white text-sm font-semibold mb-3">Ripple Effect</h3>
                  <RippleEffect className="w-full h-64 glass-morphism rounded-2xl border border-white/20 flex items-center justify-center cursor-pointer">
                    <p className="text-white text-lg">Click anywhere!</p>
                  </RippleEffect>
                </div>

                <div>
                  <h3 className="text-white text-sm font-semibold mb-3">Gradient Morphing</h3>
                  <motion.div
                    className="w-full h-64 rounded-2xl"
                    animate={{
                      background: [
                        'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                        'linear-gradient(90deg, #f093fb 0%, #f5576c 100%)',
                        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                        'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
                      ],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                </div>
              </motion.div>
            )}

            {activeTab === 'interactive' && (
              <motion.div
                key="interactive"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col items-center justify-center h-full gap-8"
              >
                <div className="text-center">
                  <h3 className="text-white text-lg font-semibold mb-6">Magnetic Button</h3>
                  <p className="text-white/60 text-sm mb-8">Move your cursor near the button</p>
                  <MagneticButton
                    strength={0.5}
                    className="glass-morphism-strong px-8 py-4 rounded-full text-white font-semibold border border-white/30 shadow-xl"
                  >
                    Hover Near Me!
                  </MagneticButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
