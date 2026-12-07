import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, X } from 'lucide-react';
import { FPSMonitor } from '../../utils/performance';

interface PerformanceMonitorProps {
  show?: boolean;
  onClose?: () => void;
}

export function PerformanceMonitor({ show = false, onClose }: PerformanceMonitorProps) {
  const [fps, setFps] = useState(60);
  const [memory, setMemory] = useState<number | null>(null);
  const [fpsMonitor] = useState(() => new FPSMonitor());

  useEffect(() => {
    if (!show) return;

    const interval = setInterval(() => {
      setFps(fpsMonitor.getFPS());

      // Get memory usage if available
      if ('memory' in performance && (performance as any).memory) {
        const memoryInfo = (performance as any).memory;
        const usedMB = Math.round(memoryInfo.usedJSHeapSize / 1024 / 1024);
        setMemory(usedMB);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [show, fpsMonitor]);

  if (!show) return null;

  const fpsColor = fps >= 55 ? 'text-green-400' : fps >= 30 ? 'text-yellow-400' : 'text-red-400';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="fixed top-20 right-6 z-[9999] glass-morphism-strong backdrop-blur-2xl px-4 py-3 rounded-xl border border-white/20 shadow-2xl min-w-[200px]"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-purple-400" />
            <span className="text-white text-sm font-semibold">Performance</span>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1 hover:bg-white/10 rounded transition-colors"
            >
              <X className="w-3 h-3 text-white/60" />
            </button>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-white/60 text-xs">FPS</span>
            <span className={`text-sm font-mono font-bold ${fpsColor}`}>
              {fps}
            </span>
          </div>

          {memory !== null && (
            <div className="flex justify-between items-center">
              <span className="text-white/60 text-xs">Memory</span>
              <span className="text-white text-sm font-mono">
                {memory} MB
              </span>
            </div>
          )}

          {/* FPS Graph */}
          <div className="h-8 bg-black/30 rounded flex items-end gap-0.5 px-1">
            {Array.from({ length: 20 }).map((_, i) => {
              const height = Math.min((fps / 60) * 100, 100);
              return (
                <motion.div
                  key={i}
                  className={`flex-1 rounded-t ${
                    fps >= 55 ? 'bg-green-400' : fps >= 30 ? 'bg-yellow-400' : 'bg-red-400'
                  }`}
                  style={{ height: `${height}%` }}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.1 }}
                />
              );
            })}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
