import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

const allowedConsultationTypes = new Set(['research', 'training', 'data', 'general']);
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

type BookingPayload = {
  consultationType?: unknown;
  date?: unknown;
  time?: unknown;
  timezone?: unknown;
  name?: unknown;
  email?: unknown;
};

function asTrimmedString(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function isFutureCalendarDate(value: string) {
  if (!dateRegex.test(value)) return false;

  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(`${value}T00:00:00Z`);
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() + 1 !== month ||
    parsed.getUTCDate() !== day
  ) {
    return false;
  }

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return parsed > today;
}

export async function POST(request: NextRequest) {
  const rateLimit = checkRateLimit(
    `booking:${getClientIp(request)}`,
    5,
    10 * 60 * 1000
  );
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } }
    );
  }

  let body: BookingPayload;

  try {
    body = (await request.json()) as BookingPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const consultationType = asTrimmedString(body.consultationType);
  const date = asTrimmedString(body.date);
  const time = asTrimmedString(body.time);
  const timezone = asTrimmedString(body.timezone) || request.headers.get('x-timezone') || 'UTC';
  const name = asTrimmedString(body.name);
  const email = asTrimmedString(body.email).toLowerCase();

  if (!consultationType || !date || !time || !name || !email) {
    return NextResponse.json(
      { error: 'Consultation type, date, time, name, and email are required' },
      { status: 400 }
    );
  }

  if (!allowedConsultationTypes.has(consultationType)) {
    return NextResponse.json({ error: 'Invalid consultation type' }, { status: 400 });
  }

  if (!isFutureCalendarDate(date)) {
    return NextResponse.json({ error: 'Invalid consultation date' }, { status: 400 });
  }

  if (!timeRegex.test(time)) {
    return NextResponse.json({ error: 'Invalid consultation time' }, { status: 400 });
  }

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ error: 'Name must be between 2 and 120 characters' }, { status: 400 });
  }

  if (email.length > 254 || !emailRegex.test(email)) {
    return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
  }

  if (timezone.length > 80) {
    return NextResponse.json({ error: 'Invalid timezone' }, { status: 400 });
  }

  try {
    const booking = await db.bookingRequest.create({
      data: {
        consultationType,
        date,
        time,
        timezone,
        name,
        email,
      },
    });

    return NextResponse.json(
      { success: true, id: booking.id, status: booking.status },
      { status: 201 }
    );
  } catch (error) {
    console.error('Booking persistence error:', error);
    return NextResponse.json(
      { error: 'We could not save your booking request. Please try again shortly.' },
      { status: 503 }
    );
  }
}
