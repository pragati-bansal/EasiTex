'use server';

import { getServerClient } from '@/lib/supabase';
import type { FormState } from '@/lib/types';
import { validateInquiry } from '@/lib/validation';

const val = (fd: FormData, k: string) =>
  typeof fd.get(k) === 'string' ? (fd.get(k) as string).trim() : '';

export async function submitInquiry(_prev: FormState, fd: FormData): Promise<FormState> {
  // Honeypot field for spam bots
  if (val(fd, 'website')) return { ok: true, message: 'Thank you.' };

  const kind = val(fd, 'kind');
  if (kind !== 'newsletter' && kind !== 'demo' && kind !== 'blueprint') {
    return { ok: false, message: 'Invalid submission type. Please reload and try again.' };
  }

  const input = {
    kind,
    name: val(fd, 'name'),
    email: val(fd, 'email'),
    company: val(fd, 'company'),
    message: val(fd, 'message'),
  };

  const errors = validateInquiry(input);
  if (Object.keys(errors).length) {
    return { ok: false, message: 'Please review the highlighted fields.', errors };
  }

  const sb = getServerClient();
  if (!sb) {
    return {
      ok: true,
      message:
        kind === 'demo'
          ? 'Demo request recorded (preview mode). Connect Supabase in .env.local to persist leads.'
          : kind === 'blueprint'
            ? 'Blueprint unlocked. Your download is ready below.'
            : 'Subscribed to EasiTex Intelligence briefings (preview mode).',
    };
  }

  if (kind === 'newsletter') {
    try {
      const { error } = await sb.from('subscribers').insert({
        email: input.email.toLowerCase(),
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

  try {
    const { error } = await sb.from('inquiries').insert({
      kind,
      name: input.name || null,
      email: input.email.toLowerCase(),
      company: input.company || null,
      message: input.message || null,
    });

    if (error) {
      return {
        ok: false,
        message: 'Could not save your request right now. Please try again in a moment.',
      };
    }
  } catch {
    return {
      ok: false,
      message: 'Could not save your request right now. Please try again in a moment.',
    };
  }

  return {
    ok: true,
    message:
      kind === 'demo'
        ? 'Request received. Our compliance engineering team will reach out within one business day.'
        : 'Access granted. Your blueprint checklist is ready to download.',
  };
}

export async function revalidateEditorialPaths(slug?: string) {
  const { revalidatePath } = await import('next/cache');
  revalidatePath('/');
  revalidatePath('/knowledge-hub');
  revalidatePath('/rss.xml');
  revalidatePath('/rss-wire.xml');
  if (slug) {
    revalidatePath(`/article/${slug}`);
  }
}
