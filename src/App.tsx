import { useEffect, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { useOSStore } from './store/osStore';
import { BootScreen } from './components/os/BootScreen';
import { LoginScreen } from './components/os/LoginScreen';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Toast } from './components/ui/Toast';
import { ConnectionIndicator } from './components/ui/ConnectionIndicator';

// Lazy load heavy route components
const PortfolioLanding = lazy(() => import('./pages/PortfolioLanding').then(m => ({ default: m.PortfolioLanding })));
const DesktopOS = lazy(() => import('./pages/DesktopOS').then(m => ({ default: m.DesktopOS })));

type AppMode = 'landing' | 'desktop';

export default function App() {
  const { isBooting, isLoggedIn, theme } = useOSStore();
  
  
  const [mode, setMode] = useState<AppMode>('landing');

  useEffect(() => {
    
    document.body.className = theme;
  }, [theme]);

  
  const handleLaunchDesktop = () => {
    setMode('desktop');
  };

  
  const handleBackToLanding = () => {
    setMode('landing');
  };

  const isLandingMode = !isBooting && isLoggedIn && mode === 'landing';

  return (
    <ErrorBoundary>
      <div
        className={
          isLandingMode
            ? 'relative min-h-screen w-full overflow-x-hidden bg-black'
            : 'relative w-screen h-screen overflow-hidden bg-black select-none'
        }
      >
        {isBooting ? (
          <BootScreen />
        ) : !isLoggedIn ? (
          <LoginScreen />
        ) : (
          <Suspense 
            fallback={
              <div className="w-full h-screen flex items-center justify-center bg-black">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full"
                />
              </div>
            }
          >
            <AnimatePresence mode="wait">
              {mode === 'landing' ? (
                <motion.div
                  key="landing"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="w-full min-h-screen"
                >
                  <PortfolioLanding onLaunchDesktop={handleLaunchDesktop} />
                </motion.div>
              ) : (
                <motion.div
                  key="desktop"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full"
                >
                  <DesktopOS onBackToLanding={handleBackToLanding} />
                </motion.div>
              )}
            </AnimatePresence>
          </Suspense>
        )}
        <ConnectionIndicator />
        <Toast />
        <Analytics />
      </div>
    </ErrorBoundary>
  );
}
