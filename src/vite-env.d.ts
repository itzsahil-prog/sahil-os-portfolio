/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Firebase
  readonly VITE_FIREBASE_API_KEY: string
  readonly VITE_FIREBASE_AUTH_DOMAIN: string
  readonly VITE_FIREBASE_PROJECT_ID: string
  readonly VITE_FIREBASE_STORAGE_BUCKET: string
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID: string
  readonly VITE_FIREBASE_APP_ID: string
  readonly VITE_FIREBASE_MEASUREMENT_ID: string
  
  // Google Analytics
  readonly VITE_GA_MEASUREMENT_ID: string
  
  // Weather API
  readonly VITE_OPENWEATHER_API_KEY: string
  readonly VITE_WEATHER_LAT: string
  readonly VITE_WEATHER_LON: string
  readonly VITE_WEATHER_CITY: string
  
  // Google Maps
  readonly VITE_GOOGLE_MAPS_API_KEY: string
  
  // Email
  readonly VITE_EMAILJS_SERVICE_ID: string
  readonly VITE_EMAILJS_TEMPLATE_ID: string
  readonly VITE_EMAILJS_PUBLIC_KEY: string
  
  // AI APIs (REMOVED - Now backend only via /api/chat)
  // GEMINI_API_KEY is in Vercel environment, not exposed to frontend
  
  // GitHub
  readonly VITE_GITHUB_TOKEN: string
  
  // Spotify
  readonly VITE_SPOTIFY_CLIENT_ID: string
  readonly VITE_SPOTIFY_CLIENT_SECRET: string
  
  // Sentry
  readonly VITE_SENTRY_DSN: string
  
  // Site config
  readonly VITE_ENV: string
  readonly VITE_DEBUG: string
  readonly VITE_SITE_URL: string
  readonly VITE_SITE_NAME: string
  readonly VITE_AUTHOR_NAME: string
  readonly VITE_AUTHOR_EMAIL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
