import { useEffect, useState } from 'react';
import { Wifi, WifiOff, Loader2 } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { motion, AnimatePresence } from 'motion/react';

export function ConnectionIndicator() {
  const { isOnline, wasOffline } = useOnlineStatus();
  const [isVisible, setIsVisible] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      // Show immediately when offline
      setIsVisible(true);
      setIsReconnecting(false);
    } else if (wasOffline) {
      // Show reconnecting state briefly
      setIsReconnecting(true);
      setIsVisible(true);

      // Hide after 2 seconds
      const timer = setTimeout(() => {
        setIsReconnecting(false);
        setIsVisible(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [isOnline, wasOffline]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed top-4 right-4 z-[9999] pointer-events-none"
        >
          <div
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full
              backdrop-blur-md border shadow-lg
              ${
                isOnline
                  ? 'bg-green-500/90 border-green-400/50 text-white'
                  : 'bg-red-500/90 border-red-400/50 text-white'
              }
            `}
          >
            {isOnline ? (
              isReconnecting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm font-medium">Reconnecting...</span>
                </>
              ) : (
                <>
                  <Wifi className="w-4 h-4" />
                  <span className="text-sm font-medium">Connected</span>
                </>
              )
            ) : (
              <>
                <WifiOff className="w-4 h-4 animate-pulse" />
                <span className="text-sm font-medium">Offline</span>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
