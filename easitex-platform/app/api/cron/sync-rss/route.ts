import crypto from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import {
  readSupabaseEnv,
  requireAdminRequest,
  setAdminAuthCookies,
} from '@/lib/admin-auth';
import { jsonError, safeErrorMessage } from '@/lib/api-error';
import { getCorsHeaders } from '@/lib/cors';
import { checkRateLimit, getClientIp, tooManyRequestsResponse } from '@/lib/rate-limit';
import { aggregateTextileNews } from '@/lib/rss-aggregator';

export const dynamic = 'force-dynamic';

function timingSafeBearerMatch(authHeader: string | null, secret: string): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const provided = Buffer.from(authHeader.slice(7).trim(), 'utf8');
  const expected = Buffer.from(secret, 'utf8');
  if (provided.length !== expected.length) return false;
  return crypto.timingSafeEqual(provided, expected);
}

async function upsertAggregated(sb: SupabaseClient) {
  const report = await aggregateTextileNews(sb);

  const nowIso = new Date().toISOString();
  await Promise.allSettled(
    report.feedStatuses
      .filter((s) => Boolean(s.id))
      .map((s) =>
        sb
          .from('rss_feeds')
          .update({
            last_synced_at: nowIso,
            last_status: s.ok ? 'ok' : 'sync_error',
            last_item_count: s.itemCount,
          })
          .eq('id', s.id!),
      ),
  );

  if (report.items.length === 0) {
    return { ...report, persisted: 0 };
  }

  const rowsForDb = report.items.map(({ image_url: _omit, ...dbFields }) => dbFields);
  let { data, error } = await sb
    .from('external_news')
    .upsert(rowsForDb, { onConflict: 'source_url', ignoreDuplicates: true })
    .select('id');

  if (error && error.message?.includes('feed_target')) {
    const legacyRows = rowsForDb.map(({ feed_target: _drop, ...rest }) => rest);
    const retry = await sb
      .from('external_news')
      .upsert(legacyRows, { onConflict: 'source_url', ignoreDuplicates: true })
      .select('id');
    data = retry.data;
    error = retry.error;
  }

  if (error) {
    throw new Error('Database persistence failed');
  }

  return {
    ...report,
    persisted: data?.length ?? 0,
  };
}

/** Scheduled Vercel Cron entrypoint (runs via vercel.json). Fails closed without CRON_SECRET. */
export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`cron-sync:${ip}`, { limit: 10, windowMs: 60 * 1000 });
  if (!limit.allowed) return tooManyRequestsResponse(limit);

  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) {
    return jsonError('Cron endpoint is not configured.', 503);
  }

  if (!timingSafeBearerMatch(req.headers.get('authorization'), secret)) {
    return jsonError('Unauthorized', 401);
  }

  const { url, serviceKey } = readSupabaseEnv();
  if (!url || !serviceKey) {
    return jsonError('Supabase service credentials are not configured.', 503);
  }

  try {
    const adminClient = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const result = await upsertAggregated(adminClient);
    return NextResponse.json({
      ok: true,
      mode: 'persisted',
      feedsAttempted: result.feedsAttempted,
      feedsSucceeded: result.feedsSucceeded,
      filteredCount: result.filteredCount,
      persisted: result.persisted,
    });
  } catch (err) {
    return jsonError(safeErrorMessage(err, 'Cron sync failed.'), 500);
  }
}

/** Protected Admin on-demand sync triggered from /admin. */
export async function POST(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req, 'POST, OPTIONS', true);
  const ip = getClientIp(req);
  const limit = checkRateLimit(`admin-sync:${ip}`, { limit: 10, windowMs: 60 * 1000 });
  if (!limit.allowed) return tooManyRequestsResponse(limit, corsHeaders);

  const auth = await requireAdminRequest(req);
  if (!auth.ok) return auth.response;

  try {
    const result = await upsertAggregated(auth.userClient);
    const res = NextResponse.json(
      {
        ok: true,
        feedsAttempted: result.feedsAttempted,
        feedsSucceeded: result.feedsSucceeded,
        rawCount: result.rawCount,
        filteredCount: result.filteredCount,
        persisted: result.persisted,
        feedsFailed: result.feedsFailed.map((f) => ({ label: f.label, reason: 'Feed fetch failed' })),
      },
      { headers: corsHeaders },
    );
    if (auth.refreshedSession) setAdminAuthCookies(res, auth.refreshedSession);
    return res;
  } catch (err) {
    return jsonError(safeErrorMessage(err, 'Feed sync failed.'), 500, corsHeaders);
  }
}
