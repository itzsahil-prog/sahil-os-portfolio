import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {HelmetProvider} from 'react-helmet-async';
import App from './App.tsx';
import './index.css';
import { initAnalytics } from './lib/analytics';
import { onCLS, onFCP, onLCP, onTTFB, onINP } from 'web-vitals';

initAnalytics();

// Performance monitoring with Web Vitals
if (import.meta.env.PROD) {
  onCLS(console.log);
  onFCP(console.log);
  onLCP(console.log);
  onTTFB(console.log);
  onINP(console.log);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
);
