export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

// Müşteri kayıtları kişisel veri içerir: yalnızca yönetici oturumu veya iç servis anahtarı erişebilir.
const ADMIN_ROLES = ['ADMIN', 'SUPER_ADMIN', 'MANAGER'];

async function isAllowed(request) {
  const key = process.env.INTERNAL_API_KEY;
  if (key && request.headers.get('x-internal-api-key') === key) return true;
  const session = await auth();
  return Boolean(session?.user && ADMIN_ROLES.includes(session.user.role));
}

const unauthorized = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

export async function GET(request) {
  if (!(await isAllowed(request))) return unauthorized();
  try {
    const leads = await prisma.socialLead.findMany({ orderBy: { createdAt: 'desc' }, take: 50 });
    return NextResponse.json(leads);
  } catch (error) {
    console.error('Leads GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(request) {
  if (!(await isAllowed(request))) return unauthorized();
  try {
    const { id, status } = await request.json();
    const updatedLead = await prisma.socialLead.update({ where: { id: parseInt(id, 10) }, data: { status } });
    return NextResponse.json(updatedLead);
  } catch (error) {
    console.error('Leads PATCH error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  if (!(await isAllowed(request))) return unauthorized();
  try {
    const data = await request.json();
    const newLead = await prisma.socialLead.create({
      data: {
        platform: data.platform || 'WEBSITE_BOT',
        name: data.name || 'Ziyaretçi',
        phone: data.phone,
        vehicle: data.vehicle || '',
        symptoms: data.symptoms || '',
        status: 'NEW',
      },
    });
    return NextResponse.json(newLead, { status: 201 });
  } catch (error) {
    console.error('Leads POST error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
