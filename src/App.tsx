import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useOSStore } from './store/osStore';
import { BootScreen } from './components/os/BootScreen';
import { LoginScreen } from './components/os/LoginScreen';
import { PortfolioLanding } from './pages/PortfolioLanding';
import { DesktopOS } from './pages/DesktopOS';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Toast } from './components/ui/Toast';

type AppMode = 'landing' | 'desktop';

export default function App() {
  const { isBooting, isLoggedIn, theme } = useOSStore();
  
  // App mode: 'landing' (default) or 'desktop' (OS experience)
  const [mode, setMode] = useState<AppMode>('landing');


  useEffect(() => {
    // Apply theme to body
    document.body.className = theme;
  }, [theme]);

  // Handler to switch to desktop OS mode
  const handleLaunchDesktop = () => {
    setMode('desktop');
  };

  // Handler to return to landing page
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
        )}
        <Toast />
      </div>
    </ErrorBoundary>
  );
}



