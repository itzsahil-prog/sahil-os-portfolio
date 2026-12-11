import { useState, useEffect, useCallback, memo, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useOSStore } from '../../store/osStore';
import { usePortfolioStore } from '../../store/portfolioStore';
import { Terminal, Search, PlaySquare, FileText, Mail, Globe, Calculator, StickyNote, User, Clock, Calendar, Settings, Linkedin, Github, MessageCircle, Folder, X, Activity, Award, Cloud, MapPin, Music, FileEdit, Bot, BookOpen } from 'lucide-react';
import { cn } from '../../lib/utils';
import { systemSounds } from '../../lib/sounds';
import { FloatingParticles } from '../effects/FloatingParticles';

const DESKTOP_ICONS = [
  { id: 'about', title: 'About Me', icon: User, color: 'text-blue-500' },
  { id: 'aichat', title: 'AI Assistant', icon: Bot, color: 'text-purple-500' },
  { id: 'blog', title: 'Blog', icon: BookOpen, color: 'text-blue-400' },
  { id: 'linkedin', title: 'LinkedIn', icon: Linkedin, color: 'text-[#0a66c2]' },
  { id: 'github', title: 'GitHub', icon: Github, color: 'text-white' },
  { id: 'whatsapp', title: 'WhatsApp', icon: MessageCircle, color: 'text-green-500' },
  { id: 'weather', title: 'Weather', icon: Cloud, color: 'text-cyan-400' },
  { id: 'maps', title: 'Maps', icon: MapPin, color: 'text-blue-500' },
  { id: 'music', title: 'Music', icon: Music, color: 'text-purple-500' },
  { id: 'notes', title: 'Notes', icon: FileEdit, color: 'text-yellow-500' },
  { id: 'stream', title: 'Stream App', icon: PlaySquare, color: 'text-red-500' },
  { id: 'search', title: 'Search', icon: Search, color: 'text-blue-400' },
  { id: 'terminal', title: 'Terminal', icon: Terminal, color: 'text-green-400' },
  { id: 'excerts', title: 'Credentials', icon: Award, color: 'text-purple-400' },
  { id: 'resume', title: 'Resume', icon: FileText, color: 'text-yellow-400' },
  { id: 'contact', title: 'Contact', icon: Mail, color: 'text-purple-400' },
  { id: 'browser', title: 'Browser', icon: Globe, color: 'text-blue-300' },
  { id: 'calculator', title: 'Calculator', icon: Calculator, color: 'text-orange-400' },
  { id: 'feedback', title: 'Feedback', icon: StickyNote, color: 'text-yellow-200' },
  { id: 'clock', title: 'Clock', icon: Clock, color: 'text-white' },
  { id: 'calendar', title: 'Calendar', icon: Calendar, color: 'text-red-400' },
  { id: 'settings', title: 'Settings', icon: Settings, color: 'text-gray-400' },
  { id: 'aitaskmanager', title: 'Task Manager', icon: Activity, color: 'text-teal-400' },
];

export const Desktop = memo(function Desktop() {
  const { openWindow } = useOSStore();
  const { customApps, contact, systemAppsConfig } = usePortfolioStore();
  const [isMobile, setIsMobile] = useState(false);
  const [isAppDrawerOpen, setIsAppDrawerOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleOpen = useCallback((appId: string, title: string, url?: string) => {
    if (isAppDrawerOpen) setIsAppDrawerOpen(false);
    
    if (url) {
      window.open(url, '_blank');
    } else if (appId === 'linkedin') {
      window.open(contact.linkedin, '_blank');
    } else if (appId === 'github') {
      window.open(contact.github, '_blank');
    } else if (appId === 'whatsapp') {
      window.open(contact.whatsapp, '_blank');
    } else {
      openWindow(appId as any, title);
    }
  }, [isAppDrawerOpen, contact.linkedin, contact.github, contact.whatsapp, openWindow]);

  
  // Memoize computed arrays to avoid recalculation on every render
  const visibleSystemApps = useMemo(() => {
    return DESKTOP_ICONS.map(app => {
      const config = systemAppsConfig?.[app.id];
      return {
        ...app,
        title: config?.title || app.title,
        enabled: config ? config.enabled : true,
        iconEmoji: config?.iconEmoji,
        iconUrl: config?.iconUrl,
        order: config?.order ?? 999,
        isCustom: false
      };
    }).filter(app => app.enabled);
  }, [systemAppsConfig]);

  const allCustomApps = useMemo(() => {
    return customApps.map(app => ({
      ...app,
      isCustom: true,
      icon: Globe,
      color: 'text-white',
      iconEmoji: undefined,
      iconUrl: app.iconUrl,
      order: 999
    }));
  }, [customApps]);

  const allApps = useMemo(() => {
    return [...visibleSystemApps, ...allCustomApps].sort((a, b) => {
      const orderA = a.order ?? 999;
      const orderB = b.order ?? 999;
      if (orderA !== orderB) return orderA - orderB;
      return a.title.localeCompare(b.title);
    });
  }, [visibleSystemApps, allCustomApps]);
  
  const desktopApps = useMemo(() => {
    return isMobile ? allApps.slice(0, 3) : allApps;
  }, [isMobile, allApps]);

  const renderAppIcon = (app: any, index: number = 0) => {
    
    const parallaxX = !isMobile ? (index % 4) * 2 : 0;
    const parallaxY = !isMobile ? Math.floor(index / 4) * 2 : 0;

    return (
      <motion.div 
        key={app.id} 
        className="relative group"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 300,
          damping: 25,
          delay: index * 0.03
        }}
      >
        <motion.button
          drag={!isMobile}
          dragMomentum={false}
          dragElastic={0.1}
          whileHover={{ scale: 1.15, y: -8, rotateZ: 2 }}
          whileTap={{ scale: 0.9, rotateZ: -2 }}
          transition={{ 
            type: "spring", 
            stiffness: 400, 
            damping: 20,
          }}
          onClick={() => {
            systemSounds.playClick();
            if (isMobile) {
              handleOpen(app.id, app.title, app.url);
            }
          }}
          onDoubleClick={() => !isMobile && handleOpen(app.id, app.title, app.url)}
          className="w-16 sm:w-20 h-20 sm:h-24 flex flex-col items-center justify-start gap-1.5 sm:gap-2 rounded-xl hover:bg-white/10 transition-all duration-300 relative"
        >
          <motion.div
            className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/0 to-white/0"
            whileHover={{
              background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)",
            }}
            transition={{ duration: 0.3 }}
          />
          
          <motion.div 
            className="w-12 h-12 rounded-2xl glass-morphism backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(255,255,255,0.4),0_8px_24px_rgba(0,0,0,0.3)] transition-all duration-300 overflow-hidden text-2xl select-none group-hover:border-white/30 relative z-10"
            whileHover={{ 
              boxShadow: "0 0 25px rgba(255,255,255,0.5), 0 10px 30px rgba(0,0,0,0.4)",
            }}
          >
            {app.iconUrl ? (
              <motion.img 
                src={app.iconUrl} 
                alt={app.title} 
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.15, rotate: 3 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              />
            ) : app.iconEmoji ? (
              <motion.span 
                className="transform group-hover:scale-125 group-hover:rotate-6 transition-all duration-300 drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
                whileHover={{ 
                  scale: 1.3, 
                  rotate: 12,
                  textShadow: "0 0 10px rgba(255,255,255,0.5)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                {app.iconEmoji}
              </motion.span>
            ) : (
              <motion.div
                whileHover={{ scale: 1.3, rotate: 12 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                <app.icon className={`w-6 h-6 ${app.color} drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]`} />
              </motion.div>
            )}
          </motion.div>
          
          <motion.span 
            className="text-white text-[10px] sm:text-xs font-semibold text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] bg-black/30 backdrop-blur-sm rounded-md px-2 py-1 max-w-full truncate border border-white/10 group-hover:bg-black/40 transition-all duration-300 relative z-10"
            whileHover={{ 
              backgroundColor: "rgba(0,0,0,0.5)",
              scale: 1.05
            }}
          >
            {app.title}
          </motion.span>
        </motion.button>
        {!isMobile && (
          <motion.div 
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 glass-morphism-strong backdrop-blur-2xl text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 border border-white/20 shadow-2xl"
            initial={{ scale: 0.9, y: -5 }}
            whileHover={{ scale: 1, y: 0 }}
          >
            Open {app.title}
            <motion.div
              className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white/10 backdrop-blur-2xl border-l border-t border-white/20 rotate-45"
            />
          </motion.div>
        )}
      </motion.div>
    );
  };

  return (
    <>
      <FloatingParticles count={12} />
      
      <div className={cn(
        "absolute inset-0 pt-10 p-4 overflow-y-auto overflow-x-hidden",
        isMobile 
          ? "grid grid-cols-4 gap-x-2 gap-y-6 content-start justify-items-center max-w-md mx-auto mt-4" 
          : "grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-4 content-start justify-items-center"
      )}>
        {desktopApps.map((app, index) => renderAppIcon(app, index))}

        {isMobile && allApps.length > 3 && (
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 300,
              damping: 25,
              delay: desktopApps.length * 0.03
            }}
          >
            <motion.button
              whileHover={{ scale: 1.1, y: -6, rotate: 2 }}
              whileTap={{ scale: 0.9, rotate: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              onClick={() => setIsAppDrawerOpen(true)}
              className="w-16 sm:w-20 h-20 sm:h-24 flex flex-col items-center justify-start gap-1.5 sm:gap-2 rounded-xl hover:bg-white/10 transition-all duration-300"
            >
              <motion.div 
                className="w-12 h-12 rounded-2xl glass-morphism-strong backdrop-blur-xl border border-white/30 flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300"
                whileHover={{ 
                  boxShadow: "0 0 25px rgba(255,255,255,0.5), 0 10px 30px rgba(0,0,0,0.4)",
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <Folder className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>
              <span className="text-white text-[10px] sm:text-xs font-semibold text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] bg-black/30 backdrop-blur-sm rounded-md px-2 py-1 max-w-full truncate border border-white/10">
                All Apps
              </span>
            </motion.button>
          </motion.div>
        )}
      </div>
      <AnimatePresence>
        {isAppDrawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.1, duration: 0.5 }}
            className="absolute inset-0 z-[100] glass-morphism-strong backdrop-blur-3xl p-6 flex flex-col border border-white/20"
          >
            <div className="flex justify-between items-center mb-8">
              <motion.h2 
                className="text-2xl font-bold text-white tracking-tight"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                All Apps
              </motion.h2>
              <motion.button 
                onClick={() => setIsAppDrawerOpen(false)}
                className="p-2.5 glass-morphism hover:glass-morphism-strong rounded-xl text-white transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-lg"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 20 }}
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>
            
            <motion.div 
              className="flex-1 overflow-y-auto grid grid-cols-4 sm:grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-x-2 gap-y-6 sm:gap-6 content-start justify-items-center pb-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {allApps.map((app, index) => renderAppIcon(app, index))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});
