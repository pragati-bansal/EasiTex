import { getServerClient } from './supabase';
import type { Article, Category, ExternalNewsItem } from './types';

function sortEditorial(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => {
    if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
    const da = new Date(a.published_at ?? a.created_at).getTime();
    const db = new Date(b.published_at ?? b.created_at).getTime();
    return db - da;
  });
}

/**
 * Fetches published EasiTex Original blog posts from Supabase (`easitex_posts`).
 * Returns [] cleanly when Supabase is unconfigured or no posts have been published yet.
 */
export async function getPublishedArticles(limit?: number): Promise<Article[]> {
  try {
    const sb = getServerClient();
    if (!sb) return [];
    let q = sb
      .from('easitex_posts')
      .select('*')
      .eq('published', true)
      .order('is_featured', { ascending: false })
      .order('published_at', { ascending: false });
    if (limit) q = q.limit(limit);
    const { data, error } = await q;
    if (!error && data) {
      return sortEditorial(data as Article[]);
    }
    if (error) console.error('easitex_posts query failed:', error.message);
  } catch (err) {
    console.error('easitex_posts fetch threw:', err instanceof Error ? err.message : err);
  }
  return [];
}

export async function getPublishedArticlesByCategory(category: Category): Promise<Article[]> {
  try {
    const sb = getServerClient();
    if (!sb) return [];
    const { data, error } = await sb
      .from('easitex_posts')
      .select('*')
      .eq('published', true)
      .eq('category', category)
      .order('is_featured', { ascending: false })
      .order('published_at', { ascending: false });
    if (!error && data) {
      return sortEditorial(data as Article[]);
    }
    if (error) console.error('easitex_posts category query failed:', error.message);
  } catch (err) {
    console.error('easitex_posts category fetch threw:', err instanceof Error ? err.message : err);
  }
  return [];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const sb = getServerClient();
    if (!sb) return null;
    const { data, error } = await sb
      .from('easitex_posts')
      .select('*')
      .eq('slug', slug)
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

/**
 * Fetches live textile wire items in real time (`cache: 'no-store'`, 5s per-feed timeout),
 * merged with approved Supabase `external_news` rows (excluding any synthetic/legacy seed URLs).
 */
export async function getExternalNews(limit = 9): Promise<ExternalNewsItem[]> {
  try {
    const { aggregateTextileNews, isTextileRelevant } = await import('./rss-aggregator');
    const { decodeHtmlEntities } = await import('./sanitize');

    const [liveReport, dbRows] = await Promise.all([
      aggregateTextileNews().catch(() => null),
      (async () => {
        try {
          const sb = getServerClient();
          if (!sb) return [] as ExternalNewsItem[];
          const { data, error } = await sb
            .from('external_news')
            .select('*')
            .eq('is_approved', true)
            .order('published_at', { ascending: false })
            .limit(limit * 3);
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
    return combined.slice(0, limit);
  } catch (err) {
    console.error('external news aggregation failed:', err instanceof Error ? err.message : err);
    return [];
  }
}

/** Alias used by the Homepage live textile intelligence stream. */
export async function getTextileWireNews(limit = 5) {
  return getExternalNews(limit);
}
