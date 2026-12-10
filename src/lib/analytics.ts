





declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}




export const initAnalytics = () => {
  
  if (typeof window === 'undefined') return;

  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  
  
  if (!measurementId || measurementId === 'G-XXXXXXXXXX') {
    console.log('📊 Analytics: Measurement ID not configured (dev mode)');
    return;
  }

  try {
    
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);

    
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: any[]) {
      window.dataLayer.push(args);
    };
    
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      page_path: window.location.pathname,
      send_page_view: true,
    });

    console.log('📊 Analytics initialized:', measurementId);
  } catch (error) {
    console.error('📊 Analytics initialization failed:', error);
  }
};




export const trackPageView = (page: string) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  try {
    window.gtag('event', 'page_view', {
      page_path: page,
      page_title: document.title,
      page_location: window.location.href,
    });
    console.log('📊 Page view:', page);
  } catch (error) {
    console.error('📊 Page view tracking failed:', error);
  }
};




export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  try {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
    console.log(`📊 Event: ${category} > ${action}`, label);
  } catch (error) {
    console.error('📊 Event tracking failed:', error);
  }
};




export const trackAppLaunch = (appName: string) => {
  trackEvent('app_launch', 'engagement', appName);
};




export const trackModeSwitch = (mode: 'landing' | 'desktop') => {
  trackEvent('mode_switch', 'engagement', mode);
};




export const trackContactSubmit = (success: boolean) => {
  trackEvent(
    'contact_submit',
    'conversion',
    success ? 'success' : 'error',
    success ? 1 : 0
  );
};




export const trackResumeDownload = () => {
  trackEvent('download', 'conversion', 'resume', 1);
};




export const trackProjectView = (projectName: string) => {
  trackEvent('view_project', 'engagement', projectName);
};




export const trackSocialClick = (platform: string) => {
  trackEvent('social_click', 'engagement', platform);
};




export const trackOSLogin = () => {
  trackEvent('os_login', 'engagement', 'desktop_mode');
};




export const trackTimeSpent = (seconds: number) => {
  trackEvent('time_on_site', 'engagement', 'duration', seconds);
};




export const trackError = (error: Error | string, location: string) => {
  const errorMessage = error instanceof Error ? error.message : error;
  trackEvent('error', 'technical', `${location}: ${errorMessage}`);
};




export const trackPerformance = (metric: string, value: number) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  try {
    window.gtag('event', 'performance_metric', {
      metric_name: metric,
      metric_value: value,
      metric_unit: 'ms',
    });
  } catch (error) {
    console.error('📊 Performance tracking failed:', error);
  }
};




export const trackWebVitals = () => {
  if (typeof window === 'undefined') return;

  
  if (document.visibilityState === 'visible') {
    
    if ('PerformanceObserver' in window) {
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1] as any;
          trackPerformance('LCP', lastEntry.renderTime || lastEntry.loadTime);
        });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
      } catch (observerError) {
        console.error('Performance observer error:', observerError);
      }
    }
  }
};




export const setUserProperties = (properties: Record<string, any>) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  try {
    window.gtag('set', 'user_properties', properties);
  } catch (error) {
    console.error('📊 User properties failed:', error);
  }
};


export const analytics = {
  init: initAnalytics,
  pageView: trackPageView,
  event: trackEvent,
  appLaunch: trackAppLaunch,
  modeSwitch: trackModeSwitch,
  contactSubmit: trackContactSubmit,
  resumeDownload: trackResumeDownload,
  projectView: trackProjectView,
  socialClick: trackSocialClick,
  osLogin: trackOSLogin,
  timeSpent: trackTimeSpent,
  error: trackError,
  performance: trackPerformance,
  webVitals: trackWebVitals,
  setUserProperties,
};
