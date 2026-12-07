import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Image } from 'lucide-react';

interface BackgroundIndicatorProps {
  isDynamic: boolean;
  backgroundType: string;
  show: boolean;
}

export function BackgroundIndicator({ isDynamic, backgroundType, show }: BackgroundIndicatorProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-24 right-6 z-[9999] glass-morphism-strong backdrop-blur-2xl px-4 py-2 rounded-xl border border-white/20 shadow-2xl"
        >
          <div className="flex items-center gap-2 text-white text-sm">
            {isDynamic ? (
              <Sparkles className="w-4 h-4 text-purple-400" />
            ) : (
              <Image className="w-4 h-4 text-blue-400" />
            )}
            <span className="font-medium">
              {isDynamic ? `Dynamic: ${backgroundType}` : 'Static Wallpaper'}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
