/**
 * Google Analytics 4 Integration
 * Track page views, events, and user interactions
 */

// Extend Window interface for gtag
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

/**
 * Initialize Google Analytics
 * Call this once in main.tsx
 */
export const initAnalytics = () => {
  // Only run in browser
  if (typeof window === 'undefined') return;

  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  
  // Skip if no measurement ID provided
  if (!measurementId || measurementId === 'G-XXXXXXXXXX') {
    console.log('📊 Analytics: Measurement ID not configured (dev mode)');
    return;
  }

  try {
    // Load gtag script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);

    // Initialize dataLayer
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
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

/**
 * Track page view
 * @param page - Page path (e.g., '/about', '/projects')
 */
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

/**
 * Track custom event
 * @param action - Event action (e.g., 'click', 'download', 'share')
 * @param category - Event category (e.g., 'engagement', 'conversion')
 * @param label - Event label (optional)
 * @param value - Event value (optional number)
 */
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

/**
 * Track app launch (desktop app opened)
 * @param appName - Name of the app (e.g., 'WhatsApp', 'Music Player')
 */
export const trackAppLaunch = (appName: string) => {
  trackEvent('app_launch', 'engagement', appName);
};

/**
 * Track mode switch (landing <-> desktop)
 * @param mode - Mode switched to ('landing' | 'desktop')
 */
export const trackModeSwitch = (mode: 'landing' | 'desktop') => {
  trackEvent('mode_switch', 'engagement', mode);
};

/**
 * Track contact form submission
 * @param success - Whether submission was successful
 */
export const trackContactSubmit = (success: boolean) => {
  trackEvent(
    'contact_submit',
    'conversion',
    success ? 'success' : 'error',
    success ? 1 : 0
  );
};

/**
 * Track resume download
 */
export const trackResumeDownload = () => {
  trackEvent('download', 'conversion', 'resume', 1);
};

/**
 * Track project view
 * @param projectName - Name of the project
 */
export const trackProjectView = (projectName: string) => {
  trackEvent('view_project', 'engagement', projectName);
};

/**
 * Track social link click
 * @param platform - Social platform (e.g., 'GitHub', 'LinkedIn')
 */
export const trackSocialClick = (platform: string) => {
  trackEvent('social_click', 'engagement', platform);
};

/**
 * Track login to desktop OS
 */
export const trackOSLogin = () => {
  trackEvent('os_login', 'engagement', 'desktop_mode');
};

/**
 * Track time spent on site (call on unmount)
 * @param seconds - Time spent in seconds
 */
export const trackTimeSpent = (seconds: number) => {
  trackEvent('time_on_site', 'engagement', 'duration', seconds);
};

/**
 * Track errors
 * @param error - Error object or message
 * @param location - Where error occurred
 */
export const trackError = (error: Error | string, location: string) => {
  const errorMessage = error instanceof Error ? error.message : error;
  trackEvent('error', 'technical', `${location}: ${errorMessage}`);
};

/**
 * Track performance metrics
 * @param metric - Metric name (e.g., 'FCP', 'LCP', 'CLS')
 * @param value - Metric value
 */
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

/**
 * Track Web Vitals (Core Web Vitals)
 * Call after page load
 */
export const trackWebVitals = () => {
  if (typeof window === 'undefined') return;

  // Track when page becomes visible
  if (document.visibilityState === 'visible') {
    // LCP - Largest Contentful Paint
    if ('PerformanceObserver' in window) {
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1] as any;
          trackPerformance('LCP', lastEntry.renderTime || lastEntry.loadTime);
        });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
      } catch (e) {
        // Silently fail if observer not supported
      }
    }
  }
};

/**
 * User properties (set once per session)
 * @param properties - User properties object
 */
export const setUserProperties = (properties: Record<string, any>) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  try {
    window.gtag('set', 'user_properties', properties);
  } catch (error) {
    console.error('📊 User properties failed:', error);
  }
};

// Export all tracking functions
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
