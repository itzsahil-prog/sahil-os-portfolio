import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, X, Cpu, HardDrive, RefreshCw } from 'lucide-react';
import { useOSStore } from '../../store/osStore';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

export function AITaskManagerApp() {
  const { windows, closeWindow } = useOSStore();
  const [memoryUsage, setMemoryUsage] = useState<Record<string, number>>({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [memoryHistory, setMemoryHistory] = useState<{ time: string, memory: number }[]>([]);

  // Baseline OS memory (500MB)
  const OS_BASELINE_MB = 532.4;

  useEffect(() => {
    // Generate initial specific memory for each running window
    const newMemory: Record<string, number> = {};
    windows.forEach(w => {
      newMemory[w.id] = Math.floor(Math.random() * 200) + 50; // Random between 50 and 250 MB
    });
    setMemoryUsage(newMemory);

    // Simulate memory fluctuations to make it feel alive
    const interval = setInterval(() => {
      setMemoryUsage(prev => {
        const next = { ...prev };
        windows.forEach(w => {
          if (next[w.id] !== undefined) {
             // Random fluctuation between -5 and +5 MB
            next[w.id] = Math.max(10, next[w.id] + (Math.random() * 10 - 5));
          } else {
             // New window just opened
            next[w.id] = Math.floor(Math.random() * 200) + 50;
          }
        });
        return next;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Ensure new windows get memory usage if they weren't in the initial snapshot
  useEffect(() => {
    setMemoryUsage(prev => {
      let changed = false;
      const next = { ...prev };
      windows.forEach(w => {
        if (next[w.id] === undefined) {
          next[w.id] = Math.floor(Math.random() * 200) + 50;
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  }, [windows]);

  const totalAppMemory = windows.reduce((sum, w) => sum + (memoryUsage[w.id] || 0), 0);
  const totalMemory = OS_BASELINE_MB + totalAppMemory;

  useEffect(() => {
    const now = new Date();
    setMemoryHistory(prev => {
      const newHistory = [...prev, { time: now.toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }), memory: parseFloat(totalMemory.toFixed(1)) }];
      if (newHistory.length > 20) { 
        newHistory.shift();
      }
      return newHistory;
    });
  }, [totalMemory]);
  
  // Simulated CPU usage for the OS based on number of apps + somewhat random
  const cpuUsage = Math.min(100, Math.max(1, windows.length * 2 + Math.floor(Math.random() * 15)));

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 500);
  };

  return (
    <div className="h-full w-full bg-[#111111] text-gray-200 flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/40">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-500/20 rounded-lg">
            <Activity className="w-5 h-5 text-teal-400" />
          </div>
          <h2 className="text-lg font-semibold text-white tracking-wide">AI Task Manager</h2>
        </div>
        <button 
          onClick={handleRefresh}
          className="p-2 hover:bg-white/10 rounded-full transition-colors group"
          title="Refresh stats"
        >
          <RefreshCw className={`w-4 h-4 text-gray-400 group-hover:text-white ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* System Stats Overview */}
      <div className="grid grid-cols-2 gap-4 p-4 border-b border-white/5 bg-black/20">
        <div className="bg-white/5 p-4 rounded-xl border border-white/5 shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400 font-medium flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-blue-400" /> CPU Usage
            </span>
            <span className="text-sm font-bold text-white">{cpuUsage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-black/50 rounded-full h-2 overflow-hidden mb-2">
            <motion.div 
              className="bg-blue-500 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${cpuUsage}%` }}
              transition={{ type: 'spring', bounce: 0 }}
            />
          </div>
        </div>
        
        <div className="bg-white/5 p-4 rounded-xl border border-white/5 shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400 font-medium flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 text-purple-400" /> Memory
            </span>
            <span className="text-sm font-bold text-white">{totalMemory.toFixed(1)} MB</span>
          </div>
          <div className="w-full bg-black/50 rounded-full h-2 overflow-hidden mb-2">
            <motion.div 
              className="bg-purple-500 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, (totalMemory / 4096) * 100)}%` }} // Assume 4GB max for visual
              transition={{ type: 'spring', bounce: 0 }}
            />
          </div>
        </div>

        {/* Memory History Chart */}
        <div className="col-span-2 bg-white/5 p-4 rounded-xl border border-white/5 shadow-inner h-40">
          <h3 className="text-xs text-gray-400 font-medium mb-3">Memory History (last 30s)</h3>
          <div className="w-full h-28">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={memoryHistory} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                <XAxis dataKey="time" hide />
                <YAxis 
                  domain={['dataMin - 10', 'dataMax + 10']} 
                  stroke="#4B5563" 
                  fontSize={10} 
                  tickFormatter={(value) => `${Math.round(value)}`} 
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#A855F7' }}
                  formatter={(value: number) => [`${value} MB`, 'Memory']}
                  labelStyle={{ color: '#9CA3AF', marginBottom: '4px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="memory" 
                  stroke="#A855F7" 
                  strokeWidth={2} 
                  dot={false} 
                  isAnimationActive={false} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Process List */}
      <div className="flex-1 overflow-auto p-4">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 px-1">Active Processes ({windows.length})</h3>
        
        <div className="space-y-2">
          <AnimatePresence>
            {windows.map((w) => (
              <motion.div
                key={w.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex items-center justify-between bg-white/5 hover:bg-white/10 border border-white/5 p-3 rounded-lg transition-colors group"
              >
                <div className="flex items-center gap-3 w-1/2">
                   <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-teal-400 text-xs font-bold">
                     {w.appId.substring(0, 2).toUpperCase()}
                   </div>
                   <div>
                     <p className="text-sm font-medium text-white line-clamp-1">{w.title}</p>
                     <p className="text-xs text-gray-500">ID: {w.id.split('-')[1] || w.id}</p>
                   </div>
                </div>

                <div className="flex items-center justify-end gap-6 w-1/2">
                  <div className="text-right">
                    <p className="text-sm font-medium text-purple-300">
                      {(memoryUsage[w.id] || 0).toFixed(1)} MB
                    </p>
                  </div>
                  <button
                    onClick={() => closeWindow(w.id)}
                    className="flex items-center justify-center p-1.5 md:px-3 md:py-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-colors"
                    title="End Process"
                  >
                    <X className="w-4 h-4 md:mr-1.5 hidden md:block" />
                    <span className="text-xs font-semibold md:block">End Process</span>
                  </button>
                </div>
              </motion.div>
            ))}
            
            {/* System Process */}
            <motion.div
                layout
                className="flex items-center justify-between bg-black/40 border border-white/5 p-3 rounded-lg"
              >
                <div className="flex items-center gap-3 w-1/2">
                   <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-bold">
                     OS
                   </div>
                   <div>
                     <p className="text-sm font-medium text-white line-clamp-1">System (Core)</p>
                     <p className="text-xs text-gray-500">PID: 1</p>
                   </div>
                </div>

                <div className="flex items-center justify-end gap-6 w-1/2">
                  <div className="text-right">
                    <p className="text-sm font-medium text-purple-300 mr-2 md:mr-4">
                      {OS_BASELINE_MB.toFixed(1)} MB
                    </p>
                  </div>
                  <div className="px-3 py-1.5 opacity-50 cursor-not-allowed hidden md:block">
                     <span className="text-xs font-semibold text-gray-500">Protected</span>
                  </div>
                </div>
            </motion.div>

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
