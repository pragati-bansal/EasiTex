import { getPublishedArticles } from '@/lib/articles';
import { buildRss } from '@/lib/rss';
import { SEED_ARTICLES } from '@/lib/seed';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  let articles = SEED_ARTICLES.filter((a) => a.published).slice(0, 20);
  try {
    articles = await getPublishedArticles(20);
  } catch (err) {
    console.error('rss.xml fallback activated:', err instanceof Error ? err.message : err);
  }
  return new Response(buildRss(articles), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
