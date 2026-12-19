import { NextRequest, NextResponse } from 'next/server';
import { createHash, timingSafeEqual } from 'node:crypto';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import {
  ADMIN_COOKIE_NAME,
  adminCookieOptions,
  createAdminToken,
  isAdminRequest,
} from '@/lib/admin-auth';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export async function POST(request: NextRequest) {
  const rateLimit = checkRateLimit(
    `admin-auth:${getClientIp(request)}`,
    5,
    15 * 60 * 1000
  );
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } }
    );
  }

  if (!ADMIN_PASSWORD) {
    console.error('ADMIN_PASSWORD environment variable is not set');
    return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
  }

  try {
    const body = (await request.json()) as { password?: unknown };
    const password = typeof body.password === 'string' ? body.password : '';

    if (!password) {
      return NextResponse.json({ error: 'Password is required' }, { status: 400 });
    }

    const suppliedHash = createHash('sha256').update(password).digest();
    const expectedHash = createHash('sha256').update(ADMIN_PASSWORD).digest();
    if (!timingSafeEqual(suppliedHash, expectedHash)) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
    }

    const response = NextResponse.json({ success: true });
    response.cookies.set(ADMIN_COOKIE_NAME, createAdminToken(), adminCookieOptions());
    return response;
  } catch (error) {
    console.error('Admin authentication error:', error);
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  return NextResponse.json({ authenticated: isAdminRequest(request) });
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_COOKIE_NAME, '', { ...adminCookieOptions(), maxAge: 0 });
  return response;
}
