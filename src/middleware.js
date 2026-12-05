import { NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { getToken } from 'next-auth/jwt';
import { getInternalApiKey } from '@/lib/auth/internalKey';
import { ORIGIN_VERIFY_HEADER, contactSectionRedirect, isRailwayAppHost, originBypassRedirect, requestHost } from '@/lib/edgeRedirects';

const BOT_USER_AGENTS = [/Googlebot/i, /Bingbot/i, /YandexBot/i, /DuckDuckBot/i, /Baiduspider/i, /Slurp/i];

function isBot(req) {
  const ua = req.headers.get('user-agent') || '';
  return BOT_USER_AGENTS.some(rx => rx.test(ua));
}

const intlMiddleware = createMiddleware({ ...routing, alternateLinks: false });

// Production Next.js bundles do not need 'unsafe-eval'. React Refresh in `next dev`
// does, so the token stays only outside production. Server redis.eval and
// eval('require') are not browser scripts and are outside this policy.
const SCRIPT_SRC = [
  "'self'",
  "'unsafe-inline'",
  ...(process.env.NODE_ENV === 'production' ? [] : ["'unsafe-eval'"]),
  'https://www.googletagmanager.com',
  'https://static.cloudflareinsights.com',
  'https://www.google-analytics.com',
  'https://challenges.cloudflare.com',
].join(' ');

const CSP_POLICY = `
  default-src 'self';
  script-src ${SCRIPT_SRC};
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  img-src 'self' blob: data: https:;
  font-src 'self' data: https://fonts.gstatic.com;
  connect-src 'self' wss: ws: https://www.google-analytics.com https://region1.google-analytics.com https://challenges.cloudflare.com https://maps.googleapis.com https://cloudflareinsights.com;
  frame-src 'self' https://challenges.cloudflare.com https://www.google.com https://www.youtube.com;
  frame-ancestors 'none';
  worker-src 'self' blob:;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
`.replace(/\s{2,}/g, ' ').trim();

const SUPPORTED_LOCALES = new Set(['tr', 'en', 'ru', 'uk', 'ar']);
const PRIVATE_ROUTE_PREFIXES = ['/login', '/admin', '/vip-garaj', '/aracim', '/finans', '/erp', '/yonetim'];

const protectedRoutes = [
  '/teknik-kutuphane',
  '/bilgi-bankasi',
  '/katalog',
  '/vip-garaj'
];

const privilegedPrefixes = [
  '/admin',
  '/finans',
  '/erp',
  '/yonetim',
  '/api/admin',
  '/api/erp'
];

function redirectPublic(target) {
  const redirectRes = NextResponse.redirect(target, 301);
  redirectRes.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return redirectRes;
}

export async function middleware(request) {
  const { pathname, search } = request.nextUrl;
  const contactTarget = contactSectionRedirect(pathname);
  if (contactTarget) {
    return redirectPublic(contactTarget);
  }

  // bursali-oto-gateway sets Host to the Railway origin. Once
  // ORIGIN_GATEWAY_SECRET is set, only requests carrying x-origin-verify
  // are served. Until then, direct railway.app hosts still redirect, and
  // gateway traffic is recognized by its public X-Forwarded-Host.
  const originTarget = originBypassRedirect({
    host: request.headers.get('host'),
    forwardedHost: request.headers.get('x-forwarded-host'),
    pathname,
    search,
    secret: process.env.ORIGIN_GATEWAY_SECRET,
    presentedSecret: request.headers.get(ORIGIN_VERIFY_HEADER),
  });
  if (originTarget) {
    return redirectPublic(originTarget);
  }

  // Herkese açık yapay zekâ uçları yayına hazır olana kadar kapalı (AI_PUBLIC_ENABLED=true ile açılır)
  if (process.env.AI_PUBLIC_ENABLED !== 'true' && /^\/api\/(chat|ai\/ask|vision|vin-decode)(\/|$)/.test(request.nextUrl.pathname)) {
    return new NextResponse(JSON.stringify({ error: 'Bu özellik henüz yayında değil.' }), { status: 503, headers: { 'content-type': 'application/json' } });
  }

  const nonce = crypto.randomUUID().replace(/-/g, '');
  
  // 1. Trace ID for observability & Anti-Spoofing: Strip client identity headers
  const correlationId = request.headers.get('x-correlation-id') || crypto.randomUUID();
  request.headers.set('x-correlation-id', correlationId);
  request.headers.set('x-nonce', nonce);

  // Strip client-controlled user headers to prevent header spoofing attacks
  request.headers.delete('x-user-role');
  request.headers.delete('x-user-permissions');

  request.headers.set('x-current-path', pathname);

  // Exclude NextAuth internal endpoints from revocation checks so users can log out / fetch sessions
  const isNextAuthInternal = pathname.startsWith('/api/auth');

  // 1.2 Chaos Engineering (Fail-Open / Resiliency Testing)
  if (process.env.NODE_ENV !== 'production') {
    const chaosDelay = request.headers.get('x-chaos-delay');
    const chaosError = request.headers.get('x-chaos-error');
    const chaosKvFail = request.headers.get('x-chaos-kv-fail');
    const chaosQueueFail = request.headers.get('x-chaos-queue-fail');
    const chaosAiTimeout = request.headers.get('x-chaos-ai-timeout');
    
    if (chaosError === 'true') {
      return new NextResponse('Chaos Engineering: Simulated Fatal Error', { status: 500 });
    }
    
    if (chaosDelay) {
      const delayMs = parseInt(chaosDelay, 10);
      if (!isNaN(delayMs) && delayMs > 0 && delayMs <= 10000) {
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }

    if (chaosKvFail) request.headers.set('x-internal-chaos-kv', chaosKvFail);
    if (chaosQueueFail) request.headers.set('x-internal-chaos-queue', chaosQueueFail);
    if (chaosAiTimeout) request.headers.set('x-internal-chaos-ai', chaosAiTimeout);
  }
  
  // Global rate limiting is enforced at Cloudflare WAF edge.
  
  // 1.6 Admin API Protection - Strict NextAuth Token Only (x-admin-secret BYPASS REMOVED)
  if (pathname.startsWith('/api/admin')) {
    let isAdmin = false;
    try {
      const adminToken = await getToken({
        req: request,
        secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET
      });
      const userId = adminToken?.sub || adminToken?.id;
      isAdmin = !!(userId && adminToken && ['ADMIN', 'SUPER_ADMIN', 'MANAGER'].includes(adminToken.role));
    } catch (e) {
      isAdmin = false;
    }
    if (!isAdmin) {
      return new NextResponse(
        JSON.stringify({ success: false, error: 'Unauthorized: admin access required' }),
        { status: 401, headers: { 'content-type': 'application/json' } }
      );
    }
  }

  // Admin UI Protection - Cryptographic Token & Role Verification (tüm 5 dil dahil)
  if (/^(?:\/(?:tr|en|ru|uk|ar))?\/admin(\/|$)/.test(pathname)) {
    let adminToken = null;
    try {
      adminToken = await getToken({
        req: request,
        secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET
      });
    } catch (e) {
      adminToken = null;
    }
    
    const userId = adminToken?.sub || adminToken?.id;
    const isAuthorizedAdmin = !!(userId && adminToken && ['ADMIN', 'SUPER_ADMIN', 'MANAGER'].includes(adminToken.role));

    if (!isAuthorizedAdmin) {
      const locale = pathname.split('/')[1] || 'tr';
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = `/${locale}/login`;
      loginUrl.searchParams.set('callbackUrl', pathname);
      loginUrl.searchParams.set('error', 'admin_required');
      return NextResponse.redirect(loginUrl);
    }
  }

  // 2. Authentication & Token Revocation Verification
  const pathWithoutLocale = pathname.replace(/^\/[^\/]+/, '') || pathname;
  const isProtected = protectedRoutes.some(route => 
    pathWithoutLocale === route || pathWithoutLocale.startsWith(`${route}/`)
  );
  const isPrivilegedRoute = privilegedPrefixes.some(prefix =>
    pathWithoutLocale === prefix || pathWithoutLocale.startsWith(`${prefix}/`) || pathname.startsWith(prefix)
  );

  if ((isProtected || isPrivilegedRoute) && !isNextAuthInternal) {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET
    });

    if (!token && (isProtected || isPrivilegedRoute)) {
      if (pathname.startsWith('/api/')) {
        return new NextResponse(
          JSON.stringify({ success: false, error: 'Unauthorized: login required' }),
          { status: 401, headers: { 'content-type': 'application/json' } }
        );
      }
      const rawSeg = pathname.split('/')[1];
      const locale = SUPPORTED_LOCALES.has(rawSeg) ? rawSeg : 'tr';
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}/login`;
      url.searchParams.set('callbackUrl', pathname);
      url.searchParams.set('error', 'login_required');
      return NextResponse.redirect(url);
    }

    if (token) {
      const userId = token.sub || token.id;
      if (!userId) {
        return new NextResponse(
          JSON.stringify({ success: false, error: 'Unauthorized: Invalid User Identity' }),
          { status: 401, headers: { 'content-type': 'application/json' } }
        );
      }

      // Token Versioning & Session Revocation
      if (token.tokenVersion !== undefined) {
        try {
          const redisKey = `auth:tokenVer:${userId}`;
          let version = null;

          const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
          const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

          if (upstashUrl && upstashToken) {
            try {
              const upstashRes = await fetch(
                `${upstashUrl.replace(/\/+$/, '')}/get/${encodeURIComponent(redisKey)}`,
                {
                  headers: { Authorization: `Bearer ${upstashToken}` },
                  signal: AbortSignal.timeout(1500),
                }
              );
              if (upstashRes.ok) {
                const upstashData = await upstashRes.json();
                if (upstashData?.result !== null && upstashData?.result !== undefined) {
                  version = upstashData.result;
                }
              }
            } catch {
              version = null;
            }
          }

          if (version === null || version === undefined) {
            const internalKey = await getInternalApiKey();
            if (!internalKey) {
              throw new Error('Internal API key is not configured');
            }

            const pathAndQuery = `/api/auth/token-version?userId=${encodeURIComponent(userId)}`;
            let dbCheck;

            if (process.env.NODE_ENV === 'production') {
              const loopbackBase = `http://127.0.0.1:${process.env.PORT || 3000}`;
              try {
                dbCheck = await fetch(new URL(pathAndQuery, loopbackBase).toString(), {
                  headers: { 'x-internal-api-key': internalKey },
                  signal: AbortSignal.timeout(2000)
                });
              } catch {
                dbCheck = await fetch(new URL(pathAndQuery, request.nextUrl.origin).toString(), {
                  headers: { 'x-internal-api-key': internalKey },
                  signal: AbortSignal.timeout(2000)
                });
              }
            } else {
              dbCheck = await fetch(new URL(pathAndQuery, request.nextUrl.origin).toString(), {
                headers: { 'x-internal-api-key': internalKey },
                signal: AbortSignal.timeout(2000)
              });
            }

            if (dbCheck.ok) {
              const data = await dbCheck.json();
              version = data.version;
            } else {
              throw new Error(`DB fallback API failed: ${dbCheck.status}`);
            }
          }

          if (parseInt(token.tokenVersion, 10) < parseInt(version, 10)) {
            console.warn(`[Security Block] Revoked token attempt by user ${userId}`);
            if (pathname.startsWith('/api/')) {
              return new NextResponse(
                JSON.stringify({ success: false, error: 'Session Revoked' }),
                { status: 401, headers: { 'content-type': 'application/json' } }
              );
            }
            const rawSeg = pathname.split('/')[1];
            const locale = SUPPORTED_LOCALES.has(rawSeg) ? rawSeg : 'tr';
            const url = request.nextUrl.clone();
            url.pathname = `/${locale}/login`;
            url.searchParams.set('error', 'session_expired');
            return NextResponse.redirect(url);
          }
        } catch (error) {
          if (isPrivilegedRoute) {
            console.error(`[Security FAIL-CLOSED] Token version check failed for user ${userId}.`, error.message);
            if (pathname.startsWith('/api/')) {
              return new NextResponse(
                JSON.stringify({ success: false, error: 'Service Unavailable: Authentication Verification Failed' }),
                { status: 503, headers: { 'content-type': 'application/json' } }
              );
            }
            const rawSeg = pathname.split('/')[1];
            const locale = SUPPORTED_LOCALES.has(rawSeg) ? rawSeg : 'tr';
            const url = request.nextUrl.clone();
            url.pathname = `/${locale}/login`;
            url.searchParams.set('error', 'system_unavailable');
            return NextResponse.redirect(url);
          }
        }
      }

      // Propagate verified server-side claims to downstream headers
      if (token.role) {
        request.headers.set('x-user-role', token.role);
      }
      if (token.permissions) {
        request.headers.set('x-user-permissions', JSON.stringify(token.permissions));
      }
    }
  }

  // 3. Execute next-intl middleware for language routing
  let response;
  const country = request.headers.get('cf-ipcountry') || request.headers.get('x-vercel-ip-country') || '';
  
  if (request.nextUrl.pathname === '/') {
    const url = request.nextUrl.clone();
    
    // Cookie preference override
    const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
    
    if (isBot(request)) {
      // Bots bypass geo-restriction to avoid cloaking
      response = NextResponse.next();
    } else if (cookieLocale) {
      url.pathname = `/${cookieLocale}`;
      response = NextResponse.rewrite(url);
      response.headers.set('x-current-path', `/${cookieLocale}`);
    } else if (country.toUpperCase() === 'TR') {
      // Soft negotiation for TR IPs
      url.pathname = '/tr';
      response = NextResponse.rewrite(url);
      response.headers.set('x-current-path', '/tr');
    } else {
      // Default to /tr or let next-intl handle default language detection
      url.pathname = '/tr';
      response = NextResponse.rewrite(url);
      response.headers.set('x-current-path', '/tr');
    }
  } else if (request.nextUrl.pathname.startsWith('/api')) {
    response = NextResponse.next({
      request: {
        headers: request.headers,
      },
    });
  } else {
    response = intlMiddleware(request);
    
    if (request.headers.get('x-user-role')) {
      response.headers.set('x-user-role', request.headers.get('x-user-role'));
    }
    if (request.headers.get('x-user-permissions')) {
      response.headers.set('x-user-permissions', request.headers.get('x-user-permissions'));
    }
    response.headers.set('x-current-path', request.headers.get('x-current-path'));
    
    const locale = pathname.split('/')[1] || 'tr';
    let tags = [`locale:${locale}`];

    if (pathWithoutLocale.startsWith('/teknik-kutuphane')) {
      tags.push('library', 'library:article');
    } else if (pathWithoutLocale.startsWith('/ariza-kodlari')) {
      tags.push('fault', 'fault:code');
      const code = pathWithoutLocale.split('/')[2];
      if (code) tags.push(`fault:${code.toLowerCase()}`);
    } else if (pathWithoutLocale.startsWith('/bmw-ozel-servis')) {
      tags.push('brand:bmw', 'service');
    } else if (pathWithoutLocale.startsWith('/mercedes-ozel-servis')) {
      tags.push('brand:mercedes', 'service');
    }

    response.headers.set('Cache-Tag', tags.join(', '));
  }

  const isPrivatePath = pathname.startsWith('/api') || PRIVATE_ROUTE_PREFIXES.some(
    p => pathname === p || pathname.startsWith(p + '/') || pathWithoutLocale === p || pathWithoutLocale.startsWith(p + '/')
  );

  if (response) {
    if (!pathname.startsWith('/api')) {
      response.headers.set('Content-Security-Policy', CSP_POLICY);
    }
    if (isPrivatePath) {
      response.headers.set('Cache-Control', 'private, no-store, no-cache, must-revalidate');
    } else {
      response.headers.set('Cache-Control', 'public, max-age=60, s-maxage=300, stale-while-revalidate=3600');
    }
    const forwarded = requestHost(request.headers.get('x-forwarded-host'));
    const gatewayProxied = forwarded && !isRailwayAppHost(forwarded);
    if (isRailwayAppHost(request.headers.get('host')) && !gatewayProxied) {
      response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }
    response.headers.set('x-correlation-id', correlationId);
  }

  return response || NextResponse.next({ request: { headers: request.headers } });
}

export const config = {
  matcher: ['/((?!_next|.*\\..*).*)', '/api/:path*']
};

