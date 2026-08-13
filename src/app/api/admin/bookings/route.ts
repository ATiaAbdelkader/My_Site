import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdminRequest } from '@/lib/admin-auth';

const allowedStatuses = new Set(['pending', 'confirmed', 'declined']);

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const status = request.nextUrl.searchParams.get('status');
  if (status && status !== 'all' && !allowedStatuses.has(status)) {
    return NextResponse.json({ error: 'Invalid booking status filter' }, { status: 400 });
  }

  try {
    const bookings = await db.bookingRequest.findMany({
      where: status && status !== 'all' ? { status } : undefined,
      orderBy: [{ date: 'asc' }, { time: 'asc' }],
      take: 100,
    });

    return NextResponse.json(bookings);
  } catch (error) {
    console.error('Admin booking list error:', error);
    return NextResponse.json(
      { error: 'Booking requests are temporarily unavailable' },
      { status: 503 }
    );
  }
}
