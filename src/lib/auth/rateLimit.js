import { redis } from '../redis/index.js';

const MAX_KEYS = 2000;
const memoryFallback = new Map();

function checkMemorySlidingWindow(key, limit, windowSec) {
  const now = Date.now();
  const cutoff = now - windowSec * 1000;

  let timestamps = memoryFallback.get(key);
  if (timestamps) {
    timestamps = timestamps.filter((ts) => ts > cutoff);
    if (timestamps.length === 0) {
      memoryFallback.delete(key);
    }
  } else {
    timestamps = [];
  }

  if (!memoryFallback.has(key) && memoryFallback.size >= MAX_KEYS) {
    const oldestKey = memoryFallback.keys().next().value;
    if (oldestKey !== undefined) {
      memoryFallback.delete(oldestKey);
    }
  }

  if (timestamps.length >= limit) {
    memoryFallback.set(key, timestamps);
    return { allowed: false, remaining: 0 };
  }

  timestamps.push(now);
  memoryFallback.delete(key);
  memoryFallback.set(key, timestamps);

  return { allowed: true, remaining: Math.max(0, limit - timestamps.length) };
}

/**
 * Global IP Rate Limiter using Redis with bounded in-memory sliding-window fallback.
 * Never fails open to unlimited attempts when Redis throws.
 *
 * @param {string} ip - IP address of the requester
 * @param {number} limit - Maximum allowed requests per window
 * @param {number} windowSec - Time window in seconds (default: 60s)
 * @returns {Promise<{ allowed: boolean, remaining: number }>}
 */
export async function rateLimit(ip, limit = 10, windowSec = 60) {
  const key = `ratelimit:${ip}`;

  try {
    const currentRequests = await redis.incr(key);

    if (currentRequests === 1) {
      // First request in the window, set expiration
      await redis.expire(key, windowSec);
    }

    if (currentRequests > limit) {
      return { allowed: false, remaining: 0 };
    }

    return { allowed: true, remaining: limit - currentRequests };
  } catch (error) {
    console.error('Rate Limiter Error (using in-memory fallback):', error?.message || error);
    return checkMemorySlidingWindow(key, limit, windowSec);
  }
}
