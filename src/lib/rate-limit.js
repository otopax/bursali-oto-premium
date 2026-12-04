import { redis } from './redis/index.js';

const DEFAULT_LIMITS = {
  burstLimit: 10,
  burstWindow: 60,
  sustainedLimit: 60,
  sustainedWindow: 3600,
};

const MAX_KEYS = 2000;
const memoryFallback = new Map();

function normalizeArgs(namespace, identifier, limits, fallbackWindowSec) {
  if (typeof identifier === 'number') {
    const burstLimit = identifier;
    const burstWindow = typeof limits === 'number' ? limits : DEFAULT_LIMITS.burstWindow;
    return {
      ns: 'default',
      id: String(namespace),
      cfg: {
        burstLimit,
        burstWindow,
        sustainedLimit: Math.max(burstLimit * 6, DEFAULT_LIMITS.sustainedLimit),
        sustainedWindow: DEFAULT_LIMITS.sustainedWindow,
      },
    };
  }

  if (typeof limits === 'number') {
    const burstLimit = limits;
    const burstWindow = typeof fallbackWindowSec === 'number' ? fallbackWindowSec : DEFAULT_LIMITS.burstWindow;
    return {
      ns: String(namespace),
      id: String(identifier),
      cfg: {
        burstLimit,
        burstWindow,
        sustainedLimit: Math.max(burstLimit * 6, DEFAULT_LIMITS.sustainedLimit),
        sustainedWindow: DEFAULT_LIMITS.sustainedWindow,
      },
    };
  }

  return {
    ns: String(namespace),
    id: String(identifier),
    cfg: { ...DEFAULT_LIMITS, ...(limits && typeof limits === 'object' ? limits : {}) },
  };
}

function checkMemoryFallback(key, limit, windowSec) {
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
    return {
      success: false,
      remaining: 0,
      remainingBurst: 0,
      limit,
      reason: 'burst',
    };
  }

  timestamps.push(now);
  memoryFallback.delete(key);
  memoryFallback.set(key, timestamps);
  const remaining = Math.max(0, limit - timestamps.length);

  return {
    success: true,
    remaining,
    remainingBurst: remaining,
    limit,
  };
}

/**
 * Edge/route seviyesi rate limit.
 * DÖNÜŞ SÖZLEŞMESİ: her zaman { success, remaining, remainingBurst, limit, reason? } döner.
 * Redis hata verirse bounded in-memory fallback ile limitleri korumaya devam eder.
 */
export async function rateLimit(namespace, identifier, limits = DEFAULT_LIMITS, fallbackWindowSec) {
  const { ns, id, cfg } = normalizeArgs(namespace, identifier, limits, fallbackWindowSec);
  const burstKey = `rl:burst:${ns}:${id}`;
  const sustainedKey = `rl:sustained:${ns}:${id}`;

  try {
    const [burstCount, sustainedCount] = await Promise.all([
      redis.incr(burstKey),
      redis.incr(sustainedKey),
    ]);

    await Promise.all([
      burstCount === 1 ? redis.expire(burstKey, cfg.burstWindow) : Promise.resolve(),
      sustainedCount === 1 ? redis.expire(sustainedKey, cfg.sustainedWindow) : Promise.resolve(),
    ]);

    if (burstCount > cfg.burstLimit) {
      return {
        success: false,
        remaining: 0,
        remainingBurst: 0,
        limit: cfg.burstLimit,
        reason: 'burst',
      };
    }

    if (sustainedCount > cfg.sustainedLimit) {
      return {
        success: false,
        remaining: 0,
        remainingBurst: Math.max(0, cfg.burstLimit - burstCount),
        limit: cfg.sustainedLimit,
        reason: 'sustained',
      };
    }

    const remainingBurst = Math.max(0, cfg.burstLimit - burstCount);
    return {
      success: true,
      remaining: remainingBurst,
      remainingBurst,
      limit: cfg.burstLimit,
    };
  } catch (error) {
    console.error('[Rate Limit] Redis error, using bounded in-memory fallback:', error?.message || error);
    return checkMemoryFallback(burstKey, cfg.burstLimit, cfg.burstWindow);
  }
}
