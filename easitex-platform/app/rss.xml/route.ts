import { getPublishedArticles } from '@/lib/articles';
import { buildRss } from '@/lib/rss';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const articles = await getPublishedArticles(20);
  return new Response(buildRss(articles), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
