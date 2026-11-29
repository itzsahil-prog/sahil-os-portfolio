import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useOSStore } from './store/osStore';
import { usePortfolioStore } from './store/portfolioStore';
import { BootScreen } from './components/os/BootScreen';
import { LoginScreen } from './components/os/LoginScreen';
import { TopBar } from './components/os/TopBar';
import { Desktop } from './components/os/Desktop';
import { CyberNavPill } from './components/os/CyberNavPill';
import { Window } from './components/os/Window';
import { CursorGlow } from './components/effects/CursorGlow';
import { CyberGrid } from './components/effects/CyberGrid';
import { DynamicBackground } from './components/effects/DynamicBackground';
import { BackgroundIndicator } from './components/ui/BackgroundIndicator';
import { VoiceCommand } from './components/interactive/VoiceCommand';
import { ThemeToggle } from './components/interactive/ThemeToggle';
import { PerformanceMonitor } from './components/ui/PerformanceMonitor';
import { CommandPalette } from './components/ui/CommandPalette';
import { ShowcaseDemo } from './components/demos/ShowcaseDemo';
import { DesignSystemDemo } from './components/demos/DesignSystemDemo';
import { ParticleField } from './components/effects/ParticleField';
import { TerminalApp } from './components/apps/TerminalApp';
import { SearchApp } from './components/apps/SearchApp';
import { StreamApp } from './components/apps/StreamApp';
import { ResumeApp } from './components/apps/ResumeApp';
import { ContactApp } from './components/apps/ContactApp';
import { BrowserApp } from './components/apps/BrowserApp';
import { CalculatorApp } from './components/apps/CalculatorApp';
import { FeedbackApp } from './components/apps/FeedbackApp';
import { AboutApp } from './components/apps/AboutApp';
import { ClockApp } from './components/apps/ClockApp';
import { CalendarApp } from './components/apps/CalendarApp';
import { SettingsApp } from './components/apps/SettingsApp';
import { GithubApp } from './components/apps/GithubApp';
import { AdminApp } from './components/apps/AdminApp';
import { AITaskManagerApp } from './components/apps/AITaskManagerApp';
import { ExperienceCertificationsApp } from './components/apps/ExperienceCertificationsApp';
import { Sparkles, Zap, Activity } from 'lucide-react';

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
};

export default function App() {
  const { isBooting, isLoggedIn, windows, theme } = useOSStore();
  const { wallpapers, currentWallpaperIndex, autoChangeWallpaper, wallpaperIntervalMinutes, setCurrentWallpaperIndex, lockScreenImage } = usePortfolioStore();
  const constraintsRef = useRef<HTMLDivElement>(null);
  
  // Toggle between dynamic and static backgrounds (default to dynamic)
  const [useDynamicBackground, setUseDynamicBackground] = useState(true);
  const [backgroundType, setBackgroundType] = useState<'mesh' | 'wave' | 'colorshift' | 'aurora' | 'hybrid'>('hybrid');
  const [showIndicator, setShowIndicator] = useState(false);
  const [showPerformance, setShowPerformance] = useState(false);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [showShowcase, setShowShowcase] = useState(false);
  const [showDesignSystem, setShowDesignSystem] = useState(false);
  const [enableParticles, setEnableParticles] = useState(false);

  useEffect(() => {
    // Apply theme to body
    document.body.className = theme;
  }, [theme]);
  
  // Keyboard shortcuts for background control and features
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Command Palette: Cmd/Ctrl + K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette(prev => !prev);
        return;
      }

      // Press 'B' to toggle between dynamic and static
      if (e.key === 'b' || e.key === 'B') {
        setUseDynamicBackground(prev => !prev);
        setShowIndicator(true);
        setTimeout(() => setShowIndicator(false), 2000);
      }
      // Press numbers 1-5 to switch background types
      if (e.key >= '1' && e.key <= '5' && useDynamicBackground) {
        const types: Array<'mesh' | 'wave' | 'colorshift' | 'aurora' | 'hybrid'> = ['mesh', 'wave', 'colorshift', 'aurora', 'hybrid'];
        setBackgroundType(types[parseInt(e.key) - 1]);
        setShowIndicator(true);
        setTimeout(() => setShowIndicator(false), 2000);
      }
      // Press 'P' to toggle performance monitor
      if (e.key === 'p' || e.key === 'P') {
        setShowPerformance(prev => !prev);
      }
      // Press 'S' to toggle showcase
      if (e.key === 's' || e.key === 'S') {
        setShowShowcase(prev => !prev);
      }
      // Press 'D' to toggle design system demo
      if (e.key === 'd' || e.key === 'D') {
        setShowDesignSystem(prev => !prev);
      }
      // Press 'T' to toggle particles
      if (e.key === 't' || e.key === 'T') {
        setEnableParticles(prev => !prev);
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [useDynamicBackground]);

  useEffect(() => {
    if (!autoChangeWallpaper || wallpapers.length <= 1 || !useDynamicBackground) return;

    const intervalId = setInterval(() => {
      setCurrentWallpaperIndex((currentWallpaperIndex + 1) % wallpapers.length);
    }, wallpaperIntervalMinutes * 60 * 1000);

    return () => clearInterval(intervalId);
  }, [autoChangeWallpaper, wallpaperIntervalMinutes, wallpapers.length, currentWallpaperIndex, setCurrentWallpaperIndex, useDynamicBackground]);

  const currentWallpaper = wallpapers[currentWallpaperIndex] || 'https://picsum.photos/seed/macos/1920/1080?blur=2';
  const displayWallpaper = isLoggedIn ? currentWallpaper : (lockScreenImage || 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?q=80&w=2000&auto=format&fit=crop');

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
      {/* Cursor glow effect for desktop */}
      {!isBooting && isLoggedIn && <CursorGlow />}
      
      {/* Optional Particle Field */}
      {enableParticles && isLoggedIn && (
        <ParticleField 
          count={40}
          connectionDistance={120}
          color="rgba(167, 139, 250, 0.4)"
        />
      )}
      
      {/* Dynamic or Static Background System */}
      {useDynamicBackground ? (
        // Cyberpunk animated grid background
        <CyberGrid />
      ) : (
        // Traditional static wallpaper with smooth transitions
        <AnimatePresence mode="popLayout">
          <motion.div
            key={displayWallpaper}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
            style={{ backgroundImage: `url("${displayWallpaper}")` }}
          >
            {/* Subtle overlay for depth */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
            />
          </motion.div>
        </AnimatePresence>
      )}

      {isBooting ? (
        <BootScreen />
      ) : !isLoggedIn ? (
        <LoginScreen />
      ) : (
        <motion.div 
          className="relative w-full h-full z-10 flex flex-col justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <TopBar />
          <Desktop />
          <CyberNavPill />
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
          
          {/* Windows with AnimatePresence for smooth enter/exit */}
          
          {/* Background mode indicator */}
          {isLoggedIn && (
            <BackgroundIndicator 
              isDynamic={useDynamicBackground} 
              backgroundType={backgroundType}
              show={showIndicator}
            />
          )}
          
          {/* Performance Monitor */}
          {isLoggedIn && (
            <PerformanceMonitor 
              show={showPerformance}
              onClose={() => setShowPerformance(false)}
            />
          )}
          
          {/* Voice Command (Optional) */}
          {isLoggedIn && (
            <VoiceCommand 
              commands={{
                'show performance': () => setShowPerformance(true),
                'hide performance': () => setShowPerformance(false),
                'show showcase': () => setShowShowcase(true),
                'show design system': () => setShowDesignSystem(true),
                'toggle particles': () => setEnableParticles(prev => !prev),
              }}
            />
          )}
        </motion.div>
      )}
      
      {/* Command Palette */}
      {isLoggedIn && (
        <CommandPalette
          isOpen={showCommandPalette}
          onClose={() => setShowCommandPalette(false)}
          commands={commands}
        />
      )}
      
      {/* Showcase Demo */}
      {isLoggedIn && showShowcase && (
        <ShowcaseDemo onClose={() => setShowShowcase(false)} />
      )}
      
      {/* Design System Demo */}
      {isLoggedIn && showDesignSystem && (
        <DesignSystemDemo onClose={() => setShowDesignSystem(false)} />
      )}
    </div>
  );
}



