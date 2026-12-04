import { redis } from './redis/index.js';

export { redis };

export const CACHE_TTL = {
  VIN: 30 * 24 * 60 * 60, // 30 Gün
  OBD: 7 * 24 * 60 * 60, // 7 Gün
  PAGE: 24 * 60 * 60, // 1 Gün
  FAQ: 7 * 24 * 60 * 60, // 7 Gün
};

// Helper: Wrap promise with timeout
function withTimeout(promise, ms = 500) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('Cache timeout')), ms))
  ]);
}

/**
 * Cache'den veri getirir
 */
export async function getCache(namespace, identifier) {
  if (!redis) return null;
  try {
    const key = `cache:${namespace}:${identifier}`;
    const result = await withTimeout(redis.get(key), 500);
    if (result === null || result === undefined) return null;
    if (typeof result === 'string') {
      try {
        return JSON.parse(result);
      } catch {
        return result;
      }
    }
    return result;
  } catch (error) {
    return null; // Return null fast without blocking page rendering
  }
}

/**
 * Cache'e veri yazar
 */
export async function setCache(namespace, identifier, value, ttlSeconds = 3600) {
  if (!redis || value === undefined) return null;
  try {
    const key = `cache:${namespace}:${identifier}`;
    const serialized = typeof value === 'string' ? value : JSON.stringify(value);
    return await withTimeout(redis.set(key, serialized, { ex: ttlSeconds }), 500);
  } catch (error) {
    return null;
  }
}
