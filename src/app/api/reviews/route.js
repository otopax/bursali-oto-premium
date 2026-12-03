import { NextResponse } from 'next/server';
import { getReviewsWithCache } from '@/lib/reviewsCache';

export async function GET() {
  try {
    const reviews = await getReviewsWithCache();
    return NextResponse.json(reviews);
  } catch (error) {
    // Google API hatasında uydurma yorum döndürülmez
    return NextResponse.json([]);
  }
}
