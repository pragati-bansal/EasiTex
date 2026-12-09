import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST() {
  revalidateTag('wire-news');
  revalidateTag('editorial');
  revalidatePath('/');
  revalidatePath('/knowledge-hub');
  revalidatePath('/rss-feeds');
  return NextResponse.json({ ok: true });
}
