import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useOSStore } from '../../store/osStore';
import { usePortfolioStore } from '../../store/portfolioStore';
import { Terminal, Search, PlaySquare, FileText, Mail, Globe, Calculator, StickyNote, User, Clock, Calendar, Settings, Linkedin, Github, MessageCircle, Award } from 'lucide-react';
import { cn } from '../../lib/utils';
import { systemSounds } from '../../lib/sounds';
import { useEffect, useRef } from 'react';

const APP_ICONS = {
  about: { icon: User, color: 'bg-blue-600' },
  linkedin: { icon: Linkedin, color: 'bg-[#0a66c2]' },
  github: { icon: Github, color: 'bg-gray-800' },
  whatsapp: { icon: MessageCircle, color: 'bg-green-500' },
  stream: { icon: PlaySquare, color: 'bg-red-500' },
  search: { icon: Search, color: 'bg-blue-500' },
  terminal: { icon: Terminal, color: 'bg-gray-800' },
  excerts: { icon: Award, color: 'bg-purple-600' },
  resume: { icon: FileText, color: 'bg-yellow-500' },
  contact: { icon: Mail, color: 'bg-purple-500' },
  browser: { icon: Globe, color: 'bg-blue-400' },
  calculator: { icon: Calculator, color: 'bg-orange-500' },
  feedback: { icon: StickyNote, color: 'bg-yellow-300' },
  clock: { icon: Clock, color: 'bg-black' },
  calendar: { icon: Calendar, color: 'bg-white text-red-500' },
  settings: { icon: Settings, color: 'bg-gray-600' },
};

export function Taskbar() {
  const { windows, activeWindowId, focusWindow, minimizeWindow, openWindow } = useOSStore();
  const { contact, systemAppsConfig } = usePortfolioStore();
  const taskbarRef = useRef<HTMLDivElement>(null);
  
  // 3D tilt effect for taskbar
  const mouseX = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 25, stiffness: 150 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-3, 3]);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!taskbarRef.current) return;
      
      const rect = taskbarRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const x = (e.clientX - centerX) / (rect.width / 2);
      
      mouseX.set(x);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
    };

    const element = taskbarRef.current;
    if (element) {
      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [mouseX]);

  const handleAppClick = (appId: keyof typeof APP_ICONS, title: string) => {
    systemSounds.playClick();
    if (appId === 'linkedin') {
      window.open(contact.linkedin, '_blank');
      return;
    } else if (appId === 'github') {
      window.open(contact.github, '_blank');
      return;
    } else if (appId === 'whatsapp') {
      window.open(contact.whatsapp, '_blank');
      return;
    }

    const win = windows.find(w => w.appId === appId);
    if (win) {
      if (win.id === activeWindowId && !win.isMinimized) {
        minimizeWindow(win.id);
      } else {
        focusWindow(win.id);
      }
    } else {
      openWindow(appId as any, title);
    }
  };

  const visibleApps = Object.entries(APP_ICONS).map(([appId, data]) => {
    const config = systemAppsConfig?.[appId];
    return {
      appId,
      ...data,
      title: config?.title || appId.charAt(0).toUpperCase() + appId.slice(1),
      enabled: config ? config.enabled : true,
      iconEmoji: config?.iconEmoji,
      iconUrl: config?.iconUrl,
    };
  }).filter(app => app.enabled);

  return (
    <motion.div 
      ref={taskbarRef}
      className="absolute bottom-4 left-1/2 -translate-x-1/2 h-16 glass-morphism-strong backdrop-blur-3xl border border-white/30 rounded-2xl flex items-center px-3 gap-2 z-[9000] shadow-[0_8px_32px_rgba(0,0,0,0.5),0_0_1px_rgba(255,255,255,0.2),inset_0_1px_0_rgba(255,255,255,0.15)] max-w-[95vw] overflow-x-auto overflow-y-visible scrollbar-hide transition-smooth hover:shadow-[0_8px_48px_rgba(0,0,0,0.6),0_0_1px_rgba(255,255,255,0.3),inset_0_1px_0_rgba(255,255,255,0.2)]"
      style={{
        perspective: '1500px',
        transformStyle: 'preserve-3d',
        rotateY,
      }}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {visibleApps.map(({ appId, icon: Icon, color, title, iconEmoji, iconUrl }) => {
        const win = windows.find(w => w.appId === appId);
        const isActive = win?.id === activeWindowId && !win?.isMinimized;
        const isOpen = !!win;

        return (
          <div key={appId} className="relative group flex flex-col items-center flex-shrink-0">
            {/* Enhanced Tooltip */}
            <div className="absolute -top-14 px-3 py-2 glass-morphism-strong backdrop-blur-2xl text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/20 shadow-2xl z-50 scale-95 group-hover:scale-100">
              {title}
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white/10 backdrop-blur-2xl border-r border-b border-white/20 rotate-45" />
            </div>
            
            <motion.button
              whileHover={{ y: -10, scale: 1.25, z: 20 }}
              whileTap={{ scale: 0.9, z: -10 }}
              transition={{ type: "spring", stiffness: 500, damping: 20 }}
              onClick={() => handleAppClick(appId as keyof typeof APP_ICONS, title)}
              className={cn(
                "relative w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden text-xl select-none transition-all duration-300",
                iconUrl || iconEmoji ? "glass-morphism backdrop-blur-md border border-white/20" : color,
                isActive ? "ring-2 ring-white/60 shadow-[0_0_20px_rgba(255,255,255,0.3)]" : "",
                "hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
              )}
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              {iconUrl ? (
                <img src={iconUrl} alt={title} className="w-full h-full object-cover" />
              ) : iconEmoji ? (
                <span className="transform group-hover:scale-110 transition-transform duration-200">{iconEmoji}</span>
              ) : (
                <Icon className={cn("w-6 h-6", appId === 'calendar' ? 'text-red-500' : 'text-white', "transform group-hover:scale-110 transition-transform duration-200")} />
              )}
            </motion.button>
            
            {/* Enhanced Open Indicator */}
            {isOpen && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -bottom-1.5 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" 
              />
            )}
          </div>
        );
      })}
    </motion.div>
  );
}

