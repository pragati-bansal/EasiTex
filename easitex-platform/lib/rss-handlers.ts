import { getExternalNews, getPublishedArticles } from './articles';
import { buildOutboundRss } from './rss';
import { SEED_ARTICLES, SEED_EXTERNAL_NEWS } from './seed';

export const RSS_CORS_HEADERS: Record<string, string> = {
  'Content-Type': 'application/xml; charset=utf-8',
  'Cache-Control': 'no-store, max-age=0',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'X-Content-Type-Options': 'nosniff',
};

export function createRssOptionsResponse() {
  return new Response(null, { status: 204, headers: RSS_CORS_HEADERS });
}

export async function createOutboundRssResponse(
  selfPath: '/rss.xml' | '/api/rss/outbound',
) {
  let articles = SEED_ARTICLES.filter((a) => a.published).slice(0, 20);
  let wireItems = SEED_EXTERNAL_NEWS.slice(0, 25);
  try {
    const [fetchedArticles, fetchedWire] = await Promise.all([
      getPublishedArticles(20),
      getExternalNews(25),
    ]);
    articles = fetchedArticles;
    wireItems = fetchedWire;
  } catch (err) {
    console.error(`${selfPath} fallback activated:`, err instanceof Error ? err.message : err);
  }
  return new Response(buildOutboundRss(articles, wireItems, selfPath), {
    headers: RSS_CORS_HEADERS,
  });
}
