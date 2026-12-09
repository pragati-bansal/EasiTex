import type { Metadata } from 'next';
import KnowledgeHubWorkspace from '@/components/KnowledgeHubWorkspace';
import { getExternalNews, getPublishedArticles } from '@/lib/articles';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Knowledge Hub',
  description:
    'Searchable industry research library covering EU textile regulations, Indian mill decarbonization, certifications, circular material science, and dual RSS feeds.',
};

export default async function KnowledgeHubPage({
  searchParams,
}: {
  searchParams?: { q?: string; feed?: string };
}) {
  const [articles, wireItems] = await Promise.all([
    getPublishedArticles(),
    getExternalNews(12),
  ]);
  const initialQuery = typeof searchParams?.q === 'string' ? searchParams.q : '';
  const initialFeed = searchParams?.feed === 'owner' ? 'owner' : 'wire';

  return (
    <KnowledgeHubWorkspace
      articles={articles}
      wireItems={wireItems}
      initialQuery={initialQuery}
      initialFeed={initialFeed}
    />
  );
}
