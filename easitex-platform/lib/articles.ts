import { getServerClient } from './supabase';
import { SEED_ARTICLES } from './seed';
import type { Article, Category } from './types';

function sortEditorial(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => {
    if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
    const da = new Date(a.published_at ?? a.created_at).getTime();
    const db = new Date(b.published_at ?? b.created_at).getTime();
    return db - da;
  });
}

/**
 * Fetches published articles ordered with featured stories first, then published_at DESC.
 * Falls back to SEED_ARTICLES when Supabase is not configured or the query errors.
 */
export async function getPublishedArticles(limit?: number): Promise<Article[]> {
  const sb = getServerClient();
  if (sb) {
    let q = sb
      .from('articles')
      .select('*')
      .eq('published', true)
      .order('is_featured', { ascending: false })
      .order('published_at', { ascending: false });
    if (limit) q = q.limit(limit);
    const { data, error } = await q;
    if (!error && data) {
      return data as Article[];
    }
    console.error('articles query failed:', error?.message);
  }
  const sorted = sortEditorial(SEED_ARTICLES.filter((a) => a.published));
  return limit ? sorted.slice(0, limit) : sorted;
}

export async function getPublishedArticlesByCategory(category: Category): Promise<Article[]> {
  const sb = getServerClient();
  if (sb) {
    const { data, error } = await sb
      .from('articles')
      .select('*')
      .eq('published', true)
      .eq('category', category)
      .order('is_featured', { ascending: false })
      .order('published_at', { ascending: false });
    if (!error && data) {
      return data as Article[];
    }
    console.error('category query failed:', error?.message);
  }
  return sortEditorial(SEED_ARTICLES.filter((a) => a.published && a.category === category));
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const sb = getServerClient();
  if (sb) {
    const { data, error } = await sb
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();
    if (!error) return (data as Article | null) ?? null;
    console.error('article query failed:', error.message);
  }
  return SEED_ARTICLES.find((a) => a.slug === slug && a.published) ?? null;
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

export async function getPublishedBlueprints() {
  const { SEED_BLUEPRINTS } = await import('./seed');
  const sb = getServerClient();
  if (sb) {
    const { data, error } = await sb
      .from('blueprints')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      return data as import('./types').Blueprint[];
    }
  }
  return SEED_BLUEPRINTS;
}
