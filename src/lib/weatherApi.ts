




export interface WeatherData {
  location: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  icon: string;
  uvIndex?: number;
  aqi?: number;
  precipitation?: number;
}

export interface ForecastDay {
  day: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
}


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
  uvIndex: 5,
  aqi: 42,
  precipitation: 10,
};

const MOCK_FORECAST: ForecastDay[] = [
  { day: 'Mon', high: 32, low: 22, condition: 'Sunny', icon: 'sunny' },
  { day: 'Tue', high: 30, low: 21, condition: 'Cloudy', icon: 'cloudy' },
  { day: 'Wed', high: 28, low: 20, condition: 'Rainy', icon: 'rainy' },
  { day: 'Thu', high: 29, low: 21, condition: 'Partly Cloudy', icon: 'partly-cloudy' },
  { day: 'Fri', high: 31, low: 23, condition: 'Sunny', icon: 'sunny' },
];




const mapWeatherIcon = (iconCode: string): string => {
  const iconMap: Record<string, string> = {
    '01d': 'sunny',      
    '01n': 'clear-night',
    '02d': 'partly-cloudy', 
    '02n': 'partly-cloudy-night',
    '03d': 'cloudy',     
    '03n': 'cloudy',
    '04d': 'cloudy',     
    '04n': 'cloudy',
    '09d': 'rainy',      
    '09n': 'rainy',
    '10d': 'rainy',      
    '10n': 'rainy',
    '11d': 'stormy',     
    '11n': 'stormy',
    '13d': 'snowy',      
    '13n': 'snowy',
    '50d': 'foggy',      
    '50n': 'foggy',
  };
  
  return iconMap[iconCode] || 'partly-cloudy';
};




export async function fetchCurrentWeather(): Promise<WeatherData> {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const lat = import.meta.env.VITE_WEATHER_LAT || '30.3752';
  const lon = import.meta.env.VITE_WEATHER_LON || '76.7821';
  const city = import.meta.env.VITE_WEATHER_CITY || 'Ambala, Haryana';

  
  if (!apiKey || apiKey === 'your_openweather_api_key_here') {
    console.log('⛅ Weather API: Using mock data (no API key configured)');
    return MOCK_WEATHER;
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const data = await response.json();

    return {
      location: city,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      condition: data.weather[0].main,
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 3.6), 
      pressure: data.main.pressure,
      visibility: Math.round(data.visibility / 1000), 
      icon: mapWeatherIcon(data.weather[0].icon),
      uvIndex: 5, 
      aqi: 42, 
      precipitation: data.rain?.['1h'] || 0,
    };
  } catch (error) {
    console.error('⛅ Weather API error:', error);
    console.log('⛅ Falling back to mock data');
    return MOCK_WEATHER;
  }
}




export async function fetchForecast(): Promise<ForecastDay[]> {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const lat = import.meta.env.VITE_WEATHER_LAT || '30.3752';
  const lon = import.meta.env.VITE_WEATHER_LON || '76.7821';

  
  if (!apiKey || apiKey === 'your_openweather_api_key_here') {
    return MOCK_FORECAST;
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Forecast API error: ${response.status}`);
    }

    const data = await response.json();

    
    const dailyData: Record<string, { temps: number[]; conditions: string[]; icons: string[] }> = {};
    
    data.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      if (!dailyData[dayName]) {
        dailyData[dayName] = { temps: [], conditions: [], icons: [] };
      }
      
      dailyData[dayName].temps.push(item.main.temp);
      dailyData[dayName].conditions.push(item.weather[0].main);
      dailyData[dayName].icons.push(item.weather[0].icon);
    });

    
    const forecast: ForecastDay[] = Object.entries(dailyData)
      .slice(0, 5)
      .map(([day, data]) => ({
        day,
        high: Math.round(Math.max(...data.temps)),
        low: Math.round(Math.min(...data.temps)),
        condition: data.conditions[0], 
        icon: mapWeatherIcon(data.icons[0]),
      }));

    return forecast;
  } catch (error) {
    console.error('⛅ Forecast API error:', error);
    return MOCK_FORECAST;
  }
}




export async function fetchWeatherData(): Promise<{
  current: WeatherData;
  forecast: ForecastDay[];
}> {
  const [current, forecast] = await Promise.all([
    fetchCurrentWeather(),
    fetchForecast(),
  ]);

  return { current, forecast };
}




export function isWeatherApiConfigured(): boolean {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  return !!(apiKey && apiKey !== 'your_openweather_api_key_here');
}
