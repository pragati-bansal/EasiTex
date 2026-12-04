import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleCard from '@/components/ArticleCard';
import { getPublishedArticlesByCategory } from '@/lib/articles';
import { CATEGORY_DESCRIPTIONS, slugToCategory } from '@/lib/categories';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const category = slugToCategory(params.slug);
  if (!category) return { title: 'Section not found' };
  return {
    title: category,
    description: CATEGORY_DESCRIPTIONS[category],
  };
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const category = slugToCategory(params.slug);
  if (!category) notFound();

  const articles = await getPublishedArticlesByCategory(category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12">
      <header className="border-b border-ink pb-6">
        <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
          Editorial Section
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold tracking-editorial text-ink sm:text-5xl">
          {category}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal">
          {CATEGORY_DESCRIPTIONS[category]}
        </p>
      </header>

      <div className="mt-4 flex items-center justify-between text-xs text-muted">
        <span className="tracking-micro uppercase">
          {articles.length} {articles.length === 1 ? 'dispatch' : 'dispatches'}
        </span>
        <Link href="/knowledge-hub" className="font-medium text-forest hover:underline">
          Browse Knowledge Hub →
        </Link>
      </div>

      {articles.length > 0 ? (
        <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="mt-10 border border-dashed border-rule bg-white p-10 text-center">
          <p className="font-serif text-xl text-ink">No dispatches filed under {category} yet.</p>
          <Link href="/" className="mt-3 inline-block text-sm font-medium text-forest hover:underline">
            Return to Front Page
          </Link>
        </div>
      )}
    </div>
  );
}
