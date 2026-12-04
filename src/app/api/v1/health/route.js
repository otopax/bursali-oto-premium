import { NextResponse } from 'next/server';

export async function GET() {
  return new NextResponse(null, {
    status: 308,
    headers: {
      Location: '/api/health/ready',
      'Cache-Control': 'private, no-store, max-age=0',
    },
  });
}

