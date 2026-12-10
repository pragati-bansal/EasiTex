import { NextRequest, NextResponse } from 'next/server';
import { getPublishedArticles } from '@/lib/articles';
import { getCorsHeaders } from '@/lib/cors';
import {
  checkRateLimit,
  getClientIp,
  rateLimitHeaders,
  tooManyRequestsResponse,
} from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req, 'GET, OPTIONS');
  const ip = getClientIp(req);
  const limit = checkRateLimit(`search-index:${ip}`, { limit: 60, windowMs: 60 * 1000 });
  if (!limit.allowed) return tooManyRequestsResponse(limit, corsHeaders);

  const articles = await getPublishedArticles();
  const items = articles.map((a) => ({
    id: a.id,
    slug: a.slug,
    title: a.title,
    summary: a.summary,
    category: a.category,
    tags: a.tags,
    author_name: a.author_name,
    published_at: a.published_at,
    read_time_minutes: a.read_time_minutes,
  }));

  return NextResponse.json(items, {
    headers: {
      ...corsHeaders,
      ...rateLimitHeaders(limit),
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  });
}
