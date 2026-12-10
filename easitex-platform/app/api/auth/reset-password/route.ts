import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { readSupabaseEnv } from '@/lib/admin-auth';
import { jsonError } from '@/lib/api-error';
import { getCorsHeaders } from '@/lib/cors';
import {
  checkRateLimit,
  getClientIp,
  rateLimitHeaders,
  tooManyRequestsResponse,
} from '@/lib/rate-limit';
import { resetPasswordSchema } from '@/lib/schemas';
import { SITE } from '@/lib/site';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req, 'POST, OPTIONS', true);
  const ip = getClientIp(req);
  const limit = checkRateLimit(`auth-reset:${ip}`, { limit: 3, windowMs: 15 * 60 * 1000 });
  if (!limit.allowed) {
    return tooManyRequestsResponse(limit, corsHeaders);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonError('Invalid JSON request body.', 400, corsHeaders);
  }

  const parsed = resetPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(parsed.error.issues[0]?.message ?? 'Enter a valid email address.', 400, {
      ...corsHeaders,
      ...rateLimitHeaders(limit),
    });
  }

  const { url, anonKey } = readSupabaseEnv();
  if (url && anonKey) {
    try {
      const sb = createClient(url, anonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      await sb.auth.resetPasswordForEmail(parsed.data.email, {
        redirectTo: `${SITE.url}/admin`,
      });
    } catch {
      // Suppress internal auth errors to avoid account enumeration.
    }
  }

  return NextResponse.json(
    {
      ok: true,
      message: 'If an admin account exists for that email, a password reset link has been sent.',
    },
    { headers: { ...corsHeaders, ...rateLimitHeaders(limit) } },
  );
}
