declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConversionEvent = 'whatsapp_click' | 'phone_click' | 'form_submit' | 'showreel_play';

export function trackConversion(eventName: ConversionEvent, label?: string, extra?: Record<string, string>) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', eventName, {
      event_category: 'lead_engagement',
      event_label: label || window.location.pathname,
      page_path: window.location.pathname,
      ...extra,
    });
  } catch {
    // Non-blocking analytics call
  }
}
