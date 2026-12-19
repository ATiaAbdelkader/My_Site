import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

function asTrimmedString(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

export async function POST(request: NextRequest) {
  const rateLimit = checkRateLimit(
    `contact:${getClientIp(request)}`,
    5,
    10 * 60 * 1000
  );
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } }
    );
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = asTrimmedString(body.name);
    const email = asTrimmedString(body.email).toLowerCase();
    const subject = asTrimmedString(body.subject);
    const message = asTrimmedString(body.message);

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    if (name.length > 120 || subject.length > 200 || email.length > 254 || message.length > 5000) {
      return NextResponse.json(
        { error: 'One or more fields are too long' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: 'Message must be at least 10 characters' },
        { status: 400 }
      );
    }

    try {
      const submission = await db.contactSubmission.create({
        data: {
          name,
          email,
          subject,
          message,
        },
      });

      return NextResponse.json(
        { success: true, id: submission.id },
        { status: 201 }
      );
    } catch (dbError) {
      console.error('Database save error:', dbError);
      return NextResponse.json(
        { error: 'We could not save your message. Please try again shortly.' },
        { status: 503 }
      );
    }
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to submit message' },
      { status: 500 }
    );
  }
}
