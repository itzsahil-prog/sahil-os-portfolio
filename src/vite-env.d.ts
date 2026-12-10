/// <reference types="vite/client" />

interface ImportMetaEnv {
  
  readonly VITE_FIREBASE_API_KEY: string
  readonly VITE_FIREBASE_AUTH_DOMAIN: string
  readonly VITE_FIREBASE_PROJECT_ID: string
  readonly VITE_FIREBASE_STORAGE_BUCKET: string
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID: string
  readonly VITE_FIREBASE_APP_ID: string
  readonly VITE_FIREBASE_MEASUREMENT_ID: string
  
  
  readonly VITE_GA_MEASUREMENT_ID: string
  
  
  readonly VITE_OPENWEATHER_API_KEY: string
  readonly VITE_WEATHER_LAT: string
  readonly VITE_WEATHER_LON: string
  readonly VITE_WEATHER_CITY: string
  
  
  readonly VITE_GOOGLE_MAPS_API_KEY: string
  
  
  readonly VITE_EMAILJS_SERVICE_ID: string
  readonly VITE_EMAILJS_TEMPLATE_ID: string
  readonly VITE_EMAILJS_PUBLIC_KEY: string
  
  
  
  
  
  readonly VITE_GITHUB_TOKEN: string
  
  
  readonly VITE_SPOTIFY_CLIENT_ID: string
  readonly VITE_SPOTIFY_CLIENT_SECRET: string
  
  
  readonly VITE_SENTRY_DSN: string
  
  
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
