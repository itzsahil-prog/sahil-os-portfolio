import { useState, useEffect } from 'react';

export function ClockApp() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  
  const hourDegrees = (hours % 12) * 30 + minutes * 0.5;
  const minuteDegrees = minutes * 6 + seconds * 0.1;
  const secondDegrees = seconds * 6;

  return (
    <div className="h-full w-full bg-[#1c1c1e] flex flex-col items-center justify-center text-white p-8">
      <div className="relative w-64 h-64 rounded-full border-4 border-gray-700 bg-[#2c2c2e] shadow-2xl flex items-center justify-center mb-12">
        {/* Clock Face Markers */}
        {[...Array(12)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-1 h-4 bg-gray-500 rounded-full"
            style={{
              transform: `rotate(${i * 30}deg) translateY(-110px)`
            }}
          />
        ))}
        
        {/* Hour Hand */}
        <div 
          className="absolute w-2 h-16 bg-white rounded-full origin-bottom"
          style={{ 
            bottom: '50%',
            left: 'calc(50% - 4px)',
            transform: `rotate(${hourDegrees}deg)`
          }}
        />
        
        {/* Minute Hand */}
        <div 
          className="absolute w-1.5 h-24 bg-gray-300 rounded-full origin-bottom"
          style={{ 
            bottom: '50%',
            left: 'calc(50% - 3px)',
            transform: `rotate(${minuteDegrees}deg)`
          }}
        />
        
        {/* Second Hand */}
        <div 
          className="absolute w-1 h-28 bg-orange-500 rounded-full origin-bottom"
          style={{ 
            bottom: '50%',
            left: 'calc(50% - 2px)',
            transform: `rotate(${secondDegrees}deg)`
          }}
        />
        
        {/* Center Dot */}
        <div className="absolute w-4 h-4 bg-orange-500 rounded-full z-10" />
      </div>

      <div className="text-6xl font-light tracking-wider">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </div>
      <div className="text-xl text-gray-400 mt-2 font-medium">
        {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
      </div>
    </div>
  );
}
