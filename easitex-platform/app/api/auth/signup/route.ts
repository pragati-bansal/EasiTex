import { NextRequest } from 'next/server';
import { jsonError } from '@/lib/api-error';
import { getCorsHeaders } from '@/lib/cors';
import { checkRateLimit, getClientIp, tooManyRequestsResponse } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req, 'POST, OPTIONS', true);
  const ip = getClientIp(req);
  const limit = checkRateLimit(`auth-signup:${ip}`, { limit: 5, windowMs: 15 * 60 * 1000 });
  if (!limit.allowed) {
    return tooManyRequestsResponse(limit, corsHeaders);
  }

  return jsonError('Public registration is disabled.', 403, corsHeaders);
}
