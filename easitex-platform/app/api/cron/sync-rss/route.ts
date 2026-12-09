import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { readSupabaseEnv, requireAdminRequest } from '@/lib/admin-auth';
import { aggregateTextileNews } from '@/lib/rss-aggregator';

export const dynamic = 'force-dynamic';

async function upsertAggregated(sb: SupabaseClient) {
  const report = await aggregateTextileNews(sb);

  // Best-effort sync status update on configured `rss_feeds` rows
  const nowIso = new Date().toISOString();
  await Promise.allSettled(
    report.feedStatuses
      .filter((s) => Boolean(s.id))
      .map((s) =>
        sb
          .from('rss_feeds')
          .update({
            last_synced_at: nowIso,
            last_status: s.ok ? 'ok' : (s.error ?? 'error').slice(0, 160),
            last_item_count: s.itemCount,
          })
          .eq('id', s.id!),
      ),
  );

  if (report.items.length === 0) {
    return { ...report, persisted: 0 };
  }

  const rowsForDb = report.items.map(({ image_url: _omit, ...dbFields }) => dbFields);
  const { data, error } = await sb
    .from('external_news')
    .upsert(rowsForDb, { onConflict: 'source_url', ignoreDuplicates: true })
    .select('id');

  if (error) {
    throw new Error(error.message);
  }

  return {
    ...report,
    persisted: data?.length ?? 0,
  };
}

/** Scheduled Vercel Cron entrypoint (runs via vercel.json). */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim();
  if (secret) {
    const auth = req.headers.get('authorization');
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }
  }

  const { url, serviceKey } = readSupabaseEnv();
  if (!url || !serviceKey) {
    try {
      const preview = await aggregateTextileNews();
      return NextResponse.json({
        ok: true,
        mode: 'dry-run',
        message: 'Configure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY for automated cron persistence.',
        feedsAttempted: preview.feedsAttempted,
        feedsSucceeded: preview.feedsSucceeded,
        filteredCount: preview.filteredCount,
        feedsFailed: preview.feedsFailed,
      });
    } catch (err) {
      return NextResponse.json({
        ok: true,
        mode: 'dry-run-fallback',
        message: err instanceof Error ? err.message : 'Preview aggregation timed out cleanly.',
        feedsAttempted: 0,
        feedsSucceeded: 0,
        filteredCount: 0,
      });
    }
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
      feedsFailed: result.feedsFailed,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Cron sync failed' },
      { status: 500 },
    );
  }
}

/** Protected Admin on-demand sync triggered from /admin. */
export async function POST(req: NextRequest) {
  const auth = await requireAdminRequest(req);
  if (!auth.ok) return auth.response;

  try {
    const result = await upsertAggregated(auth.userClient);
    return NextResponse.json({
      ok: true,
      feedsAttempted: result.feedsAttempted,
      feedsSucceeded: result.feedsSucceeded,
      rawCount: result.rawCount,
      filteredCount: result.filteredCount,
      persisted: result.persisted,
      feedsFailed: result.feedsFailed,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Feed sync failed' },
      { status: 500 },
    );
  }
}
