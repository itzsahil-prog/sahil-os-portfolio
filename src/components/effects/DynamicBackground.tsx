import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MeshGradient } from './MeshGradient';
import { WaveGradient } from './WaveGradient';
import { NoiseGradient } from './NoiseGradient';
import { ColorShift } from './ColorShift';
import { AuroraGradient } from './AuroraGradient';
import { GridPattern } from './GridPattern';

export type BackgroundType = 'mesh' | 'wave' | 'colorshift' | 'aurora' | 'static' | 'hybrid';
export type ColorScheme = 'default' | 'purple' | 'blue' | 'sunset' | 'ocean' | 'forest' | 'aurora';

interface DynamicBackgroundProps {
  type?: BackgroundType;
  colorScheme?: ColorScheme;
  staticWallpaper?: string;
  autoRotate?: boolean;
  rotateInterval?: number; // in seconds
  enableNoise?: boolean;
  enableGrid?: boolean;
  className?: string;
}

export function DynamicBackground({
  type = 'hybrid',
  colorScheme = 'default',
  staticWallpaper,
  autoRotate = false,
  rotateInterval = 30,
  enableNoise = true,
  enableGrid = false,
  className = ''
}: DynamicBackgroundProps) {
  const [currentType, setCurrentType] = useState<BackgroundType>(type);
  const [currentScheme, setCurrentScheme] = useState<ColorScheme>(colorScheme);

  useEffect(() => {
    if (!autoRotate || type !== 'hybrid') return;

    const types: BackgroundType[] = ['mesh', 'wave', 'colorshift', 'aurora'];
    const schemes: ColorScheme[] = ['default', 'purple', 'blue', 'sunset', 'ocean', 'forest', 'aurora'];
    
    let typeIndex = 0;
    let schemeIndex = 0;

    const interval = setInterval(() => {
      typeIndex = (typeIndex + 1) % types.length;
      schemeIndex = (schemeIndex + 1) % schemes.length;
      setCurrentType(types[typeIndex]);
      setCurrentScheme(schemes[schemeIndex]);
    }, rotateInterval * 1000);

    return () => clearInterval(interval);
  }, [autoRotate, type, rotateInterval]);

  const renderBackground = () => {
    const activeType = type === 'hybrid' ? currentType : type;
    const activeScheme = type === 'hybrid' ? currentScheme : colorScheme;

    switch (activeType) {
      case 'mesh':
        return <MeshGradient key="mesh" colorScheme={activeScheme} />;
      case 'wave':
        return <WaveGradient key="wave" />;
      case 'colorshift':
        return <ColorShift key="colorshift" />;
      case 'aurora':
        return <AuroraGradient key="aurora" />;
      case 'static':
        return staticWallpaper ? (
          <motion.div
            key="static"
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url("${staticWallpaper}")` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        ) : null;
      default:
        return <MeshGradient key="default" colorScheme={activeScheme} />;
    }
  };

  return (
    <div className={`absolute inset-0 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900 ${className}`}>
      {/* Base gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-indigo-950/50 via-purple-950/30 to-pink-950/50"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Dynamic gradient layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={type === 'hybrid' ? `${currentType}-${currentScheme}` : type}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
        >
          {renderBackground()}
        </motion.div>
      </AnimatePresence>

      {/* Optional grid pattern */}
      {enableGrid && <GridPattern size={60} opacity={0.15} />}

      {/* Noise texture overlay */}
      {enableNoise && <NoiseGradient opacity={0.04} />}

      {/* Subtle vignette effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/30 pointer-events-none" />
      
      {/* Top gradient fade for UI visibility */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/40 via-black/10 to-transparent pointer-events-none" />
      
      {/* Bottom gradient fade for taskbar */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />
    </div>
  );
}
