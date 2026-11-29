import { motion } from 'motion/react';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { useState } from 'react';

export type ThemeMode = 'light' | 'dark' | 'auto';

interface ThemeToggleProps {
  onChange?: (theme: ThemeMode) => void;
  className?: string;
}

export function ThemeToggle({ onChange, className = '' }: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode>('dark');

  const themes: { mode: ThemeMode; icon: any; color: string }[] = [
    { mode: 'light', icon: Sun, color: 'text-yellow-400' },
    { mode: 'dark', icon: Moon, color: 'text-blue-400' },
    { mode: 'auto', icon: Sparkles, color: 'text-purple-400' },
  ];

  const handleThemeChange = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    if (onChange) {
      onChange(newTheme);
    }
  };

  const currentIndex = themes.findIndex(t => t.mode === theme);

  return (
    <motion.div
      className={`glass-morphism-strong backdrop-blur-2xl px-2 py-2 rounded-full border border-white/20 shadow-xl flex gap-1 ${className}`}
      whileHover={{ scale: 1.05 }}
    >
      {themes.map((t, index) => {
        const Icon = t.icon;
        const isActive = t.mode === theme;

        return (
          <motion.button
            key={t.mode}
            onClick={() => handleThemeChange(t.mode)}
            className={`relative p-2 rounded-full transition-all ${
              isActive ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Icon className={`w-5 h-5 ${isActive ? t.color : 'text-white/50'}`} />
            
            {isActive && (
              <motion.div
                layoutId="theme-indicator"
                className="absolute inset-0 rounded-full border-2 border-white/40"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </motion.div>
  );
}
