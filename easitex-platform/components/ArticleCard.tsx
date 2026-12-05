import Link from 'next/link';
import { formatDate } from '@/lib/format';
import { safeMediaUrl } from '@/lib/safe-url';
import type { Article } from '@/lib/types';

export default function ArticleCard({
  article,
  showImage = true,
}: {
  article: Article;
  showImage?: boolean;
}) {
  const cover = showImage ? safeMediaUrl(article.cover_image_url) : null;

  return (
    <article className="flex h-full flex-col border border-rule bg-paper transition-colors hover:border-forest">
      {cover && (
        <Link
          href={`/article/${article.slug}`}
          className="block aspect-[16/9] w-full overflow-hidden border-b border-rule bg-ivory"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.01]"
            referrerPolicy="no-referrer"
          />
        </Link>
      )}
      <div className="flex flex-1 flex-col p-6">
        <span className="self-start border border-forest/25 bg-sagemist px-2.5 py-0.5 text-[10px] font-semibold tracking-micro uppercase text-forest">
          {article.category}
        </span>
        <h3 className="mt-3 font-serif text-xl font-bold leading-snug tracking-editorial text-ink">
          <Link href={`/article/${article.slug}`} className="hover:text-forest">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-charcoal">{article.summary}</p>
        <p className="mt-auto pt-4 text-xs text-muted">
          <span className="font-medium text-ink">{article.author_name}</span>
          {' · '}
          {formatDate(article.published_at)}
          {' · '}
          {article.read_time_minutes} min read
        </p>
      </div>
    </article>
  );
}
