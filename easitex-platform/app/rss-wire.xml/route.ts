import { getExternalNews } from '@/lib/articles';
import { buildWireRss } from '@/lib/rss';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const items = await getExternalNews(50);
  return new Response(buildWireRss(items), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
