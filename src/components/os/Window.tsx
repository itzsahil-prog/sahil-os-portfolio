import { motion, useDragControls, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Minus, Square, X, Home } from 'lucide-react';
import { useOSStore, WindowState } from '../../store/osStore';
import { ErrorBoundary } from '../ErrorBoundary';
import { cn } from '../../lib/utils';
import { RefObject, useEffect, useRef, memo, useCallback } from 'react';

interface WindowProps {
  window: WindowState;
  children: React.ReactNode;
  constraintsRef: RefObject<HTMLDivElement | null>;
}

export const Window = memo(function Window({ window, children, constraintsRef }: WindowProps) {
  const { closeWindow, minimizeWindow, maximizeWindow, focusWindow, activeWindowId } = useOSStore();
  const isActive = activeWindowId === window.id;
  const dragControls = useDragControls();
  const windowRef = useRef<HTMLDivElement>(null);
  
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2, -2]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2, 2]), springConfig);
  
  const handleClose = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    closeWindow(window.id);
  }, [window.id, closeWindow]);

  const handleMinimize = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    minimizeWindow(window.id);
  }, [window.id, minimizeWindow]);

  const handleMaximize = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    maximizeWindow(window.id);
  }, [window.id, maximizeWindow]);

  const handleFocus = useCallback(() => {
    focusWindow(window.id);
  }, [window.id, focusWindow]);
  
  useEffect(() => {
    if (window.isMaximized) return; 
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!windowRef.current) return;
      
      const rect = windowRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const x = (e.clientX - centerX) / (rect.width / 2);
      const y = (e.clientY - centerY) / (rect.height / 2);
      
      mouseX.set(x);
      mouseY.set(y);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    const element = windowRef.current;
    if (element) {
      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [window.isMaximized, mouseX, mouseY]);

  if (window.isMinimized) return null;

  const isMobile = typeof globalThis.window !== 'undefined' && globalThis.window.innerWidth < 768;
  const defaultWidth = isMobile ? Math.min(globalThis.window.innerWidth * 0.95, 400) : (window.size?.width || 800);
  const defaultHeight = isMobile ? globalThis.window.innerHeight * 0.75 : (window.size?.height || 600);

  return (
    <motion.div
      ref={windowRef}
      drag={!window.isMaximized}
      dragConstraints={constraintsRef}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        y: 0,
        ...(window.isMaximized ? {
          top: 0,
          left: 0,
          width: '100%',
          height: 'calc(100% - 28px)', 
          x: 0,
          y: 28 
        } : {
          width: defaultWidth,
          height: defaultHeight,
        })
      }}
      exit={{ opacity: 0, scale: 0.9, y: 30 }}
      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
      onMouseDown={handleFocus}
      style={{ 
        zIndex: window.zIndex,
        maxWidth: window.isMaximized ? '100%' : 'calc(100vw - 32px)',
        maxHeight: window.isMaximized ? 'calc(100vh - 28px)' : 'calc(100vh - 120px)',
        perspective: '1500px',
        transformStyle: 'preserve-3d',
        ...(window.isMaximized ? {} : {
          rotateX,
          rotateY,
        })
      }}
      className={cn(
        "absolute flex flex-col overflow-hidden rounded-2xl transition-smooth border",
        !window.isMaximized && "top-10 left-4 md:top-[10%] md:left-[10%]",
        isActive 
          ? "cyber-glass border-cyber-lime/30 shadow-[0_0_40px_rgba(57,255,20,0.3)]" 
          : "cyber-glass border-cyber-lime/10 shadow-[0_0_20px_rgba(0,0,0,0.5)] opacity-95"
      )}
    >
      <div 
        className={cn(
          "window-header h-12 flex items-center px-4 select-none relative border-b transition-smooth bg-cyber-charcoal",
          isActive 
            ? "border-cyber-lime/30" 
            : "border-cyber-lime/10"
        )}
        onPointerDown={(e) => dragControls.start(e)}
        onDoubleClick={handleMaximize}
      >
        <div className="flex items-center gap-2 absolute left-4">
          <button 
            onClick={handleClose}
            className="w-3.5 h-3.5 rounded-full bg-cyber-magenta/50 hover:bg-cyber-magenta flex items-center justify-center group border border-cyber-magenta/50 transition-all duration-200 hover:scale-110 hover:shadow-[0_0_10px_rgba(255,0,255,0.5)]"
          >
            <X className="w-2.5 h-2.5 text-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </button>
          <button 
            onClick={handleMinimize}
            className="w-3.5 h-3.5 rounded-full bg-cyber-blue/50 hover:bg-cyber-blue flex items-center justify-center group border border-cyber-blue/50 transition-all duration-200 hover:scale-110 hover:shadow-[0_0_10px_rgba(0,217,255,0.5)]"
          >
            <Minus className="w-2.5 h-2.5 text-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </button>
          <button 
            onClick={handleMaximize}
            className="w-3.5 h-3.5 rounded-full bg-cyber-lime/50 hover:bg-cyber-lime flex items-center justify-center group border border-cyber-lime/50 transition-all duration-200 hover:scale-110 hover:shadow-[0_0_10px_rgba(57,255,20,0.5)]"
          >
            <Square className="w-2 h-2 text-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </button>
        </div>
        <div className="flex-1 flex justify-center pointer-events-none">
          <span className="text-cyber-lime text-sm font-cyber-heading font-semibold tracking-tight">{window.title}</span>
        </div>
        <div className="absolute right-4 flex items-center">
          <button
            onClick={handleMinimize}
            className="flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-cyber-lime cyber-glass hover:bg-cyber-lime/10 px-3 py-1.5 rounded-lg transition-smooth hover:scale-105 active:scale-95 border border-cyber-lime/20 hover:border-cyber-lime/40"
            title="Back to Home"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-cyber-mono">Home</span>
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-hidden relative bg-black/50">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(57,255,20,0.03) 2px, rgba(57,255,20,0.03) 4px)'
        }} />
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </div>
    </motion.div>
  );
});
