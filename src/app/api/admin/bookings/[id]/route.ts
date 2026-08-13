import { Prisma } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdminRequest } from '@/lib/admin-auth';

const allowedStatuses = new Set(['pending', 'confirmed', 'declined']);

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  let body: { status?: unknown };

  try {
    body = (await request.json()) as { status?: unknown };
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const status = typeof body.status === 'string' ? body.status : '';
  if (!allowedStatuses.has(status)) {
    return NextResponse.json({ error: 'Invalid booking status' }, { status: 400 });
  }

  try {
    const booking = await db.bookingRequest.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json(booking);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return NextResponse.json({ error: 'Booking request not found' }, { status: 404 });
    }

    console.error('Admin booking update error:', error);
    return NextResponse.json(
      { error: 'Booking status is temporarily unavailable' },
      { status: 503 }
    );
  }
}
