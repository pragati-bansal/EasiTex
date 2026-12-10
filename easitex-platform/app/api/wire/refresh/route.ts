import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getCorsHeaders } from '@/lib/cors';
import {
  checkRateLimit,
  getClientIp,
  rateLimitHeaders,
  tooManyRequestsResponse,
} from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req, 'POST, OPTIONS');
  const ip = getClientIp(req);
  const limit = checkRateLimit(`wire-refresh:${ip}`, { limit: 6, windowMs: 60 * 1000 });
  if (!limit.allowed) return tooManyRequestsResponse(limit, corsHeaders);

  revalidateTag('wire-news');
  revalidateTag('editorial');
  revalidatePath('/');
  revalidatePath('/knowledge-hub');
  revalidatePath('/rss-feeds');

  return NextResponse.json(
    { ok: true },
    { headers: { ...corsHeaders, ...rateLimitHeaders(limit) } },
  );
}
