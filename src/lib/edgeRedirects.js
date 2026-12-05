export const PUBLIC_SITE_ORIGIN = 'https://www.bursaliotoservis.com';

/**
 * Header the Cloudflare Worker `bursali-oto-gateway` must set on origin fetches.
 * The Worker copies the visitor request and then sets Host to
 * FRONTEND_ORIGIN_HOSTNAME (the *.up.railway.app origin) and X-Forwarded-Host
 * to the public hostname. A Host check alone would 301 live traffic too.
 *
 * In buildOriginRequest, only when the Worker secret is configured:
 *   if (env.ORIGIN_GATEWAY_SECRET) {
 *     or.headers.set('x-origin-verify', env.ORIGIN_GATEWAY_SECRET);
 *   }
 * Use the same value as ORIGIN_GATEWAY_SECRET on the Next.js service.
 * Do not commit a secret. If ORIGIN_GATEWAY_SECRET is unset, the secret
 * gate is skipped.
 */
export const ORIGIN_VERIFY_HEADER = 'x-origin-verify';

const LOCALES = 'tr|en|ru|uk|ar';

export function requestHost(value) {
  return String(value || '').split(',')[0].trim().toLowerCase().replace(/:\d+$/, '');
}

export function isRailwayAppHost(host) {
  return requestHost(host).endsWith('.up.railway.app');
}

export function secretsEqual(expected, presented) {
  const a = new TextEncoder().encode(String(expected ?? ''));
  const b = new TextEncoder().encode(String(presented ?? ''));
  if (a.length === 0 || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

function publicUrl(pathname, search) {
  return `${PUBLIC_SITE_ORIGIN}${pathname || '/'}${search || ''}`;
}

function isHealthPath(pathname) {
  return pathname === '/api/health' || pathname.startsWith('/api/health/');
}

/**
 * Where to send a request that hit the Railway origin directly.
 * Returns null when the request may be served.
 */
export function originBypassRedirect({
  host,
  forwardedHost,
  pathname,
  search = '',
  secret,
  presentedSecret,
}) {
  if (isHealthPath(pathname)) return null;

  const configured = typeof secret === 'string' && secret.length > 0;
  if (configured) {
    if (secretsEqual(secret, presentedSecret || '')) return null;
    return publicUrl(pathname, search);
  }

  if (!isRailwayAppHost(host)) return null;
  if (pathname.startsWith('/api/')) return null;
  const forwarded = requestHost(forwardedHost);
  if (forwarded && !isRailwayAppHost(forwarded)) return null;
  return publicUrl(pathname, search);
}

/** Homepage contact block is <section id="iletisim">. There is no /iletisim page. */
export function contactSectionRedirect(pathname) {
  const match = String(pathname || '').match(new RegExp(`^/(${LOCALES})/iletisim/?$`));
  if (!match) return null;
  return `${PUBLIC_SITE_ORIGIN}/${match[1]}#iletisim`;
}
