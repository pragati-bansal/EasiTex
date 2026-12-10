'use server';

import { headers } from 'next/headers';
import { checkRateLimit, extractIpFromHeaders } from '@/lib/rate-limit';
import { inquirySchema } from '@/lib/schemas';
import { getAdminServiceClient, getServerClient } from '@/lib/supabase';
import type { FormState } from '@/lib/types';

const val = (fd: FormData, k: string) =>
  typeof fd.get(k) === 'string' ? (fd.get(k) as string).trim() : '';

export async function submitInquiry(_prev: FormState, fd: FormData): Promise<FormState> {
  // Honeypot field for spam bots
  if (val(fd, 'website')) return { ok: true, message: 'Thank you.' };

  const headerList = headers();
  const ip = extractIpFromHeaders(headerList);
  const rate = checkRateLimit(`inquiry:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!rate.allowed) {
    return {
      ok: false,
      message: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds and try again.`,
    };
  }

  const parsed = inquirySchema.safeParse({
    email: val(fd, 'email'),
    website: val(fd, 'website'),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: 'Please review the highlighted email field.',
      errors: {
        email: parsed.error.issues[0]?.message ?? 'Enter a valid email address.',
      },
    };
  }

  const sb = getAdminServiceClient() ?? getServerClient();
  if (!sb) {
    return {
      ok: true,
      message: 'Subscribed to EasiTex Intelligence briefings (preview mode).',
    };
  }

  try {
    const { error } = await sb.from('subscribers').insert({
      email: parsed.data.email,
      source: 'web',
    });

    if (error?.code === '23505') {
      return {
        ok: true,
        message: 'You are already subscribed to EasiTex briefings. Thank you.',
      };
    }
    if (error) {
      return {
        ok: false,
        message: 'Could not save your subscription right now. Please try again in a moment.',
      };
    }

    return {
      ok: true,
      message: 'You are subscribed. Look for our next textile intelligence dispatch.',
    };
  } catch {
    return {
      ok: false,
      message: 'Could not save your subscription right now. Please try again in a moment.',
    };
  }
}

export async function revalidateEditorialPaths(slug?: string) {
  const { revalidatePath, revalidateTag } = await import('next/cache');
  revalidateTag('editorial');
  revalidateTag('wire-news');
  revalidatePath('/');
  revalidatePath('/knowledge-hub');
  revalidatePath('/rss-feeds');
  revalidatePath('/rss.xml');
  revalidatePath('/rss-wire.xml');
  revalidatePath('/api/rss/outbound');
  revalidatePath('/api/search-index');
  if (slug) {
    revalidatePath(`/knowledge-hub/${slug}`);
    revalidatePath(`/article/${slug}`);
  }
}
