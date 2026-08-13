import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdminRequest } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const submissions = await db.contactSubmission.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
    return NextResponse.json(submissions);
  } catch (error) {
    console.error('Admin contact-submission error:', error);
    return NextResponse.json(
      { error: 'Contact submissions are temporarily unavailable' },
      { status: 503 }
    );
  }
}
