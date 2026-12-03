'use client';

// KVKK/GDPR: Google Analytics YALNIZCA kullanıcı çerez onayı verdiğinde yüklenir (R3).
// Onay 'accepted' değilse hiçbir GA scripti/çerezi enjekte edilmez.
// CookieConsent bileşeni onay değişince 'kvkk-consent-changed' event'i yayar.

import Script from 'next/script';
import { useEffect, useState } from 'react';

export default function GoogleAnalytics({ gaId }) {
  const [allowed, setAllowed] = useState(false);

  const effectiveGaId = gaId || 'G-3SNV6H5568';
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || '';
  const adsLeadLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || '';

  useEffect(() => {
    if (!effectiveGaId) return;
    const check = () => {
      setAllowed(
        typeof window !== 'undefined' &&
          window.localStorage.getItem('kvkk-consent') === 'accepted'
      );
    };
    check();
    window.addEventListener('kvkk-consent-changed', check);
    return () => window.removeEventListener('kvkk-consent-changed', check);
  }, [effectiveGaId]);

  useEffect(() => {
    if (!allowed || typeof document === 'undefined') return;

    const handleClick = (e) => {
      const anchor = e.target?.closest?.('a[href]');
      if (!anchor || typeof window.gtag !== 'function') return;

      const href = anchor.getAttribute('href') || '';
      const pagePath = window.location.pathname || '/';
      const seg = pagePath.split('/')[1];
      const locale = ['tr', 'en', 'ru', 'uk', 'ar'].includes(seg) ? seg : 'tr';

      if (href.startsWith('tel:')) {
        const phone = href.replace('tel:', '').trim();
        window.gtag('event', 'phone_click', { page_path: pagePath, locale, phone });
        window.gtag('event', 'generate_lead', { method: 'phone', page_path: pagePath, locale });
        if (adsId && adsLeadLabel) {
          window.gtag('event', 'conversion', { send_to: `${adsId}/${adsLeadLabel}` });
        }
      } else if (href.includes('wa.me')) {
        window.gtag('event', 'whatsapp_click', { page_path: pagePath, locale });
        window.gtag('event', 'generate_lead', { method: 'whatsapp', page_path: pagePath, locale });
        if (adsId && adsLeadLabel) {
          window.gtag('event', 'conversion', { send_to: `${adsId}/${adsLeadLabel}` });
        }
      } else if (href.includes('google.com/maps') || href.includes('maps.google.com')) {
        window.gtag('event', 'directions_click', { page_path: pagePath, locale });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [allowed, adsId, adsLeadLabel]);

  if (!effectiveGaId || !allowed) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${effectiveGaId}`}
        strategy="afterInteractive"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${effectiveGaId}', { page_path: window.location.pathname });
          ${adsId ? `gtag('config', '${adsId}');` : ''}
          `,
        }}
      />
    </>
  );
}
