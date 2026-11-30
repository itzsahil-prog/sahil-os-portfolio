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
} from 'lucide-react';
import { CyberCard } from '../ui/CyberCard';
import { CyberButton } from '../ui/CyberButton';
import { CyberBadge } from '../ui/CyberBadge';

interface WeatherData {
  location: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  icon: string;
}

interface ForecastDay {
  day: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
}

// Simulated weather data (in production, would use OpenWeatherMap API)
const MOCK_WEATHER: WeatherData = {
  location: 'Ambala, Haryana',
  temperature: 28,
  feelsLike: 30,
  condition: 'Partly Cloudy',
  humidity: 65,
  windSpeed: 12,
  pressure: 1013,
  visibility: 10,
  icon: 'partly-cloudy',
};

const MOCK_FORECAST: ForecastDay[] = [
  { day: 'Mon', high: 32, low: 22, condition: 'Sunny', icon: 'sunny' },
  { day: 'Tue', high: 30, low: 21, condition: 'Cloudy', icon: 'cloudy' },
  { day: 'Wed', high: 28, low: 20, condition: 'Rainy', icon: 'rainy' },
  { day: 'Thu', high: 29, low: 21, condition: 'Partly Cloudy', icon: 'partly-cloudy' },
  { day: 'Fri', high: 31, low: 23, condition: 'Sunny', icon: 'sunny' },
];

const getWeatherIcon = (icon: string, size: string = 'w-12 h-12'): React.ReactElement => {
  const iconMap: Record<string, React.ReactElement> = {
    sunny: <Sun className={`${size} text-yellow-400`} />,
    cloudy: <Cloud className={`${size} text-gray-400`} />,
    'partly-cloudy': <Cloud className={`${size} text-cyan-400`} />,
    rainy: <CloudRain className={`${size} text-blue-400`} />,
    snowy: <CloudSnow className={`${size} text-blue-200`} />,
  };
  return iconMap[icon] || <Cloud className={`${size} text-gray-400`} />;
};

export function WeatherApp() {
  const [weather, setWeather] = useState<WeatherData>(MOCK_WEATHER);
  const [forecast, setForecast] = useState<ForecastDay[]>(MOCK_FORECAST);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const handleRefresh = () => {
    setLoading(true);
    // Simulate API call with slight variations
    setTimeout(() => {
      setWeather({
        ...MOCK_WEATHER,
        temperature: MOCK_WEATHER.temperature + Math.floor(Math.random() * 5) - 2,
        humidity: MOCK_WEATHER.humidity + Math.floor(Math.random() * 10) - 5,
        windSpeed: MOCK_WEATHER.windSpeed + Math.floor(Math.random() * 6) - 3,
      });
      setLastUpdated(new Date());
      setLoading(false);
    }, 1000);
  };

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
        <div className="text-center text-xs text-gray-500 py-4">
          <p>Weather data simulated for demo purposes</p>
          <p className="mt-1">
            Production version would integrate with OpenWeatherMap or WeatherAPI
          </p>
        </div>
      </div>
    </div>
  );
}
