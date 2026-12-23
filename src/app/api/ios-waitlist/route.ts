import type { NextRequest } from 'next/server';

import { handleWaitlistSignup } from '@/lib/waitlist-request';

export const runtime = 'nodejs';

export function POST(request: NextRequest) {
  return handleWaitlistSignup(request, 'ios');
}
