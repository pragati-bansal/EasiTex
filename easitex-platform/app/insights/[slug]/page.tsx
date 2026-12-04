import { redirect } from 'next/navigation';

export default function InsightsArticleRedirect({ params }: { params: { slug: string } }) {
  redirect(`/article/${params.slug}`);
}
