import { motion } from 'motion/react';
import { useOSStore } from '../../store/osStore';
import { 
  Terminal, 
  Search, 
  Play, 
  FileText, 
  Mail, 
  Globe, 
  Calculator, 
  MessageSquare, 
  User,
  Clock,
  Calendar,
  Settings,
  Github,
  Shield,
  Activity,
  Award,
  Bot,
  BookOpen,
  Cloud,
  MapPin,
  Music,
  FileEdit,
} from 'lucide-react';
import { useState } from 'react';

const APP_ICONS = {
  terminal: Terminal,
  search: Search,
  stream: Play,
  resume: FileText,
  contact: Mail,
  browser: Globe,
  calculator: Calculator,
  feedback: MessageSquare,
  about: User,
  clock: Clock,
  calendar: Calendar,
  settings: Settings,
  github: Github,
  admin: Shield,
  aitaskmanager: Activity,
  excerts: Award,
  aichat: Bot,
  blog: BookOpen,
  weather: Cloud,
  maps: MapPin,
  music: Music,
  notes: FileEdit,
};

export function CyberNavPill() {
  const { windows, activeWindowId, openWindow } = useOSStore();
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  // Define pinned apps
  const pinnedApps = [
    { id: 'terminal', name: 'Terminal' },
    { id: 'search', name: 'Search' },
    { id: 'stream', name: 'Projects' },
    { id: 'resume', name: 'Resume' },
    { id: 'contact', name: 'Contact' },
    { id: 'about', name: 'About' },
    { id: 'feedback', name: 'Feedback' },
    { id: 'settings', name: 'Settings' },
  ];

  const allApps = [
    ...pinnedApps,
    { id: 'aichat', name: 'AI Chat' },
    { id: 'blog', name: 'Blog' },
    { id: 'weather', name: 'Weather' },
    { id: 'maps', name: 'Maps' },
    { id: 'music', name: 'Music' },
    { id: 'notes', name: 'Notes' },
    { id: 'browser', name: 'Browser' },
    { id: 'calculator', name: 'Calculator' },
    { id: 'clock', name: 'Clock' },
    { id: 'calendar', name: 'Calendar' },
    { id: 'github', name: 'GitHub' },
    { id: 'aitaskmanager', name: 'Task Manager' },
    { id: 'excerts', name: 'Credentials' },
  ];

  const displayApps = showAll ? allApps : pinnedApps;

  const handleAppClick = (appId: string, appName: string) => {
    const existingWindow = windows.find(w => w.appId === appId);
    if (existingWindow) {
      // Window exists, focus it (this will restore if minimized)
      const { focusWindow } = useOSStore.getState();
      focusWindow(existingWindow.id);
    } else {
      openWindow(appId as any, appName);
    }
  };

  const isAppOpen = (appId: string) => windows.some(w => w.appId === appId && !w.isMinimized);
  const isAppActive = (appId: string) => {
    return windows.some(w => w.appId === appId && !w.isMinimized && w.id === activeWindowId);
  };

  return (
    <>
      {/* Mobile: Hamburger menu button */}
      <motion.button
        className="fixed bottom-6 right-6 z-50 cyber-glass rounded-full p-4 md:hidden border border-cyber-lime/30"
        onClick={() => setShowAll(!showAll)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={showAll ? { rotate: 90 } : { rotate: 0 }}
        >
          <Terminal className="w-6 h-6 text-cyber-lime" />
        </motion.div>
      </motion.button>

      {/* Navigation pill */}
      <motion.div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 cyber-glass rounded-full px-3 py-2 md:px-4 md:py-3 border border-cyber-lime/20 shadow-[0_0_20px_rgba(57,255,20,0.1)]"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="flex items-center gap-1 md:gap-2">
          {displayApps.map((app) => {
            const Icon = APP_ICONS[app.id as keyof typeof APP_ICONS] || Terminal;
            const isOpen = isAppOpen(app.id);
            const isActive = isAppActive(app.id);

            return (
              <motion.button
                key={app.id}
                className="relative group"
                onClick={() => handleAppClick(app.id, app.name)}
                onMouseEnter={() => setHoveredApp(app.id)}
                onMouseLeave={() => setHoveredApp(null)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <div
                  className={`
                    p-2 md:p-3 rounded-full transition-all duration-200
                    ${isActive 
                      ? 'bg-cyber-lime/20 shadow-[0_0_15px_rgba(57,255,20,0.4)]' 
                      : isOpen
                      ? 'bg-cyber-blue/10'
                      : 'bg-transparent hover:bg-cyber-lime/10'
                    }
                  `}
                >
                  <Icon
                    className={`
                      w-4 h-4 md:w-5 md:h-5 transition-colors
                      ${isActive 
                        ? 'text-cyber-lime' 
                        : isOpen
                        ? 'text-cyber-blue'
                        : 'text-gray-400 group-hover:text-cyber-lime'
                      }
                    `}
                  />
                </div>

                {/* Open indicator dot */}
                {isOpen && (
                  <motion.div
                    className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                      isActive ? 'bg-cyber-lime shadow-[0_0_6px_rgba(57,255,20,0.8)]' : 'bg-cyber-blue'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  />
                )}

                {/* Tooltip on hover */}
                {hoveredApp === app.id && (
                  <motion.div
                    className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5 cyber-glass rounded-lg border border-cyber-lime/30"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.15 }}
                  >
                    <span className="text-xs font-cyber-mono text-cyber-lime">
                      {app.name}
                    </span>
                  </motion.div>
                )}
              </motion.button>
            );
          })}

          {/* Show more/less toggle for desktop */}
          {allApps.length > 8 && (
            <motion.button
              className="hidden md:block p-2 md:p-3 rounded-full bg-cyber-lime/10 hover:bg-cyber-lime/20 transition-colors ml-1"
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: showAll ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-xs text-cyber-lime">•••</span>
              </motion.div>
            </motion.button>
          )}
        </div>
      </motion.div>
    </>
  );
}
