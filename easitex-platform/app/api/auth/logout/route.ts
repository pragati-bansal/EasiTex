import { NextRequest, NextResponse } from 'next/server';
import { clearAdminAuthCookies } from '@/lib/admin-auth';
import { getCorsHeaders } from '@/lib/cors';
import { checkRateLimit, getClientIp, tooManyRequestsResponse } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req, 'POST, OPTIONS', true);
  const ip = getClientIp(req);
  const limit = checkRateLimit(`auth-logout:${ip}`, { limit: 20, windowMs: 60 * 1000 });
  if (!limit.allowed) {
    return tooManyRequestsResponse(limit, corsHeaders);
  }

  const res = NextResponse.json({ ok: true }, { headers: corsHeaders });
  clearAdminAuthCookies(res);
  return res;
}
