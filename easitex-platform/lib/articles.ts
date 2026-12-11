import { unstable_cache } from 'next/cache';
import { slugSchema } from './schemas';
import { getCacheableServerClient, getServerClient } from './supabase';
import type { Article, Category, ExternalNewsItem, FeedTarget } from './types';

const LIST_COLUMNS =
  'id, title, slug, summary, cover_image_url, category, author_name, source_attribution, tags, read_time_minutes, is_featured, published, published_at, created_at';

function sortEditorial(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => {
    if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
    const da = new Date(a.published_at ?? a.created_at).getTime();
    const db = new Date(b.published_at ?? b.created_at).getTime();
    return db - da;
  });
}

const getAllPublishedArticlesCached = unstable_cache(
  async (): Promise<Article[]> => {
    try {
      const sb = getCacheableServerClient();
      if (!sb) return [];
      const { data, error } = await sb
        .from('easitex_posts')
        .select(LIST_COLUMNS)
        .eq('published', true)
        .order('is_featured', { ascending: false })
        .order('published_at', { ascending: false });
      if (!error && data) {
        return sortEditorial(
          data.map((row) => ({
            ...(row as Omit<Article, 'content'>),
            content: '',
          })),
        );
      }
      if (error) console.error('easitex_posts query failed:', error.message);
    } catch (err) {
      console.error('easitex_posts fetch threw:', err instanceof Error ? err.message : err);
    }
    return [];
  },
  ['published-articles-all'],
  { revalidate: 60, tags: ['editorial'] },
);

/**
 * Fetches published EasiTex Original blog posts from Supabase (`easitex_posts`).
 * Cached for 60s and revalidated immediately via tag `editorial` on admin edits.
 */
export async function getPublishedArticles(limit?: number): Promise<Article[]> {
  const all = await getAllPublishedArticlesCached();
  return limit ? all.slice(0, limit) : all;
}

export async function getPublishedArticlesByCategory(category: Category): Promise<Article[]> {
  const all = await getAllPublishedArticlesCached();
  return all.filter((a) => a.category === category);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) return null;

  try {
    const sb = getServerClient();
    if (!sb) return null;
    const { data, error } = await sb
      .from('easitex_posts')
      .select('*')
      .eq('slug', parsedSlug.data)
      .eq('published', true)
      .maybeSingle();
    if (!error && data) return data as Article;
    if (error) console.error('easitex_posts slug query failed:', error.message);
  } catch (err) {
    console.error('easitex_posts slug fetch threw:', err instanceof Error ? err.message : err);
  }
  return null;
}

export async function getRelatedArticles(article: Article, limit = 3): Promise<Article[]> {
  const all = await getPublishedArticles();
  const sameCategory = all.filter((a) => a.slug !== article.slug && a.category === article.category);
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = all
    .filter((a) => a.slug !== article.slug && a.category !== article.category)
    .map((a) => ({
      a,
      score: a.tags.filter((t) => article.tags.includes(t)).length,
    }))
    .sort((x, y) => y.score - x.score)
    .map((x) => x.a);

  return [...sameCategory, ...others].slice(0, limit);
}

async function fetchExternalNewsPoolUncached(): Promise<ExternalNewsItem[]> {
  try {
    const { aggregateTextileNews, isTextileRelevant } = await import('./rss-aggregator');
    const { decodeHtmlEntities } = await import('./sanitize');

    const [liveReport, dbRows] = await Promise.all([
      aggregateTextileNews().catch(() => null),
      (async () => {
        try {
          const sb = getCacheableServerClient();
          if (!sb) return [] as ExternalNewsItem[];
          const { data, error } = await sb
            .from('external_news')
            .select('*')
            .eq('is_approved', true)
            .order('published_at', { ascending: false })
            .limit(60);
          if (error || !data) return [] as ExternalNewsItem[];
          return data as ExternalNewsItem[];
        } catch {
          return [] as ExternalNewsItem[];
        }
      })(),
    ]);

    const seenUrls = new Set<string>();
    const combined: ExternalNewsItem[] = [];

    dbRows.forEach((row) => {
      const cleanTitle = decodeHtmlEntities(row.title);
      const cleanSource = decodeHtmlEntities(row.source_name);
      if (!seenUrls.has(row.source_url) && isTextileRelevant(cleanTitle)) {
        seenUrls.add(row.source_url);
        combined.push({
          ...row,
          title: cleanTitle,
          source_name: cleanSource,
          feed_target: row.feed_target === 'owner' ? 'owner' : 'wire',
        });
      }
    });

    if (liveReport && liveReport.items.length > 0) {
      liveReport.items.forEach((item, idx) => {
        if (!seenUrls.has(item.source_url)) {
          seenUrls.add(item.source_url);
          combined.push({
            id: `live-${idx}-${Buffer.from(item.source_url).toString('base64url').slice(0, 10)}`,
            title: item.title,
            source_name: item.source_name,
            source_url: item.source_url,
            category: item.category,
            feed_target: item.feed_target,
            ...(item.image_url ? { image_url: item.image_url } : {}),
            published_at: item.published_at,
            is_approved: true,
          });
        }
      });
    }

    combined.sort(
      (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime(),
    );
    return combined.slice(0, 60);
  } catch (err) {
    console.error('external news aggregation failed:', err instanceof Error ? err.message : err);
    return [];
  }
}

const getExternalNewsPoolCached = unstable_cache(
  fetchExternalNewsPoolUncached,
  ['external-wire-news-pool'],
  { revalidate: 300, tags: ['wire-news'] },
);

/**
 * Returns live textile wire items cached for 5 minutes (revalidated immediately on
 * admin sync or manual Refresh), merged with approved Supabase `external_news` rows.
 */
export async function getExternalNews(
  limit = 9,
  target: FeedTarget = 'wire',
): Promise<ExternalNewsItem[]> {
  let pool = await getExternalNewsPoolCached();
  if (pool.length === 0) {
    pool = await fetchExternalNewsPoolUncached();
  }
  return pool
    .filter((item) => (item.feed_target ?? 'wire') === target)
    .slice(0, limit);
}

/** Returns approved RSS/manual items routed to the EasiTex Owner Feed. */
export async function getOwnerFeedExternalItems(limit = 50): Promise<ExternalNewsItem[]> {
  return getExternalNews(limit, 'owner');
}

/** Alias used by the Homepage live textile intelligence stream. */
export async function getTextileWireNews(limit = 5) {
  return getExternalNews(limit, 'wire');
}
