/**
 * Phase 1 Component Test
 * Verifies all cyberpunk design system components are working
 */

import { CyberCard, CyberCardHover, CyberCard3D } from '../components/ui/CyberCard';
import { CyberH1, CyberH2, CyberH3, CyberH4, CyberText, TypewriterText, GlitchText } from '../components/ui/CyberText';
import { CyberButton, CyberIconButton, CyberButtonLoading } from '../components/ui/CyberButton';
import { CyberInput, CyberTextarea, CyberSelect } from '../components/ui/CyberInput';
import { CyberGrid } from '../components/effects/CyberGrid';
import { CyberContainer } from '../components/layout/CyberContainer';
import { CyberGridLayout, CyberGrid2Col, CyberGrid3Col } from '../components/layout/CyberGrid';
import { usePrefersReducedMotion } from '../lib/accessibility';
import { Heart } from 'lucide-react';

export function Phase1ComponentTest() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="min-h-screen bg-cyber-black text-white relative">
      {/* Background Grid */}
      <CyberGrid />
      
      <div className="relative z-10 py-20">
        <CyberContainer>
          {/* Typography Section */}
          <section className="mb-20">
            <CyberH1 glow="lime" glowStrong className="mb-8">
              SAHIL OS Design System
            </CyberH1>
            
            <CyberH2 glow="blue" className="mb-4">
              Phase 1: Foundation Complete
            </CyberH2>
            
            <CyberH3 glow="magenta" className="mb-4">
              Cyberpunk Typography
            </CyberH3>
            
            <CyberH4 className="mb-4">
              Heading Level 4
            </CyberH4>
            
            <CyberText variant="body" className="mb-4">
              This is body text using Rajdhani font family. It's readable and has proper contrast.
            </CyberText>
            
            <CyberText variant="caption" className="mb-4 text-gray-400">
              Caption text for smaller details and annotations.
            </CyberText>
            
            <CyberText variant="mono" glow="lime" className="mb-4">
              $ Monospace text for code and terminal output
            </CyberText>
            
            <TypewriterText 
              text="console.log('Hello, SAHIL OS!');" 
              speed={30}
              glow="lime"
              className="mb-4 block"
            />
            
            <GlitchText text="GLITCH EFFECT" glow="magenta" />
          </section>

          {/* Cards Section */}
          <section className="mb-20">
            <CyberH2 glow="lime" className="mb-8">
              Glassmorphism Cards
            </CyberH2>
            
            <CyberGrid3Col>
              <CyberCard variant="default">
                <div className="p-6">
                  <h3 className="text-cyber-xl font-cyber-heading text-cyber-lime mb-2">
                    Default Card
                  </h3>
                  <p className="text-gray-300">
                    Basic glassmorphism with subtle border and backdrop blur.
                  </p>
                </div>
              </CyberCard>
              
              <CyberCard variant="neon" glow>
                <div className="p-6">
                  <h3 className="text-cyber-xl font-cyber-heading text-cyber-lime mb-2">
                    Neon Card
                  </h3>
                  <p className="text-gray-300">
                    Animated border pulse with strong glow effect.
                  </p>
                </div>
              </CyberCard>
              
              <CyberCard variant="blue" glow>
                <div className="p-6">
                  <h3 className="text-cyber-xl font-cyber-heading text-cyber-blue mb-2">
                    Blue Variant
                  </h3>
                  <p className="text-gray-300">
                    Electric blue theme with matching glow.
                  </p>
                </div>
              </CyberCard>
            </CyberGrid3Col>
            
            <div className="mt-8">
              <CyberH3 className="mb-4">Interactive Cards</CyberH3>
              
              <CyberGrid2Col>
                <CyberCardHover variant="magenta" glow hoverScale={1.03}>
                  <div className="p-6">
                    <h3 className="text-cyber-xl font-cyber-heading text-cyber-magenta mb-2">
                      Hover Card
                    </h3>
                    <p className="text-gray-300">
                      Hover to see scale and glow animation.
                    </p>
                  </div>
                </CyberCardHover>
                
                <CyberCard3D variant="neon" tiltIntensity={15}>
                  <div className="p-6">
                    <h3 className="text-cyber-xl font-cyber-heading text-cyber-lime mb-2">
                      3D Tilt Card
                    </h3>
                    <p className="text-gray-300">
                      Move mouse to see 3D tilt effect.
                    </p>
                  </div>
                </CyberCard3D>
              </CyberGrid2Col>
            </div>
          </section>

          {/* Buttons Section */}
          <section className="mb-20">
            <CyberH2 glow="blue" className="mb-8">
              Interactive Buttons
            </CyberH2>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <CyberButton variant="primary" glow>
                Primary Button
              </CyberButton>
              
              <CyberButton variant="secondary" glow>
                Secondary Button
              </CyberButton>
              
              <CyberButton variant="ghost">
                Ghost Button
              </CyberButton>
              
              <CyberButton variant="danger" glow>
                Danger Button
              </CyberButton>
            </div>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <CyberButton variant="primary" size="sm">
                Small
              </CyberButton>
              
              <CyberButton variant="primary" size="md">
                Medium
              </CyberButton>
              
              <CyberButton variant="primary" size="lg">
                Large
              </CyberButton>
            </div>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <CyberIconButton 
                variant="primary" 
                icon={<Heart size={20} />}
                aria-label="Like"
              />
              
              <CyberButtonLoading 
                variant="primary" 
                loading={true}
                loadingText="Processing..."
              >
                Submit
              </CyberButtonLoading>
              
              <CyberButton variant="primary" disabled>
                Disabled
              </CyberButton>
            </div>
          </section>

          {/* Form Inputs Section */}
          <section className="mb-20">
            <CyberH2 glow="magenta" className="mb-8">
              Form Components
            </CyberH2>
            
            <div className="max-w-2xl space-y-6">
              <CyberInput 
                label="Username"
                placeholder="Enter your username"
                helperText="Alphanumeric characters only"
              />
              
              <CyberInput 
                label="Email"
                type="email"
                placeholder="your@email.com"
                variant="neon"
              />
              
              <CyberInput 
                label="Password"
                type="password"
                error="Password must be at least 8 characters"
              />
              
              <CyberTextarea 
                label="Message"
                placeholder="Enter your message..."
                rows={5}
                variant="neon"
              />
              
              <CyberSelect 
                label="Choose Theme"
                options={[
                  { value: 'lime', label: 'Neon Lime' },
                  { value: 'blue', label: 'Electric Blue' },
                  { value: 'magenta', label: 'Cyber Magenta' },
                ]}
              />
            </div>
          </section>

          {/* Accessibility Status */}
          <section className="mb-20">
            <CyberH2 glow="lime" className="mb-8">
              Accessibility Features
            </CyberH2>
            
            <CyberCard variant="neon" glow>
              <div className="p-6">
                <h3 className="text-cyber-xl font-cyber-heading text-cyber-lime mb-4">
                  Reduced Motion Status
                </h3>
                <p className="text-cyber-lg font-cyber-mono">
                  {prefersReducedMotion ? (
                    <span className="text-cyber-blue">
                      ✓ Reduced motion is ENABLED - Animations are simplified
                    </span>
                  ) : (
                    <span className="text-cyber-magenta">
                      ✗ Reduced motion is DISABLED - Full animations active
                    </span>
                  )}
                </p>
                <p className="text-gray-300 mt-4">
                  All components respect prefers-reduced-motion media query for accessibility.
                </p>
              </div>
            </CyberCard>
          </section>

          {/* Design Tokens */}
          <section className="mb-20">
            <CyberH2 glow="blue" className="mb-8">
              Color Palette
            </CyberH2>
            
            <CyberGridLayout cols={{ base: 2, md: 3, lg: 6 }} gap={4}>
              <div className="cyber-glass p-4 rounded-cyber-md border border-cyber-lime">
                <div className="w-full h-16 bg-cyber-lime rounded mb-2"></div>
                <p className="font-cyber-mono text-cyber-xs text-center">Neon Lime</p>
              </div>
              
              <div className="cyber-glass p-4 rounded-cyber-md border border-cyber-blue">
                <div className="w-full h-16 bg-cyber-blue rounded mb-2"></div>
                <p className="font-cyber-mono text-cyber-xs text-center">Electric Blue</p>
              </div>
              
              <div className="cyber-glass p-4 rounded-cyber-md border border-cyber-magenta">
                <div className="w-full h-16 bg-cyber-magenta rounded mb-2"></div>
                <p className="font-cyber-mono text-cyber-xs text-center">Cyber Magenta</p>
              </div>
              
              <div className="cyber-glass p-4 rounded-cyber-md border border-cyber-purple">
                <div className="w-full h-16 bg-cyber-purple rounded mb-2"></div>
                <p className="font-cyber-mono text-cyber-xs text-center">Cyber Purple</p>
              </div>
              
              <div className="cyber-glass p-4 rounded-cyber-md border border-cyber-pink">
                <div className="w-full h-16 bg-cyber-pink rounded mb-2"></div>
                <p className="font-cyber-mono text-cyber-xs text-center">Cyber Pink</p>
              </div>
              
              <div className="cyber-glass p-4 rounded-cyber-md border border-cyber-cyan">
                <div className="w-full h-16 bg-cyber-cyan rounded mb-2"></div>
                <p className="font-cyber-mono text-cyber-xs text-center">Cyber Cyan</p>
              </div>
            </CyberGridLayout>
          </section>

          {/* Summary */}
          <section>
            <CyberCard variant="neon" glow>
              <div className="p-8 text-center">
                <CyberH2 glow="lime" className="mb-4">
                  Phase 1 Complete ✓
                </CyberH2>
                <CyberText variant="body" className="text-gray-300 mb-6">
                  All design system foundation components are implemented and functional.
                </CyberText>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
                  <div>
                    <p className="font-cyber-mono text-cyber-lime">✓ Design Tokens</p>
                  </div>
                  <div>
                    <p className="font-cyber-mono text-cyber-lime">✓ Typography</p>
                  </div>
                  <div>
                    <p className="font-cyber-mono text-cyber-lime">✓ Cards</p>
                  </div>
                  <div>
                    <p className="font-cyber-mono text-cyber-lime">✓ Buttons</p>
                  </div>
                  <div>
                    <p className="font-cyber-mono text-cyber-lime">✓ Inputs</p>
                  </div>
                  <div>
                    <p className="font-cyber-mono text-cyber-lime">✓ Grid System</p>
                  </div>
                  <div>
                    <p className="font-cyber-mono text-cyber-lime">✓ Animations</p>
                  </div>
                  <div>
                    <p className="font-cyber-mono text-cyber-lime">✓ Accessibility</p>
                  </div>
                </div>
              </div>
            </CyberCard>
          </section>
        </CyberContainer>
      </div>
    </div>
  );
}
