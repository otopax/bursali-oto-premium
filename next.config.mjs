import './src/lib/env-config.js';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.js');

// Sentry is enabled.
 
/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  output: 'standalone',
  outputFileTracingIncludes: {
    '/*': ['./public/ariza_kodlari_data/**/*', './src/content/**/*'],
  },
  // BUILD OOM FIX: ağır server-only paketleri webpack bundle'ından ÇIKAR (external bırak).
  // Bunları derlemek/parse etmek webpack heap'ini şişiriyordu (OOM webpack fazındaydı).
  // Runtime'da node_modules'tan require edilirler; bundle'a girmezler.
  serverExternalPackages: [
    'sharp',
    'puppeteer-core',
    '@aws-sdk/client-s3',
    '@aws-sdk/s3-request-presigner',
    'exiftool-vendored',
    'jspdf',
    'jspdf-autotable',
    'ytdl-core',
    'youtube-transcript',
    'bullmq',
    'ioredis',
    'cheerio',
  ],
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },


  // www'suz → www'lu 301 kalıcı yönlendirme (Faz A / Görev 2)
  // Google canonical'ı tek tip toplasın diye şart. Cloudflare / Railway ile uyumlu.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'bursaliotoservis.com' }],
        destination: 'https://www.bursaliotoservis.com/:path*',
        permanent: true,
      },
      // Yapay zekâ teşhis sayfası yapım aşamasında: geçici yönlendirme
      { source: '/:locale(tr|en|ru|uk|ar)/sanal-usta', destination: '/:locale', permanent: false },
      { source: '/:locale(tr|en|ru|uk|ar)/kampanya', destination: '/:locale', permanent: false },
      // Ticari araç / VIP filo gece bakımı sayfası kaldırıldı -> ana sayfaya kalıcı yönlendirme
      { source: '/:locale(tr|en|ru|uk|ar)/vip-filo-gece-bakimi', destination: '/:locale', permanent: true },
      // Eski adres yapıları
      { source: '/:locale(tr|en|ru|uk|ar)/ariza-cozumleri/:marka/:rest+', destination: '/:locale/kutuphane/:marka', permanent: false },
      // 404 & Login Regressions 301 Redirects
      {
        source: '/:locale(tr|en|ru|uk|ar)/hizmetler',
        destination: '/:locale/kutuphane',
        permanent: true,
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/markalar',
        destination: '/:locale',
        permanent: true,
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/katalog',
        destination: '/:locale',
        permanent: true,
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/ariza-kodlari',
        destination: '/:locale/kutuphane',
        permanent: true,
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/ariza-cozumleri',
        destination: '/:locale/kutuphane',
        permanent: true,
      },
      // Makale adları en az iki tire içerir; marka sayfaları (bmw, mercedes-benz) içermez.
      {
        source: '/:locale(tr|en|ru|uk|ar)/ariza-cozumleri/:slug([a-z0-9]+(?:-[a-z0-9]+){2,})',
        destination: '/:locale/kutuphane/makale/:slug',
        permanent: true,
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/ariza-cozumleri/:path*',
        destination: '/:locale/kutuphane/:path*',
        permanent: true,
      },
      // Daha önce eski kalıcı yönlendirmeyi izlemiş tarayıcı ve botlar için
      {
        source: '/:locale(tr|en|ru|uk|ar)/kutuphane/:slug([a-z0-9]+(?:-[a-z0-9]+){2,})',
        destination: '/:locale/kutuphane/makale/:slug',
        permanent: true,
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/bilgi-bankasi',
        destination: '/:locale/kutuphane',
        permanent: true,
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/blog',
        destination: '/:locale/kutuphane',
        permanent: true,
      },
      // Kod makaleleri Kütüphane'ye taşındı: eski arac-katalogu linkleri -> kutuphane
      {
        source: '/:locale(tr|en|ru|uk|ar)/arac-katalogu/:brand/tum-modeller/:slug',
        destination: '/:locale/kutuphane/makale/:slug',
        permanent: true,
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/arac-katalogu',
        destination: '/:locale/kutuphane',
        permanent: true,
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/arac-katalogu/:path*',
        destination: '/:locale/kutuphane/:path*',
        permanent: true,
      }
    ];
  },
  async headers() {
    // Enterprise Security & Scoped Caching Headers Matrix (ADIM 11.0)
    const publicSsgCacheHeader = {
      key: 'Cache-Control',
      value: 'public, max-age=60, s-maxage=300, stale-while-revalidate=3600',
    };

    const noStoreHeader = {
      key: 'Cache-Control',
      value: 'private, no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
    };

    const publicSsgRoutes = [
      '/:locale(tr|en|ru|uk|ar)',
      '/:locale(tr|en|ru|uk|ar)/sanal-usta',
      '/:locale(tr|en|ru|uk|ar)/hakkimizda',
      '/:locale(tr|en|ru|uk|ar)/otomatik-sanziman-tamiri',
      '/:locale(tr|en|ru|uk|ar)/porsche-mercedes-ozel-servis',
      '/:locale(tr|en|ru|uk|ar)/seffaf-fiyatlandirma',
      '/:locale(tr|en|ru|uk|ar)/veri-silme-talebi',
      '/:locale(tr|en|ru|uk|ar)/gocek-cekici',
      '/:locale(tr|en|ru|uk|ar)/kalkan-kas-yol-yardim',
      '/:locale(tr|en|ru|uk|ar)/oludeniz-yol-yardim',
      '/:locale(tr|en|ru|uk|ar)/kampanya/ucretsiz-checkup',
      '/:locale(tr|en|ru|uk|ar)/blog',
      '/:locale(tr|en|ru|uk|ar)/bakim-merkezi/:path*',
    ];

    const ssgRouteHeaderRules = publicSsgRoutes.map(route => ({
      source: route,
      headers: [publicSsgCacheHeader],
    }));

    return [
      {
        source: '/_next/static/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, s-maxage=31536000, immutable' },
        ],
      },
      {
        source: '/_next/image/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=2592000, s-maxage=2592000, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=2592000, s-maxage=2592000, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, s-maxage=31536000, immutable' },
        ],
      },
      ...ssgRouteHeaderRules,
      {
        source: '/api/:path*',
        headers: [noStoreHeader],
      },
      {
        source: '/admin/:path*',
        headers: [noStoreHeader],
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/arac-katalogu/:path*',
        headers: [noStoreHeader],
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/kutuphane',
        headers: [noStoreHeader],
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/login',
        headers: [noStoreHeader],
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/vip-garaj',
        headers: [noStoreHeader],
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/vip-garaj/:path*',
        headers: [noStoreHeader],
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/aracim',
        headers: [noStoreHeader],
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/aracim/:path*',
        headers: [noStoreHeader],
      },
      {
        source: '/:locale(tr|en|ru|uk|ar)/admin/:path*',
        headers: [noStoreHeader],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), usb=(), bluetooth=()' }
        ],
      },
    ];
  },

  // BUILD OOM FIX: webpack build cache'i belleği şişiriyordu; derleme sırasında kapat.
  // (Yalnız build hızını biraz düşürür; RAM tüketimini belirgin azaltır.)
  webpack: (config) => {
    config.cache = false;
    return config;
  },
};
 
import { withSentryConfig } from "@sentry/nextjs";
import withBundleAnalyzer from '@next/bundle-analyzer';

const analyzerPlugin = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const baseConfig = analyzerPlugin(withNextIntl(nextConfig));
const sentryEnabled = Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN || process.env.SENTRY_DSN);

export default sentryEnabled
  ? withSentryConfig(baseConfig, {
      silent: true,
      widenClientFileUpload: true,
      reactComponentAnnotation: {
        enabled: true,
      },
      tunnelRoute: "/monitoring",
      disableLogger: true,
    })
  : baseConfig;
