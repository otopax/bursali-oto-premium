import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    {
      error:
        'Bu hizmet kaldırılmıştır. Randevu için WhatsApp (0554 881 20 21) üzerinden ulaşabilirsiniz.',
    },
    { status: 410 }
  );
}
