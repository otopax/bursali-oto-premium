import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { redis } from '@/lib/redis';
import { businessData } from '@/lib/business';

const MAX_BODY_BYTES = 8192;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SEC = 3600;
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const memoryRateMap = new Map();
const MAX_MEMORY_KEYS = 1000;

function checkMemoryRateLimit(ip) {
  const now = Date.now();
  const windowMs = RATE_LIMIT_WINDOW_SEC * 1000;
  const entry = memoryRateMap.get(ip);

  if (!entry || entry.expiresAt <= now) {
    if (memoryRateMap.size >= MAX_MEMORY_KEYS) {
      for (const [key, val] of memoryRateMap) {
        if (val.expiresAt <= now) memoryRateMap.delete(key);
      }
      if (memoryRateMap.size >= MAX_MEMORY_KEYS) {
        const oldestKey = memoryRateMap.keys().next().value;
        if (oldestKey) memoryRateMap.delete(oldestKey);
      }
    }
    memoryRateMap.set(ip, { count: 1, expiresAt: now + windowMs });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }

  entry.count += 1;
  return true;
}

async function isAllowedByRateLimit(ip) {
  const key = `rl:feedback:${ip}`;
  try {
    const count = await redis.incr(key);
    if (count === 1) {
      await redis.expire(key, RATE_LIMIT_WINDOW_SEC);
    }
    return count <= RATE_LIMIT_MAX;
  } catch (err) {
    console.warn('[Feedback] Redis rate-limit fallback:', err.message);
    return checkMemoryRateLimit(ip);
  }
}

function getClientIp(req) {
  return (
    req.headers.get('cf-connecting-ip') ||
    (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
    'unknown'
  );
}

// Google yorum politikası: puana göre süzme yapılmaz. Her müşteriye aynı Google yorum bağlantısı sunulur.
export async function POST(req) {
  try {
    const contentLengthHeader = req.headers.get('content-length');
    if (contentLengthHeader) {
      const declaredLength = Number(contentLengthHeader);
      if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
        return NextResponse.json({ error: 'İstek gövdesi çok büyük.' }, { status: 413 });
      }
    }

    const rawBody = await req.text();
    if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'İstek gövdesi çok büyük.' }, { status: 413 });
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: 'Geçersiz JSON formatı.' }, { status: 400 });
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Geçersiz istek gövdesi.' }, { status: 400 });
    }

    const rating = Number(body.rating);
    const comment = typeof body.comment === 'string' ? body.comment.trim().slice(0, 2000) : '';

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Geçersiz değerlendirme puanı.' }, { status: 400 });
    }

    const clientIp = getClientIp(req);
    const allowed = await isAllowedByRateLimit(clientIp);
    if (!allowed) {
      return NextResponse.json(
        { error: 'Çok fazla değerlendirme gönderildi. Lütfen daha sonra tekrar deneyin.' },
        { status: 429, headers: { 'Retry-After': String(RATE_LIMIT_WINDOW_SEC) } }
      );
    }

    const rawWorkOrderId = typeof body.workOrderId === 'string' ? body.workOrderId.trim() : '';
    const rawTenantId = typeof body.tenantId === 'string' ? body.tenantId.trim() : '';

    let verifiedWorkOrderId = null;
    let verifiedTenantId = null;

    if (rawWorkOrderId && UUID_REGEX.test(rawWorkOrderId)) {
      const workOrder = await prisma.workOrder.findUnique({
        where: { id: rawWorkOrderId },
        select: { id: true, tenantId: true, deletedAt: true },
      });
      if (workOrder && !workOrder.deletedAt) {
        verifiedWorkOrderId = workOrder.id;
        if (!rawTenantId || rawTenantId === workOrder.tenantId) {
          verifiedTenantId = workOrder.tenantId;
        }
      }
    }

    if (!verifiedTenantId && !verifiedWorkOrderId && rawTenantId && UUID_REGEX.test(rawTenantId)) {
      const tenant = await prisma.tenant.findUnique({
        where: { id: rawTenantId },
        select: { id: true },
      });
      if (tenant) {
        verifiedTenantId = tenant.id;
      }
    }

    await prisma.feedback.create({
      data: {
        workOrderId: verifiedWorkOrderId,
        tenantId: verifiedTenantId,
        rating,
        comment,
        status: rating >= 4 ? 'RESOLVED' : 'PENDING',
      },
    });

    return NextResponse.json({ success: true, reviewUrl: businessData.reviewUrl });
  } catch (error) {
    console.error('Feedback POST Error:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
