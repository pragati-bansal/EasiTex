import { NextRequest, NextResponse } from 'next/server';
import { revalidateEditorialPaths } from '@/app/actions';
import {
  assertSafePublicDestination,
  requireAdminRequest,
  setAdminAuthCookies,
} from '@/lib/admin-auth';
import { jsonError, safeErrorMessage } from '@/lib/api-error';
import { getCorsHeaders } from '@/lib/cors';
import { TEXTILE_FEEDS } from '@/lib/default-feeds';
import { checkRateLimit, getClientIp, tooManyRequestsResponse } from '@/lib/rate-limit';
import { rssFeedInputSchema, rssFeedPatchSchema, uuidSchema } from '@/lib/schemas';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req, 'POST, PATCH, DELETE, OPTIONS', true);
  const ip = getClientIp(req);
  const limit = checkRateLimit(`admin-feeds:${ip}`, { limit: 30, windowMs: 60 * 1000 });
  if (!limit.allowed) return tooManyRequestsResponse(limit, corsHeaders);

  const auth = await requireAdminRequest(req);
  if (!auth.ok) return auth.response;

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return jsonError('Invalid JSON request body.', 400, corsHeaders);
  }

  if (
    typeof raw === 'object' &&
    raw !== null &&
    (raw as { importDefaults?: unknown }).importDefaults === true
  ) {
    try {
      const rows = TEXTILE_FEEDS.map((f) => ({
        label: f.label,
        default_source_name: f.defaultSourceName,
        url: f.url,
        is_google_news: Boolean(f.isGoogleNews),
        is_active: true,
        skip_keyword_filter: Boolean(f.skipKeywordFilter),
      }));
      const { error } = await auth.userClient
        .from('rss_feeds')
        .upsert(rows, { onConflict: 'url', ignoreDuplicates: true });

      if (error) {
        return jsonError(
          safeErrorMessage(error, 'Could not import default feeds.'),
          500,
          corsHeaders,
        );
      }

      await revalidateEditorialPaths();
      const res = NextResponse.json({ ok: true, count: rows.length }, { headers: corsHeaders });
      if (auth.refreshedSession) setAdminAuthCookies(res, auth.refreshedSession);
      return res;
    } catch (err) {
      return jsonError(safeErrorMessage(err, 'Could not import default feeds.'), 500, corsHeaders);
    }
  }

  const parsed = rssFeedInputSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? 'Invalid RSS feed fields.', errors },
      { status: 400, headers: corsHeaders },
    );
  }

  const data = parsed.data;
  const safeHost = await assertSafePublicDestination(data.url);
  if (!safeHost) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Enter a valid public https:// or http:// RSS feed URL.',
        errors: { url: 'Enter a valid public https:// or http:// RSS feed URL.' },
      },
      { status: 400, headers: corsHeaders },
    );
  }

  const payload = {
    label: data.label,
    default_source_name: data.default_source_name,
    url: data.url,
    is_google_news: data.is_google_news,
    is_active: data.is_active,
    skip_keyword_filter: data.skip_keyword_filter,
    updated_at: new Date().toISOString(),
  };

  try {
    const { error } = data.id
      ? await auth.userClient.from('rss_feeds').update(payload).eq('id', data.id)
      : await auth.userClient.from('rss_feeds').insert(payload);

    if (error) {
      if (error.code === '23505') {
        return jsonError('That RSS feed URL is already registered.', 409, corsHeaders);
      }
      return jsonError(safeErrorMessage(error, 'Could not save RSS feed.'), 500, corsHeaders);
    }

    await revalidateEditorialPaths();
    const res = NextResponse.json({ ok: true }, { headers: corsHeaders });
    if (auth.refreshedSession) setAdminAuthCookies(res, auth.refreshedSession);
    return res;
  } catch (err) {
    return jsonError(safeErrorMessage(err, 'Could not save RSS feed.'), 500, corsHeaders);
  }
}

export async function PATCH(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req, 'POST, PATCH, DELETE, OPTIONS', true);
  const ip = getClientIp(req);
  const limit = checkRateLimit(`admin-feeds:${ip}`, { limit: 40, windowMs: 60 * 1000 });
  if (!limit.allowed) return tooManyRequestsResponse(limit, corsHeaders);

  const auth = await requireAdminRequest(req);
  if (!auth.ok) return auth.response;

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return jsonError('Invalid JSON request body.', 400, corsHeaders);
  }

  const parsed = rssFeedPatchSchema.safeParse(raw);
  if (!parsed.success) {
    return jsonError(parsed.error.issues[0]?.message ?? 'Invalid feed update.', 400, corsHeaders);
  }

  try {
    const { error } = await auth.userClient
      .from('rss_feeds')
      .update({ is_active: parsed.data.is_active, updated_at: new Date().toISOString() })
      .eq('id', parsed.data.id);

    if (error) {
      return jsonError(safeErrorMessage(error, 'Could not update RSS feed.'), 500, corsHeaders);
    }

    await revalidateEditorialPaths();
    const res = NextResponse.json({ ok: true }, { headers: corsHeaders });
    if (auth.refreshedSession) setAdminAuthCookies(res, auth.refreshedSession);
    return res;
  } catch (err) {
    return jsonError(safeErrorMessage(err, 'Could not update RSS feed.'), 500, corsHeaders);
  }
}

export async function DELETE(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req, 'POST, PATCH, DELETE, OPTIONS', true);
  const ip = getClientIp(req);
  const limit = checkRateLimit(`admin-feeds:${ip}`, { limit: 30, windowMs: 60 * 1000 });
  if (!limit.allowed) return tooManyRequestsResponse(limit, corsHeaders);

  const auth = await requireAdminRequest(req);
  if (!auth.ok) return auth.response;

  const idParam = req.nextUrl.searchParams.get('id') ?? '';
  const parsedId = uuidSchema.safeParse(idParam);
  if (!parsedId.success) {
    return jsonError('Invalid feed ID.', 400, corsHeaders);
  }

  try {
    const { error } = await auth.userClient.from('rss_feeds').delete().eq('id', parsedId.data);
    if (error) {
      return jsonError(safeErrorMessage(error, 'Could not remove RSS feed.'), 500, corsHeaders);
    }

    await revalidateEditorialPaths();
    const res = NextResponse.json({ ok: true }, { headers: corsHeaders });
    if (auth.refreshedSession) setAdminAuthCookies(res, auth.refreshedSession);
    return res;
  } catch (err) {
    return jsonError(safeErrorMessage(err, 'Could not remove RSS feed.'), 500, corsHeaders);
  }
}
