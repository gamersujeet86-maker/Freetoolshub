/* FreeToolsHub — SEO, Canonical, Optional Analytics & AdSense Readiness Hooks */
(function () {
  'use strict';

  /**
   * Site configuration — intentionally unconfigured until verified IDs are added by the site owner.
   * Never insert arbitrary or fabricated IDs here.
   */
  const SITE_CONFIG = {
    ga4MeasurementId: '',       // Example once configured: 'G-XXXXXXXXXX'
    adsensePublisherId: '',     // Example once approved: 'ca-pub-XXXXXXXXXXXXXXXX'
    searchConsoleVerification: '',
  };

  function resolveCanonicalUrl() {
    const canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) return;
    const href = canonical.getAttribute('href') || '';
    if (!href || href.startsWith('./') || href.startsWith('../')) {
      try {
        const resolved = new URL(window.location.pathname, window.location.origin).href;
        canonical.setAttribute('href', resolved);
        const ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl) ogUrl.setAttribute('content', resolved);
      } catch (_err) {
        // Ignore on file:// origins
      }
    }
  }

  function hasAnalyticsConsent() {
    if (!SITE_CONFIG.ga4MeasurementId) return false;
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return false;
    try {
      return localStorage.getItem('fth_analytics_consent') === 'granted';
    } catch (_err) {
      return false;
    }
  }

  function initOptionalAnalytics() {
    if (!hasAnalyticsConsent()) return;
    const id = SITE_CONFIG.ga4MeasurementId;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });
  }

  function trackEvent(eventName, params) {
    if (typeof window.gtag === 'function' && hasAnalyticsConsent()) {
      window.gtag('event', eventName, params || {});
    }
  }

  function initOptionalAds() {
    // Ad slots remain hidden unless a verified publisher ID is configured by the owner.
    if (!SITE_CONFIG.adsensePublisherId) return;
    const slots = document.querySelectorAll('.ad-slot');
    slots.forEach(function (slot) {
      slot.removeAttribute('hidden');
      slot.removeAttribute('aria-hidden');
    });
  }

  window.FTHSeo = {
    config: SITE_CONFIG,
    trackEvent: trackEvent,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      resolveCanonicalUrl();
      initOptionalAnalytics();
      initOptionalAds();
    });
  } else {
    resolveCanonicalUrl();
    initOptionalAnalytics();
    initOptionalAds();
  }
})();
