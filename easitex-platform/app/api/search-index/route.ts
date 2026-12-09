import { NextResponse } from 'next/server';
import { getPublishedArticles } from '@/lib/articles';

export const dynamic = 'force-dynamic';

export async function GET() {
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
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  });
}
