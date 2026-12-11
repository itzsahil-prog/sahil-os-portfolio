import { useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { useOSStore } from '../store/osStore';
import { usePortfolioStore } from '../store/portfolioStore';
import { TopBar } from '../components/os/TopBar';
import { Desktop } from '../components/os/Desktop';
import { DesktopIntro } from '../components/os/DesktopIntro';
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
import { MatrixRain } from '../components/effects/MatrixRain';
import { Scanlines } from '../components/ui/Scanlines';
import { useKeyboardShortcuts } from '../lib/keyboardShortcuts';

const TerminalApp = lazy(() => import('../components/apps/TerminalApp').then(m => ({ default: m.TerminalApp })));
const SearchApp = lazy(() => import('../components/apps/SearchApp').then(m => ({ default: m.SearchApp })));
const StreamApp = lazy(() => import('../components/apps/StreamApp').then(m => ({ default: m.StreamApp })));
const ResumeApp = lazy(() => import('../components/apps/ResumeApp').then(m => ({ default: m.ResumeApp })));
const ContactApp = lazy(() => import('../components/apps/ContactApp').then(m => ({ default: m.ContactApp })));
const BrowserApp = lazy(() => import('../components/apps/BrowserApp').then(m => ({ default: m.BrowserApp })));
const CalculatorApp = lazy(() => import('../components/apps/CalculatorApp').then(m => ({ default: m.CalculatorApp })));
const FeedbackApp = lazy(() => import('../components/apps/FeedbackApp').then(m => ({ default: m.FeedbackApp })));
const AboutApp = lazy(() => import('../components/apps/AboutApp').then(m => ({ default: m.AboutApp })));
const ClockApp = lazy(() => import('../components/apps/ClockApp').then(m => ({ default: m.ClockApp })));
const CalendarApp = lazy(() => import('../components/apps/CalendarApp').then(m => ({ default: m.CalendarApp })));
const SettingsApp = lazy(() => import('../components/apps/SettingsApp').then(m => ({ default: m.SettingsApp })));
const GithubApp = lazy(() => import('../components/apps/GithubApp').then(m => ({ default: m.GithubApp })));
const AdminApp = lazy(() => import('../components/apps/AdminApp').then(m => ({ default: m.AdminApp })));
const AITaskManagerApp = lazy(() => import('../components/apps/AITaskManagerApp').then(m => ({ default: m.AITaskManagerApp })));
const ExperienceCertificationsApp = lazy(() => import('../components/apps/ExperienceCertificationsApp').then(m => ({ default: m.ExperienceCertificationsApp })));
const LinkedinApp = lazy(() => import('../components/apps/LinkedinApp').then(m => ({ default: m.LinkedinApp })));
const WhatsAppApp = lazy(() => import('../components/apps/WhatsAppApp').then(m => ({ default: m.WhatsAppApp })));
const WeatherApp = lazy(() => import('../components/apps/WeatherApp').then(m => ({ default: m.WeatherApp })));
const MapsApp = lazy(() => import('../components/apps/MapsApp').then(m => ({ default: m.MapsApp })));
const MusicPlayerApp = lazy(() => import('../components/apps/MusicPlayerApp').then(m => ({ default: m.MusicPlayerApp })));
const NotesApp = lazy(() => import('../components/apps/NotesApp').then(m => ({ default: m.NotesApp })));
const AIChatbotApp = lazy(() => import('../components/apps/AIChatbotApp').then(m => ({ default: m.AIChatbotApp })));
const BlogApp = lazy(() => import('../components/apps/BlogApp').then(m => ({ default: m.BlogApp })));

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
  const [showDesktopIntro, setShowDesktopIntro] = useState(true);
  const [enableScanlines, setEnableScanlines] = useState(true);
  const [enableMatrixRain, setEnableMatrixRain] = useState(false);

  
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
      key: 'm',
      description: 'Toggle matrix rain',
      callback: () => setEnableMatrixRain(prev => !prev),
    },
    {
      key: 'l',
      description: 'Toggle scanlines',
      callback: () => setEnableScanlines(prev => !prev),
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

  
  

  
  useEffect(() => {
    if (!autoChangeWallpaper || wallpapers.length <= 1 || !useDynamicBackground) return;

    const intervalId = setInterval(() => {
      setCurrentWallpaperIndex((currentWallpaperIndex + 1) % wallpapers.length);
    }, wallpaperIntervalMinutes * 60 * 1000);

    return () => clearInterval(intervalId);
  }, [autoChangeWallpaper, wallpaperIntervalMinutes, wallpapers.length, currentWallpaperIndex, setCurrentWallpaperIndex, useDynamicBackground]);

  const currentWallpaper = wallpapers[currentWallpaperIndex] || 'https://picsum.photos/seed/macos/1920/1080?blur=2';

  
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
      id: 'toggle-matrix',
      title: 'Toggle Matrix Rain',
      description: 'Enable/disable Matrix-style falling characters',
      icon: Activity,
      action: () => setEnableMatrixRain(prev => !prev),
      keywords: ['matrix', 'rain', 'effect', 'cyberpunk'],
    },
    {
      id: 'toggle-scanlines',
      title: 'Toggle Scanlines',
      description: 'Enable/disable CRT scanline effect',
      icon: Zap,
      action: () => setEnableScanlines(prev => !prev),
      keywords: ['scanlines', 'crt', 'effect'],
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
    <>
      <Helmet>
        <title>SAHIL OS Desktop - Interactive Portfolio Experience | Sahil Goyal</title>
        <meta name="description" content="Experience the full SAHIL OS desktop with 24+ interactive applications including terminal, AI chatbot, music player, and more. Drag windows, use voice commands, and explore a unique cyberpunk development portfolio." />
      </Helmet>
      <div 
        ref={constraintsRef}
        className="relative w-screen h-screen overflow-hidden bg-black select-none"
      >
      {/* Scanlines overlay - CRT effect */}
      {enableScanlines && <Scanlines opacity={0.03} speed={8} />}
      
      {/* Matrix rain background effect */}
      {enableMatrixRain && (
        <MatrixRain 
          opacity={0.12}
          color="#39FF14"
          fontSize={16}
          speed={1}
          density={0.95}
        />
      )}
      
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
        {showDesktopIntro && (
          <DesktopIntro onMinimize={() => setShowDesktopIntro(false)} />
        )}
        
        <AnimatePresence mode="sync">
          {windows.map((window) => {
            const AppComponent = APPS[window.appId as keyof typeof APPS];
            if (!AppComponent) return null;
            
            return (
              <Window key={window.id} window={window} constraintsRef={constraintsRef}>
                <Suspense fallback={
                  <div className="flex items-center justify-center h-full">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full"
                    />
                  </div>
                }>
                  <AppComponent />
                </Suspense>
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
    </>
  );
}
