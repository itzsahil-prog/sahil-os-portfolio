import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Cloud,
  CloudRain,
  CloudSnow,
  Sun,
  Wind,
  Droplets,
  Eye,
  Gauge,
  MapPin,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  AlertCircle,
} from 'lucide-react';
import { CyberCard } from '../ui/CyberCard';
import { CyberButton } from '../ui/CyberButton';
import { CyberBadge } from '../ui/CyberBadge';
import { LoadingSkeleton } from '../ui/LoadingSkeleton';
import { showToast } from '../ui/Toast';
import { fetchWeatherData, isWeatherApiConfigured, type WeatherData, type ForecastDay } from '../../lib/weatherApi';

const getWeatherIcon = (icon: string, size: string = 'w-12 h-12'): React.ReactElement => {
  const iconMap: Record<string, React.ReactElement> = {
    sunny: <Sun className={`${size} text-yellow-400`} />,
    'clear-night': <Sun className={`${size} text-yellow-200 opacity-70`} />,
    cloudy: <Cloud className={`${size} text-gray-400`} />,
    'partly-cloudy': <Cloud className={`${size} text-cyan-400`} />,
    'partly-cloudy-night': <Cloud className={`${size} text-cyan-300`} />,
    rainy: <CloudRain className={`${size} text-blue-400`} />,
    snowy: <CloudSnow className={`${size} text-blue-200`} />,
    stormy: <CloudRain className={`${size} text-purple-400`} />,
    foggy: <Cloud className={`${size} text-gray-500`} />,
  };
  return iconMap[icon] || <Cloud className={`${size} text-gray-400`} />;
};

export function WeatherApp() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isApiConfigured, setIsApiConfigured] = useState(false);

  // Load weather data on mount
  useEffect(() => {
    setIsApiConfigured(isWeatherApiConfigured());
    loadWeatherData();
  }, []);

  const loadWeatherData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherData();
      setWeather(data.current);
      setForecast(data.forecast);
      setLastUpdated(new Date());
      showToast('Weather data refreshed', 'success');
    } catch (err) {
      setError('Failed to load weather data');
      showToast('Failed to load weather data', 'error');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    loadWeatherData();
  };

  if (loading && !weather) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 p-6">
        <LoadingSkeleton variant="card" count={1} />
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
        <div className="text-center space-y-4">
          <AlertCircle className="w-16 h-16 text-red-400 mx-auto" />
          <p className="text-gray-400">Failed to load weather data</p>
          <CyberButton onClick={handleRefresh} variant="primary">
            Try Again
          </CyberButton>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent p-6 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Weather
            </h1>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>{weather.location}</span>
            </div>
          </div>
          <CyberButton
            onClick={handleRefresh}
            variant="ghost"
            disabled={loading}
            className="gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </CyberButton>
        </div>

        {/* Current Weather */}
        <CyberCard className="relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-purple-500/10" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
          
          <div className="relative p-8">
            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <motion.div
                  key={weather.temperature}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-baseline gap-2"
                >
                  <span className="text-7xl font-bold text-white">
                    {weather.temperature}°
                  </span>
                  <span className="text-2xl text-gray-400">C</span>
                </motion.div>
                <div className="space-y-1">
                  <p className="text-xl text-gray-300">{weather.condition}</p>
                  <p className="text-sm text-gray-500">
                    Feels like {weather.feelsLike}°C
                  </p>
                </div>
                <CyberBadge variant="info" className="inline-flex">
                  Updated {lastUpdated.toLocaleTimeString()}
                </CyberBadge>
              </div>
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0, -5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {getWeatherIcon(weather.icon, 'w-32 h-32')}
              </motion.div>
            </div>
          </div>
        </CyberCard>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <CyberCard className="p-6">
            <div className="flex items-center justify-between mb-3">
              <Droplets className="w-8 h-8 text-blue-400" />
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Humidity</p>
            <p className="text-2xl font-bold text-white">{weather.humidity}%</p>
          </CyberCard>

          <CyberCard className="p-6">
            <div className="flex items-center justify-between mb-3">
              <Wind className="w-8 h-8 text-cyan-400" />
              <TrendingDown className="w-4 h-4 text-orange-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Wind Speed</p>
            <p className="text-2xl font-bold text-white">{weather.windSpeed} km/h</p>
          </CyberCard>

          <CyberCard className="p-6">
            <div className="flex items-center justify-between mb-3">
              <Gauge className="w-8 h-8 text-purple-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Pressure</p>
            <p className="text-2xl font-bold text-white">{weather.pressure} mb</p>
          </CyberCard>

          <CyberCard className="p-6">
            <div className="flex items-center justify-between mb-3">
              <Eye className="w-8 h-8 text-pink-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Visibility</p>
            <p className="text-2xl font-bold text-white">{weather.visibility} km</p>
          </CyberCard>
        </div>

        {/* 5-Day Forecast */}
        <CyberCard className="p-6">
          <h2 className="text-xl font-bold text-white mb-6">5-Day Forecast</h2>
          <div className="grid grid-cols-5 gap-4">
            {forecast.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center space-y-3 p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors"
              >
                <p className="font-semibold text-gray-300">{day.day}</p>
                <div className="flex justify-center">
                  {getWeatherIcon(day.icon, 'w-10 h-10')}
                </div>
                <p className="text-xs text-gray-400">{day.condition}</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm font-semibold text-white">
                    {day.high}°
                  </span>
                  <span className="text-sm text-gray-500">{day.low}°</span>
                </div>
              </motion.div>
            ))}
          </div>
        </CyberCard>

        {/* Weather Insights */}
        <CyberCard className="p-6 bg-gradient-to-r from-cyan-900/20 to-blue-900/20">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Sun className="w-5 h-5 text-yellow-400" />
            Today's Insights
          </h2>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2" />
              <p>
                <span className="font-semibold">UV Index:</span> Moderate (5) - Consider
                sunscreen if outdoors for extended periods
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2" />
              <p>
                <span className="font-semibold">Air Quality:</span> Good (AQI 42) -
                Ideal conditions for outdoor activities
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2" />
              <p>
                <span className="font-semibold">Precipitation:</span> 10% chance of
                rain - Low probability, no umbrella needed
              </p>
            </div>
          </div>
        </CyberCard>

        {/* API Info */}
        <div className="text-center text-xs text-gray-500 py-4 space-y-2">
          {isApiConfigured ? (
            <>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p>Live weather data from OpenWeatherMap API</p>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <p>Demo mode - Using simulated weather data</p>
              </div>
              <p className="text-[10px]">
                Configure VITE_OPENWEATHER_API_KEY in .env.local for live data
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
