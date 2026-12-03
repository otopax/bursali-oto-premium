import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { businessData } from '@/lib/business';

// Google yorum politikası: puana göre süzme yapılmaz. Her müşteriye aynı Google yorum bağlantısı sunulur.
export async function POST(req) {
  try {
    const body = await req.json();
    const { workOrderId, tenantId } = body;
    const rating = Number(body.rating);
    const comment = String(body.comment || '').slice(0, 2000);

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Geçersiz değerlendirme puanı.' }, { status: 400 });
    }

    await prisma.feedback.create({
      data: {
        workOrderId: workOrderId || null,
        tenantId: tenantId || null,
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
