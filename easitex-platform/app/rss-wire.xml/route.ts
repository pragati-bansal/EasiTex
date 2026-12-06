import { getExternalNews } from '@/lib/articles';
import { buildWireRss } from '@/lib/rss';
import { SEED_EXTERNAL_NEWS } from '@/lib/seed';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const CORS_HEADERS = {
  'Content-Type': 'application/xml; charset=utf-8',
  'Cache-Control': 'no-store, max-age=0',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'X-Content-Type-Options': 'nosniff',
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  let items = SEED_EXTERNAL_NEWS;
  try {
    items = await getExternalNews(50);
  } catch (err) {
    console.error('rss-wire.xml fallback activated:', err instanceof Error ? err.message : err);
  }
  return new Response(buildWireRss(items), {
    headers: CORS_HEADERS,
  });
}
