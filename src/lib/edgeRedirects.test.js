import { describe, expect, it } from 'vitest';
import {
  ORIGIN_VERIFY_HEADER,
  contactSectionRedirect,
  originBypassRedirect,
} from './edgeRedirects';

const RAILWAY = 'bursali-oto-premium-production.up.railway.app';

describe('origin bypass redirect', () => {
  it('documents the gateway header name', () => {
    expect(ORIGIN_VERIFY_HEADER).toBe('x-origin-verify');
  });

  it('lets the gateway through while the secret is unset because it sets a public X-Forwarded-Host', () => {
    expect(originBypassRedirect({
      host: RAILWAY,
      forwardedHost: 'www.bursaliotoservis.com',
      pathname: '/tr',
      secret: '',
    })).toBeNull();
  });

  it('redirects a direct railway host even if cf-ray would have been spoofed', () => {
    expect(originBypassRedirect({
      host: RAILWAY,
      forwardedHost: '',
      pathname: '/tr',
      search: '?q=1',
      secret: undefined,
    })).toBe('https://www.bursaliotoservis.com/tr?q=1');
  });

  it('requires the shared secret once it is configured, including a spoofed public Host', () => {
    expect(originBypassRedirect({
      host: RAILWAY,
      forwardedHost: 'www.bursaliotoservis.com',
      pathname: '/tr/hakkimizda',
      secret: 'from-env',
      presentedSecret: '',
    })).toBe('https://www.bursaliotoservis.com/tr/hakkimizda');

    expect(originBypassRedirect({
      host: 'www.bursaliotoservis.com',
      forwardedHost: 'www.bursaliotoservis.com',
      pathname: '/tr',
      secret: 'from-env',
      presentedSecret: 'wrong',
    })).toBe('https://www.bursaliotoservis.com/tr');

    expect(originBypassRedirect({
      host: RAILWAY,
      forwardedHost: 'www.bursaliotoservis.com',
      pathname: '/tr',
      secret: 'from-env',
      presentedSecret: 'from-env',
    })).toBeNull();
  });

  it('leaves Railway health checks alone', () => {
    expect(originBypassRedirect({
      host: RAILWAY,
      pathname: '/api/health/ready',
      secret: 'from-env',
      presentedSecret: '',
    })).toBeNull();
  });
});

describe('iletisim redirect', () => {
  it('sends each locale to the homepage contact section', () => {
    expect(contactSectionRedirect('/tr/iletisim')).toBe('https://www.bursaliotoservis.com/tr#iletisim');
    expect(contactSectionRedirect('/en/iletisim/')).toBe('https://www.bursaliotoservis.com/en#iletisim');
    expect(contactSectionRedirect('/tr/hakkimizda')).toBeNull();
  });
});
