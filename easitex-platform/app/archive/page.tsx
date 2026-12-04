import { redirect } from 'next/navigation';

export default function ArchiveRedirectPage({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const q = typeof searchParams?.q === 'string' ? `?q=${encodeURIComponent(searchParams.q)}` : '';
  redirect(`/knowledge-hub${q}`);
}
