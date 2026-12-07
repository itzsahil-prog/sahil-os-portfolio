/**
 * DesktopOS Page
 * Full desktop operating system experience
 * Extracted from App.tsx for modular routing
 */

import { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useOSStore } from '../store/osStore';
import { usePortfolioStore } from '../store/portfolioStore';
import { TopBar } from '../components/os/TopBar';
import { Desktop } from '../components/os/Desktop';
import { CyberNavPill } from '../components/os/CyberNavPill';
import { Window } from '../components/os/Window';
import { CursorGlow } from '../components/effects/CursorGlow';
import { CyberGrid } from '../components/effects/CyberGrid';
import { BackgroundIndicator } from '../components/ui/BackgroundIndicator';
import { VoiceCommand } from '../components/interactive/VoiceCommand';
import { PerformanceMonitor } from '../components/ui/PerformanceMonitor';
import { CommandPalette } from '../components/ui/CommandPalette';
import { ShowcaseDemo } from '../components/demos/ShowcaseDemo';
import { DesignSystemDemo } from '../components/demos/DesignSystemDemo';
import { ParticleField } from '../components/effects/ParticleField';
import { useKeyboardShortcuts } from '../lib/keyboardShortcuts';

// App components
import { TerminalApp } from '../components/apps/TerminalApp';
import { SearchApp } from '../components/apps/SearchApp';
import { StreamApp } from '../components/apps/StreamApp';
import { ResumeApp } from '../components/apps/ResumeApp';
import { ContactApp } from '../components/apps/ContactApp';
import { BrowserApp } from '../components/apps/BrowserApp';
import { CalculatorApp } from '../components/apps/CalculatorApp';
import { FeedbackApp } from '../components/apps/FeedbackApp';
import { AboutApp } from '../components/apps/AboutApp';
import { ClockApp } from '../components/apps/ClockApp';
import { CalendarApp } from '../components/apps/CalendarApp';
import { SettingsApp } from '../components/apps/SettingsApp';
import { GithubApp } from '../components/apps/GithubApp';
import { AdminApp } from '../components/apps/AdminApp';
import { AITaskManagerApp } from '../components/apps/AITaskManagerApp';
import { ExperienceCertificationsApp } from '../components/apps/ExperienceCertificationsApp';
import { LinkedinApp } from '../components/apps/LinkedinApp';
import { WhatsAppApp } from '../components/apps/WhatsAppApp';
import { WeatherApp } from '../components/apps/WeatherApp';
import { MapsApp } from '../components/apps/MapsApp';
import { MusicPlayerApp } from '../components/apps/MusicPlayerApp';
import { NotesApp } from '../components/apps/NotesApp';
import { AIChatbotApp } from '../components/apps/AIChatbotApp';
import { BlogApp } from '../components/apps/BlogApp';

import { Sparkles, Zap, Activity } from 'lucide-react';
import { useState, useEffect } from 'react';

const APPS = {
  terminal: TerminalApp,
  search: SearchApp,
  stream: StreamApp,
  resume: ResumeApp,
  contact: ContactApp,
  browser: BrowserApp,
  calculator: CalculatorApp,
  feedback: FeedbackApp,
  about: AboutApp,
  clock: ClockApp,
  calendar: CalendarApp,
  settings: SettingsApp,
  github: GithubApp,
  admin: AdminApp,
  aitaskmanager: AITaskManagerApp,
  excerts: ExperienceCertificationsApp,
  linkedin: LinkedinApp,
  whatsapp: WhatsAppApp,
  weather: WeatherApp,
  maps: MapsApp,
  music: MusicPlayerApp,
  notes: NotesApp,
  aichat: AIChatbotApp,
  blog: BlogApp,
};

interface DesktopOSProps {
  onBackToLanding?: () => void;
}

export function DesktopOS({ onBackToLanding }: DesktopOSProps) {
  const { windows } = useOSStore();
  const { wallpapers, currentWallpaperIndex, autoChangeWallpaper, wallpaperIntervalMinutes, setCurrentWallpaperIndex } = usePortfolioStore();
  const constraintsRef = useRef<HTMLDivElement>(null);
  
  const [useDynamicBackground, setUseDynamicBackground] = useState(true);
  const [backgroundType, setBackgroundType] = useState<'mesh' | 'wave' | 'colorshift' | 'aurora' | 'hybrid'>('hybrid');
  const [showIndicator, setShowIndicator] = useState(false);
  const [showPerformance, setShowPerformance] = useState(false);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [showShowcase, setShowShowcase] = useState(false);
  const [showDesignSystem, setShowDesignSystem] = useState(false);
  const [enableParticles, setEnableParticles] = useState(false);

  // Register keyboard shortcuts using our centralized system
  useKeyboardShortcuts([
    {
      key: 'k',
      ctrlKey: true,
      description: 'Open command palette',
      callback: () => setShowCommandPalette(prev => !prev),
    },
    {
      key: 'b',
      description: 'Toggle background mode',
      callback: () => {
        setUseDynamicBackground(prev => !prev);
        setShowIndicator(true);
        setTimeout(() => setShowIndicator(false), 2000);
      },
    },
    {
      key: 'p',
      description: 'Toggle performance monitor',
      callback: () => setShowPerformance(prev => !prev),
    },
    {
      key: 's',
      description: 'Toggle showcase',
      callback: () => setShowShowcase(prev => !prev),
    },
    {
      key: 'd',
      description: 'Toggle design system',
      callback: () => setShowDesignSystem(prev => !prev),
    },
    {
      key: 't',
      description: 'Toggle particles',
      callback: () => setEnableParticles(prev => !prev),
    },
    {
      key: '1',
      description: 'Set mesh background',
      callback: () => {
        if (useDynamicBackground) {
          setBackgroundType('mesh');
          setShowIndicator(true);
          setTimeout(() => setShowIndicator(false), 2000);
        }
      },
    },
    {
      key: '2',
      description: 'Set wave background',
      callback: () => {
        if (useDynamicBackground) {
          setBackgroundType('wave');
          setShowIndicator(true);
          setTimeout(() => setShowIndicator(false), 2000);
        }
      },
    },
    {
      key: '3',
      description: 'Set colorshift background',
      callback: () => {
        if (useDynamicBackground) {
          setBackgroundType('colorshift');
          setShowIndicator(true);
          setTimeout(() => setShowIndicator(false), 2000);
        }
      },
    },
    {
      key: '4',
      description: 'Set aurora background',
      callback: () => {
        if (useDynamicBackground) {
          setBackgroundType('aurora');
          setShowIndicator(true);
          setTimeout(() => setShowIndicator(false), 2000);
        }
      },
    },
    {
      key: '5',
      description: 'Set hybrid background',
      callback: () => {
        if (useDynamicBackground) {
          setBackgroundType('hybrid');
          setShowIndicator(true);
          setTimeout(() => setShowIndicator(false), 2000);
        }
      },
    },
  ]);

  // Old keyboard shortcuts logic - can be removed
  /*
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette(prev => !prev);
        return;
      }
      if (e.key === 'b' || e.key === 'B') {
        setUseDynamicBackground(prev => !prev);
        setShowIndicator(true);
        setTimeout(() => setShowIndicator(false), 2000);
      }
      if (e.key >= '1' && e.key <= '5' && useDynamicBackground) {
        const types: Array<'mesh' | 'wave' | 'colorshift' | 'aurora' | 'hybrid'> = ['mesh', 'wave', 'colorshift', 'aurora', 'hybrid'];
        setBackgroundType(types[parseInt(e.key) - 1]);
        setShowIndicator(true);
        setTimeout(() => setShowIndicator(false), 2000);
      }
      if (e.key === 'p' || e.key === 'P') {
        setShowPerformance(prev => !prev);
      }
      if (e.key === 's' || e.key === 'S') {
        setShowShowcase(prev => !prev);
      }
      if (e.key === 'd' || e.key === 'D') {
        setShowDesignSystem(prev => !prev);
      }
      if (e.key === 't' || e.key === 'T') {
        setEnableParticles(prev => !prev);
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [useDynamicBackground]);
  */

  // Wallpaper auto-change
  useEffect(() => {
    if (!autoChangeWallpaper || wallpapers.length <= 1 || !useDynamicBackground) return;

    const intervalId = setInterval(() => {
      setCurrentWallpaperIndex((currentWallpaperIndex + 1) % wallpapers.length);
    }, wallpaperIntervalMinutes * 60 * 1000);

    return () => clearInterval(intervalId);
  }, [autoChangeWallpaper, wallpaperIntervalMinutes, wallpapers.length, currentWallpaperIndex, setCurrentWallpaperIndex, useDynamicBackground]);

  const currentWallpaper = wallpapers[currentWallpaperIndex] || 'https://picsum.photos/seed/macos/1920/1080?blur=2';

  // Command palette commands
  const commands = [
    {
      id: 'toggle-background',
      title: 'Toggle Background Mode',
      description: 'Switch between dynamic and static wallpapers',
      icon: Sparkles,
      action: () => setUseDynamicBackground(prev => !prev),
      keywords: ['background', 'wallpaper', 'dynamic'],
    },
    {
      id: 'toggle-performance',
      title: 'Toggle Performance Monitor',
      description: 'Show/hide FPS and memory usage',
      icon: Activity,
      action: () => setShowPerformance(prev => !prev),
      keywords: ['performance', 'fps', 'monitor'],
    },
    {
      id: 'toggle-showcase',
      title: 'Open Component Showcase',
      description: 'View interactive component demos',
      icon: Zap,
      action: () => setShowShowcase(true),
      keywords: ['showcase', 'demo', 'components'],
    },
    {
      id: 'toggle-particles',
      title: 'Toggle Particle Field',
      description: 'Enable/disable interactive particles',
      icon: Sparkles,
      action: () => setEnableParticles(prev => !prev),
      keywords: ['particles', 'effect'],
    },
    {
      id: 'toggle-design-system',
      title: 'Toggle Design System Demo',
      description: 'View SAHIL OS cyberpunk design system components',
      icon: Sparkles,
      action: () => setShowDesignSystem(prev => !prev),
      keywords: ['design', 'system', 'components', 'cyberpunk'],
    },
  ];

  return (
    <div 
      ref={constraintsRef}
      className="relative w-screen h-screen overflow-hidden bg-black select-none"
    >
      <CursorGlow />
      
      {enableParticles && (
        <ParticleField 
          count={40}
          connectionDistance={120}
          color="rgba(167, 139, 250, 0.4)"
        />
      )}
      
      {useDynamicBackground ? (
        <CyberGrid />
      ) : (
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentWallpaper}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
            style={{ backgroundImage: `url("${currentWallpaper}")` }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
            />
          </motion.div>
        </AnimatePresence>
      )}

      <motion.div 
        className="relative w-full h-full z-10 flex flex-col justify-between"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <TopBar onBackToLanding={onBackToLanding} />
        <Desktop />
        <AnimatePresence mode="sync">
          {windows.map((window) => {
            const AppComponent = APPS[window.appId as keyof typeof APPS];
            if (!AppComponent) return null;
            
            return (
              <Window key={window.id} window={window} constraintsRef={constraintsRef}>
                <AppComponent />
              </Window>
            );
          })}
        </AnimatePresence>

        <CyberNavPill />
        
        <BackgroundIndicator 
          isDynamic={useDynamicBackground} 
          backgroundType={backgroundType}
          show={showIndicator}
        />
        
        <PerformanceMonitor 
          show={showPerformance}
          onClose={() => setShowPerformance(false)}
        />
        
        <VoiceCommand 
          commands={{
            'show performance': () => setShowPerformance(true),
            'hide performance': () => setShowPerformance(false),
            'show showcase': () => setShowShowcase(true),
            'show design system': () => setShowDesignSystem(true),
            'toggle particles': () => setEnableParticles(prev => !prev),
          }}
        />
      </motion.div>
      
      <CommandPalette
        isOpen={showCommandPalette}
        onClose={() => setShowCommandPalette(false)}
        commands={commands}
      />
      
      {showShowcase && (
        <ShowcaseDemo onClose={() => setShowShowcase(false)} />
      )}
      
      {showDesignSystem && (
        <DesignSystemDemo onClose={() => setShowDesignSystem(false)} />
      )}
    </div>
  );
}
