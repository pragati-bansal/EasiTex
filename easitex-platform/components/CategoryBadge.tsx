import Link from 'next/link';
import { categoryToSlug } from '@/lib/categories';
import type { Category } from '@/lib/types';

export default function CategoryBadge({
  category,
  linked = false,
}: {
  category: Category;
  linked?: boolean;
}) {
  const cls = 'inline-block text-[11px] font-semibold tracking-micro uppercase text-forest';
  if (linked) {
    return (
      <Link href={`/category/${categoryToSlug(category)}`} className={`${cls} hover:underline`}>
        {category}
      </Link>
    );
  }
  return <span className={cls}>{category}</span>;
}
