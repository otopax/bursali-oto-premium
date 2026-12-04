/**
 * robots.txt generator (Faz A / Görev 1)
 * - www.bursaliotoservis.com base
 * - Tüm locale prefix'ler için admin/api/vip-garaj/login disallow
 * - Sitemap işaretlenmiş
 */
export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bursaliotoservis.com';
  const disallowed = [
    '/api/',
    '/admin/',
    '/*/admin/',
    '/vip-garaj/',
    '/*/vip-garaj/',
    '/aracim/',
    '/*/aracim/',
    '/login/',
    '/*/login/',
    '/private/',
  ];
  return {
    rules: [
      {
        userAgent: [
          'GPTBot',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-Web',
          'Anthropic-AI',
          'CCBot',
          'Google-Extended',
          'ChatGPT-User',
          'OAI-SearchBot',
          'PerplexityBot',
          'Applebot-Extended',
          'Meta-ExternalAgent'
        ],
        allow: ['/', '/_next/static/'],
        disallow: disallowed,
      },
      {
        userAgent: 'Bytespider',
        disallow: '/',
      },
      {
        userAgent: '*',
        allow: ['/', '/_next/static/'],
        disallow: disallowed,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
