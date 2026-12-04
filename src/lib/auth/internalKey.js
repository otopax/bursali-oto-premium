/**
 * Edge-Runtime & Node.js compatible internal API key derivation and constant-time comparison.
 * Uses only Web Crypto (`globalThis.crypto.subtle`) — no Node-only imports.
 */

export async function getInternalApiKey() {
  const raw = process.env.INTERNAL_API_KEY || process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!raw) {
    return null;
  }

  const data = new TextEncoder().encode(`bursali-internal-token-v1:${raw}`);
  const hashBuffer = await globalThis.crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) {
    return false;
  }
  if (a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}
