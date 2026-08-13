import { createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_COOKIE_NAME = 'admin-auth';
const SESSION_TTL_SECONDS = 60 * 60 * 8;
const TOKEN_VERSION = 'v1';

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || '';
}

function sign(payload: string) {
  return createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
}

export function createAdminToken() {
  const issuedAt = Date.now().toString();
  const payload = `${TOKEN_VERSION}.${issuedAt}`;
  return `${payload}.${sign(payload)}`;
}

export function isValidAdminToken(token: string | undefined) {
  const secret = getSessionSecret();
  if (!secret || !token) return false;

  const [version, issuedAt, signature] = token.split('.');
  if (version !== TOKEN_VERSION || !issuedAt || !signature) return false;

  const issuedAtMs = Number(issuedAt);
  if (!Number.isFinite(issuedAtMs)) return false;

  const ageSeconds = (Date.now() - issuedAtMs) / 1000;
  if (ageSeconds < 0 || ageSeconds > SESSION_TTL_SECONDS) return false;

  const expected = sign(`${version}.${issuedAt}`);
  const suppliedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (suppliedBuffer.length !== expectedBuffer.length) return false;

  return timingSafeEqual(suppliedBuffer, expectedBuffer);
}

export function isAdminRequest(request: Request & { cookies?: { get(name: string): { value: string } | undefined } }) {
  return isValidAdminToken(request.cookies?.get(ADMIN_COOKIE_NAME)?.value);
}

export function adminCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  };
}

export { SESSION_TTL_SECONDS };
