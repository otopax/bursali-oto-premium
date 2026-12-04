import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { redis } from '@/lib/redis';
import { getInternalApiKey, safeEqual } from '@/lib/auth/internalKey';

export async function GET(request) {
  // Only allow internal calls with strict derived/configured internal API key
  const apiKey = request.headers.get('x-internal-api-key');
  const validKey = await getInternalApiKey();

  if (!validKey || !safeEqual(apiKey, validKey)) {
    return NextResponse.json({ error: 'Unauthorized: Internal API Key Invalid' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
  }

  const redisKey = `auth:tokenVer:${userId}`;

  // 1. Check Redis cache first
  try {
    const cached = await redis.get(redisKey);
    if (cached !== null && cached !== undefined && cached !== '') {
      const parsed = Number(cached);
      if (!Number.isNaN(parsed)) {
        return NextResponse.json({ version: parsed });
      }
    }
  } catch (cacheErr) {
    console.warn('Token version Redis read error:', cacheErr?.message || cacheErr);
  }

  // 2. Fallback to database on cache miss
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { tokenVersion: true }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Cache in Redis for 5 minutes (300 seconds) - non-fatal
    try {
      await redis.set(redisKey, String(user.tokenVersion), { ex: 300 });
    } catch (cacheWriteErr) {
      console.warn('Token version Redis write error:', cacheWriteErr?.message || cacheWriteErr);
    }

    return NextResponse.json({ version: user.tokenVersion });
  } catch (error) {
    console.error('Token version sync error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
