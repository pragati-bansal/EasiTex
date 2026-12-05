import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { aggregateTextileNews } from '@/lib/rss-aggregator';

export const dynamic = 'force-dynamic';

function envConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return {
    url: url && !url.includes('YOUR-PROJECT') ? url : null,
    anonKey: anonKey && !anonKey.includes('YOUR-ANON-KEY') ? anonKey : null,
    serviceKey: serviceKey || null,
  };
}

async function upsertAggregated(sb: SupabaseClient) {
  const report = await aggregateTextileNews();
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

/** Scheduled Vercel Cron entrypoint (runs every 6 hours via vercel.json). */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim();
  if (secret) {
    const auth = req.headers.get('authorization');
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }
  }

  const { url, serviceKey } = envConfig();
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
  const { url, anonKey } = envConfig();
  if (!url || !anonKey) {
    return NextResponse.json(
      { ok: false, error: 'Supabase environment variables are not configured.' },
      { status: 400 },
    );
  }

  const authHeader = req.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return NextResponse.json({ ok: false, error: 'Missing admin session token.' }, { status: 401 });
  }
  const token = authHeader.slice(7).trim();

  const userClient = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });

  const {
    data: { user },
    error: authError,
  } = await userClient.auth.getUser(token);

  if (authError || !user) {
    return NextResponse.json({ ok: false, error: 'Invalid or expired session.' }, { status: 401 });
  }

  const { data: adminRow } = await userClient
    .from('admins')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!adminRow) {
    return NextResponse.json({ ok: false, error: 'Admin role required.' }, { status: 403 });
  }

  try {
    const result = await upsertAggregated(userClient);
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
