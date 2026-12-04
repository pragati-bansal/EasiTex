import MainNavClient, { type SearchableArticle } from './MainNavClient';
import { getPublishedArticles } from '@/lib/articles';

export default async function Navbar() {
  const articles = await getPublishedArticles();
  const searchable: SearchableArticle[] = articles.map((a) => ({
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

  return <MainNavClient articles={searchable} />;
}
