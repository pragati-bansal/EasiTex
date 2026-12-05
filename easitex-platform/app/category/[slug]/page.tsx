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
    <div>
      <section className="border-b border-rule bg-ivory py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <header className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Editorial Section
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold leading-[1.12] tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              {category}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal">
              {CATEGORY_DESCRIPTIONS[category]}
            </p>
          </header>
        </div>
      </section>

      <section className="bg-sagemist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
            <span className="font-semibold tracking-micro uppercase">
              {articles.length} {articles.length === 1 ? 'dispatch' : 'dispatches'}
            </span>
            <Link
              href="/knowledge-hub"
              className="font-semibold tracking-micro uppercase text-forest hover:underline"
            >
              Browse Knowledge Hub →
            </Link>
          </div>

          {articles.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-dashed border-rule bg-paper p-10 text-center">
              <p className="font-serif text-xl text-ink">No dispatches filed under {category} yet.</p>
              <Link
                href="/"
                className="mt-3 inline-block text-xs font-semibold tracking-micro uppercase text-forest hover:underline"
              >
                Return to Home →
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
