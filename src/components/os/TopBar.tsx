import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Wifi, Battery, BatteryCharging, Search, LayoutGrid } from 'lucide-react';
import { useOSStore } from '../../store/osStore';

interface TopBarProps {
  onBackToLanding?: () => void;
}

export function TopBar({ onBackToLanding }: TopBarProps) {
  const [time, setTime] = useState(new Date());
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  const [isCharging, setIsCharging] = useState(false);
  const { activeWindowId, windows } = useOSStore();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let battery: any;

    const updateBattery = () => {
      if (battery) {
        setBatteryLevel(Math.round(battery.level * 100));
        setIsCharging(battery.charging);
      }
    };

    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((b: any) => {
        battery = b;
        updateBattery();
        b.addEventListener('levelchange', updateBattery);
        b.addEventListener('chargingchange', updateBattery);
      }).catch(() => {
        setBatteryLevel(100);
      });
    } else {
      setBatteryLevel(100);
    }

    return () => {
      if (battery) {
        battery.removeEventListener('levelchange', updateBattery);
        battery.removeEventListener('chargingchange', updateBattery);
      }
    };
  }, []);

  const activeWindow = windows.find(w => w.id === activeWindowId);
  const activeAppName = activeWindow ? activeWindow.title : 'Finder';

  return (
    <div className="absolute top-0 left-0 right-0 h-7 cyber-glass backdrop-blur-3xl border-b border-cyber-lime/20 flex items-center justify-between px-4 text-[13px] font-medium z-[9999] select-none transition-smooth shadow-[0_0_20px_rgba(57,255,20,0.1)]">
      <div className="flex items-center gap-4">
        {/* SAHIL OS Logo with neon glow */}
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-sm border-2 border-cyber-lime" style={{ boxShadow: '0 0 8px rgba(57,255,20,0.6)' }} />
          <span className="font-cyber-mono text-cyber-lime text-xs font-bold tracking-wider">SAHIL OS</span>
        </div>
        <span className="font-cyber-body text-gray-300">{activeAppName}</span>
        <span className="hidden sm:inline hover:bg-cyber-lime/10 px-2.5 py-1 rounded-md cursor-default transition-smooth hover:scale-105 active:scale-95 text-gray-400 hover:text-cyber-lime">File</span>
        <span className="hidden sm:inline hover:bg-cyber-lime/10 px-2.5 py-1 rounded-md cursor-default transition-smooth hover:scale-105 active:scale-95 text-gray-400 hover:text-cyber-lime">Edit</span>
        <span className="hidden sm:inline hover:bg-cyber-lime/10 px-2.5 py-1 rounded-md cursor-default transition-smooth hover:scale-105 active:scale-95 text-gray-400 hover:text-cyber-lime">View</span>
        <span className="hidden sm:inline hover:bg-cyber-lime/10 px-2.5 py-1 rounded-md cursor-default transition-smooth hover:scale-105 active:scale-95 text-gray-400 hover:text-cyber-lime">Go</span>
        <span className="hidden sm:inline hover:bg-cyber-lime/10 px-2.5 py-1 rounded-md cursor-default transition-smooth hover:scale-105 active:scale-95 text-gray-400 hover:text-cyber-lime">Window</span>
        <span className="hidden sm:inline hover:bg-cyber-lime/10 px-2.5 py-1 rounded-md cursor-default transition-smooth hover:scale-105 active:scale-95 text-gray-400 hover:text-cyber-lime">Help</span>
      </div>
      <div className="flex items-center gap-4 text-gray-400">
        {onBackToLanding && (
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-cyber-lime/10 hover:bg-cyber-lime/20 border border-cyber-lime/30 text-cyber-lime text-xs font-cyber-mono transition-colors"
            title="Return to Portfolio Landing Page"
          >
            <LayoutGrid className="w-3 h-3" />
            <span>Portfolio</span>
          </button>
        )}
        <Wifi className="w-4 h-4 hover:scale-110 transition-transform duration-200 hover:text-cyber-blue" />
        <div className="relative group flex items-center cursor-default">
          {isCharging ? <BatteryCharging className="w-4 h-4 hover:scale-110 transition-transform duration-200 hover:text-cyber-lime" /> : <Battery className="w-4 h-4 hover:scale-110 transition-transform duration-200 hover:text-cyber-lime" />}
          
          {batteryLevel !== null && (
            <div className="absolute top-full right-0 mt-2 px-3 py-1.5 cyber-glass backdrop-blur-2xl rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap border border-cyber-lime/30 pointer-events-none shadow-2xl scale-95 group-hover:scale-100">
              Battery: {batteryLevel}% {isCharging ? '(Charging)' : ''}
            </div>
          )}
        </div>
        <Search className="w-4 h-4 hover:scale-110 transition-transform duration-200 hover:text-cyber-blue" />
        <span className="tabular-nums font-cyber-mono text-cyber-blue">{format(time, 'EEE MMM d')}</span>
        <span className="tabular-nums font-cyber-mono text-cyber-lime">{format(time, 'h:mm a')}</span>
      </div>
    </div>
  );
}
