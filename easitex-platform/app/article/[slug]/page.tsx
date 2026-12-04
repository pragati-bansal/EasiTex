import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleCard from '@/components/ArticleCard';
import SafeHtml from '@/components/SafeHtml';
import ShareButton from '@/components/ShareButton';
import { getArticleBySlug, getRelatedArticles } from '@/lib/articles';
import { categoryToSlug } from '@/lib/categories';
import { formatDate } from '@/lib/format';
import { safeMediaUrl } from '@/lib/safe-url';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug);
  if (!article) return { title: 'Article not found' };

  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: 'article',
      publishedTime: article.published_at ?? undefined,
      authors: [article.author_name],
    },
  };
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article, 3);
  const cover = safeMediaUrl(article.cover_image_url);
  const categorySlug = categoryToSlug(article.category);

  return (
    <div className="bg-white">
      <article className="mx-auto max-w-4xl px-4 pb-16 pt-10 sm:px-8 sm:pt-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted">
          <Link href="/" className="hover:text-ink hover:underline">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/knowledge-hub" className="hover:text-ink hover:underline">
            Knowledge Hub
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${categorySlug}`} className="font-semibold text-forest hover:underline">
            {article.category}
          </Link>
        </nav>

        {/* Article Header */}
        <header className="mx-auto max-w-[68ch]">
          <Link
            href={`/category/${categorySlug}`}
            className="inline-block border border-forest/25 bg-sagemist px-3 py-1 text-[11px] font-semibold tracking-micro uppercase text-forest hover:bg-sage"
          >
            {article.category}
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-[1.12] tracking-editorial text-slateink sm:text-4xl lg:text-[2.7rem]">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-charcoal sm:text-xl">{article.summary}</p>

          <div className="my-7 flex flex-wrap items-center justify-between gap-4 border-y border-rule py-4 text-xs text-muted">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-slateink">By {article.author_name}</span>
              {article.source_attribution && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{article.source_attribution}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <time dateTime={article.published_at ?? undefined}>
                {formatDate(article.published_at)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{article.read_time_minutes} min read</span>
            </div>
            <ShareButton title={article.title} />
          </div>
        </header>

        {/* Cover Image */}
        {cover && (
          <figure className="mx-auto mb-10 max-w-3xl">
            <div className="overflow-hidden rounded-xl border border-rule bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cover}
                alt={article.title}
                className="aspect-video w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-muted">
              {article.source_attribution
                ? `${article.source_attribution} — ${article.category} intelligence graphic.`
                : `${article.category} briefing illustration.`}
            </figcaption>
          </figure>
        )}

        {/* Sanitized Prose Body */}
        <div className="mx-auto max-w-[68ch]">
          <SafeHtml html={article.content} />

          {/* Topic Tags */}
          {article.tags.length > 0 && (
            <div className="mt-12 border-t border-rule pt-6">
              <p className="text-[11px] font-semibold tracking-micro uppercase text-muted">
                Topics &amp; Keywords
              </p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Article tags">
                {article.tags.map((tag) => (
                  <li key={tag}>
                    <Link
                      href={`/knowledge-hub?q=${encodeURIComponent(tag)}`}
                      className="inline-block rounded-full border border-rule bg-white px-3.5 py-1 text-xs font-medium text-charcoal transition-colors hover:border-forest hover:text-forest"
                    >
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="border-t border-rule bg-sagemist py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-serif text-2xl font-bold tracking-editorial text-ink">
                More in {article.category}
              </h2>
              <Link
                href="/knowledge-hub"
                className="text-sm font-semibold text-ink hover:underline"
              >
                Browse Knowledge Hub →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ArticleCard key={r.id} article={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
