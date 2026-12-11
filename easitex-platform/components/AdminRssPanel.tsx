'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { formatDate } from '@/lib/format';
import {
  WIRE_CATEGORIES,
  type ExternalNewsItem,
  type FeedTarget,
  type RssFeedRecord,
  type WireCategory,
} from '@/lib/types';
import { validateRssFeed } from '@/lib/validation';

type FeedDraft = {
  id: string | null;
  label: string;
  default_source_name: string;
  url: string;
  feed_target: FeedTarget;
  is_google_news: boolean;
  is_active: boolean;
  skip_keyword_filter: boolean;
};

const EMPTY_FEED: FeedDraft = {
  id: null,
  label: '',
  default_source_name: '',
  url: '',
  feed_target: 'wire',
  is_google_news: false,
  is_active: true,
  skip_keyword_filter: false,
};

type WireDraft = {
  title: string;
  source_name: string;
  source_url: string;
  category: WireCategory;
  feed_target: FeedTarget;
};

const EMPTY_WIRE: WireDraft = {
  title: '',
  source_name: '',
  source_url: '',
  category: 'Regulations',
  feed_target: 'wire',
};

const fieldCls =
  'min-h-[42px] w-full border border-rule bg-paper px-3.5 py-2 text-sm text-ink placeholder:text-muted focus:border-forest focus:outline-none';

export default function AdminRssPanel({
  feeds,
  feedsTableMissing,
  wireItems,
  syncingWire,
  onSyncAll,
  onNotice,
  onReload,
}: {
  feeds: RssFeedRecord[];
  feedsTableMissing: boolean;
  wireItems: ExternalNewsItem[];
  syncingWire: boolean;
  onSyncAll: () => Promise<void>;
  onNotice: (n: { ok: boolean; text: string } | null) => void;
  onReload: () => Promise<void>;
}) {
  const router = useRouter();
  const [feedDraft, setFeedDraft] = useState<FeedDraft>(EMPTY_FEED);
  const [feedErrors, setFeedErrors] = useState<Record<string, string>>({});
  const [savingFeed, setSavingFeed] = useState(false);
  const [testingFeed, setTestingFeed] = useState(false);
  const [seedingDefaults, setSeedingDefaults] = useState(false);
  const [testPreview, setTestPreview] = useState<{
    ok: boolean;
    message: string;
    items?: { title: string; source_name: string; category: string; source_url: string }[];
  } | null>(null);

  const [wireDraft, setWireDraft] = useState<WireDraft>(EMPTY_WIRE);
  const [showManualWire, setShowManualWire] = useState(false);
  const [savingWire, setSavingWire] = useState(false);

  async function saveFeed(e: FormEvent) {
    e.preventDefault();
    if (savingFeed) return;

    const errs = validateRssFeed(feedDraft);
    setFeedErrors(errs);
    if (Object.keys(errs).length) return;

    setSavingFeed(true);
    onNotice(null);

    const payload = {
      id: feedDraft.id,
      label: feedDraft.label.trim(),
      default_source_name: feedDraft.default_source_name.trim(),
      url: feedDraft.url.trim(),
      feed_target: feedDraft.feed_target,
      is_google_news: feedDraft.is_google_news,
      is_active: feedDraft.is_active,
      skip_keyword_filter: feedDraft.skip_keyword_filter,
    };

    try {
      const res = await fetch('/api/admin/feeds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        errors?: Record<string, string>;
      };

      setSavingFeed(false);
      if (!res.ok || !json.ok) {
        if (json.errors) setFeedErrors(json.errors);
        onNotice({
          ok: false,
          text: json.error ?? 'Could not save RSS feed.',
        });
        return;
      }

      onNotice({
        ok: true,
        text: feedDraft.id
          ? `Updated RSS feed "${payload.label}". Click "Sync All Active Feeds Now" to pull latest items.`
          : `Added RSS feed "${payload.label}". Click "Sync All Active Feeds Now" to pull latest items.`,
      });
      setFeedDraft(EMPTY_FEED);
      setTestPreview(null);
      await onReload();
      router.refresh();
    } catch {
      setSavingFeed(false);
      onNotice({ ok: false, text: 'Could not save RSS feed.' });
    }
  }

  async function testFeedUrl(target?: {
    url: string;
    label: string;
    default_source_name: string;
    is_google_news: boolean;
    skip_keyword_filter: boolean;
  }) {
    const candidate = target ?? feedDraft;
    const url = candidate.url.trim();
    if (!url) {
      setFeedErrors((prev) => ({ ...prev, url: 'Enter a feed URL to test first.' }));
      return;
    }

    setTestingFeed(true);
    setTestPreview(null);
    try {
      const res = await fetch('/api/admin/test-feed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          label: candidate.label,
          default_source_name: candidate.default_source_name,
          is_google_news: candidate.is_google_news,
          skip_keyword_filter: candidate.skip_keyword_filter,
        }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        count?: number;
        error?: string;
        preview?: { title: string; source_name: string; category: string; source_url: string }[];
      };
      if (!res.ok || !json.ok) {
        setTestPreview({ ok: false, message: json.error ?? 'Failed to fetch or parse RSS XML.' });
      } else {
        setTestPreview({
          ok: true,
          message: `Valid feed: ${json.count ?? 0} matching items parsed.`,
          items: json.preview ?? [],
        });
      }
    } catch {
      setTestPreview({
        ok: false,
        message: 'Test request failed.',
      });
    } finally {
      setTestingFeed(false);
    }
  }

  async function importDefaultFeeds() {
    if (seedingDefaults) return;
    setSeedingDefaults(true);
    onNotice(null);

    try {
      const res = await fetch('/api/admin/feeds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ importDefaults: true }),
      });
      const json = (await res.json()) as { ok?: boolean; count?: number; error?: string };
      setSeedingDefaults(false);
      if (!res.ok || !json.ok) {
        onNotice({ ok: false, text: json.error ?? 'Could not import default feeds.' });
      } else {
        onNotice({ ok: true, text: `Imported ${json.count ?? 6} default textile RSS feeds.` });
        await onReload();
        router.refresh();
      }
    } catch {
      setSeedingDefaults(false);
      onNotice({ ok: false, text: 'Could not import default feeds.' });
    }
  }

  async function toggleFeedActive(feed: RssFeedRecord) {
    try {
      const res = await fetch('/api/admin/feeds', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: feed.id, is_active: !feed.is_active }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        onNotice({ ok: false, text: json.error ?? 'Could not update feed.' });
      } else {
        onNotice({
          ok: true,
          text: feed.is_active
            ? `Paused "${feed.label}". It will be skipped during RSS aggregation.`
            : `Activated "${feed.label}".`,
        });
        await onReload();
        router.refresh();
      }
    } catch {
      onNotice({ ok: false, text: 'Could not update feed.' });
    }
  }

  async function deleteFeed(feed: RssFeedRecord) {
    if (!window.confirm(`Remove RSS feed "${feed.label}"?`)) return;
    try {
      const res = await fetch(`/api/admin/feeds?id=${encodeURIComponent(feed.id)}`, {
        method: 'DELETE',
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        onNotice({ ok: false, text: json.error ?? 'Could not remove RSS feed.' });
      } else {
        if (feedDraft.id === feed.id) setFeedDraft(EMPTY_FEED);
        onNotice({ ok: true, text: `Removed RSS feed "${feed.label}".` });
        await onReload();
        router.refresh();
      }
    } catch {
      onNotice({ ok: false, text: 'Could not remove RSS feed.' });
    }
  }

  function editFeed(feed: RssFeedRecord) {
    setFeedDraft({
      id: feed.id,
      label: feed.label,
      default_source_name: feed.default_source_name,
      url: feed.url,
      feed_target: feed.feed_target === 'owner' ? 'owner' : 'wire',
      is_google_news: feed.is_google_news,
      is_active: feed.is_active,
      skip_keyword_filter: feed.skip_keyword_filter,
    });
    setFeedErrors({});
    setTestPreview(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function toggleFeedTarget(feed: RssFeedRecord) {
    const nextTarget: FeedTarget = feed.feed_target === 'owner' ? 'wire' : 'owner';
    try {
      const res = await fetch('/api/admin/feeds', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: feed.id, feed_target: nextTarget }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        onNotice({ ok: false, text: json.error ?? 'Could not move feed.' });
      } else {
        onNotice({
          ok: true,
          text:
            nextTarget === 'owner'
              ? `Routed "${feed.label}" to EasiTex Owner Feed.`
              : `Routed "${feed.label}" to Inbound Live Wire.`,
        });
        await onReload();
        router.refresh();
      }
    } catch {
      onNotice({ ok: false, text: 'Could not update feed destination.' });
    }
  }

  async function addManualWireItem(e: FormEvent) {
    e.preventDefault();
    if (savingWire) return;
    const title = wireDraft.title.trim();
    const source_name = wireDraft.source_name.trim();
    const source_url = wireDraft.source_url.trim();

    if (title.length < 5 || !source_name || !/^https?:\/\//i.test(source_url)) {
      onNotice({
        ok: false,
        text: 'Enter a headline (5+ chars), source name, and valid https:// URL for the wire item.',
      });
      return;
    }

    setSavingWire(true);
    try {
      const res = await fetch('/api/admin/wire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          source_name,
          source_url,
          category: wireDraft.category,
          feed_target: wireDraft.feed_target,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      setSavingWire(false);

      if (!res.ok || !json.ok) {
        onNotice({ ok: false, text: json.error ?? 'Could not add wire item.' });
        return;
      }

      setWireDraft(EMPTY_WIRE);
      setShowManualWire(false);
      onNotice({ ok: true, text: 'Added manual dispatch to Global Textile Wire.' });
      await onReload();
      router.refresh();
    } catch {
      setSavingWire(false);
      onNotice({ ok: false, text: 'Could not add wire item.' });
    }
  }

  async function toggleWireApproval(item: ExternalNewsItem) {
    try {
      const res = await fetch('/api/admin/wire', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id, is_approved: !item.is_approved }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        onNotice({ ok: false, text: json.error ?? 'Could not update wire item.' });
      } else {
        await onReload();
        router.refresh();
      }
    } catch {
      onNotice({ ok: false, text: 'Could not update wire item.' });
    }
  }

  async function toggleWireTarget(item: ExternalNewsItem) {
    const nextTarget: FeedTarget = item.feed_target === 'owner' ? 'wire' : 'owner';
    try {
      const res = await fetch('/api/admin/wire', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id, feed_target: nextTarget }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        onNotice({ ok: false, text: json.error ?? 'Could not move dispatch.' });
      } else {
        await onReload();
        router.refresh();
      }
    } catch {
      onNotice({ ok: false, text: 'Could not move dispatch.' });
    }
  }

  async function deleteWireItem(item: ExternalNewsItem) {
    if (!window.confirm(`Delete wire item "${item.title}"?`)) return;
    try {
      const res = await fetch(`/api/admin/wire?id=${encodeURIComponent(item.id)}`, {
        method: 'DELETE',
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        onNotice({ ok: false, text: json.error ?? 'Could not delete wire item.' });
      } else {
        onNotice({ ok: true, text: 'Wire dispatch deleted.' });
        await onReload();
        router.refresh();
      }
    } catch {
      onNotice({ ok: false, text: 'Could not delete wire item.' });
    }
  }

  return (
    <div className="space-y-10">
      {/* 1. RSS Feed Sources Manager */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
          <div>
            <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
              Inbound RSS Sources
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
              Manage RSS &amp; Atom Feed URLs ({feeds.length})
            </h2>
            <p className="mt-1 text-xs text-muted">
              Feeds configured here power the homepage Live Textile Intelligence stream,{' '}
              <code className="border border-rule bg-ivory px-1">/rss-wire.xml</code>,{' '}
              <code className="border border-rule bg-ivory px-1">/rss.xml</code>, and daily cron syncs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {!feedsTableMissing && feeds.length === 0 && (
              <button
                type="button"
                onClick={importDefaultFeeds}
                disabled={seedingDefaults}
                className="min-h-[40px] border border-ink px-4 py-2 text-xs font-semibold tracking-micro uppercase text-ink hover:bg-sagemist disabled:opacity-60"
              >
                {seedingDefaults ? 'Importing…' : 'Load 6 Default Feeds'}
              </button>
            )}
            <button
              type="button"
              onClick={onSyncAll}
              disabled={syncingWire}
              className="min-h-[40px] rounded-full bg-forest px-5 py-2 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink disabled:opacity-60"
            >
              {syncingWire ? 'Syncing Feeds…' : 'Sync All Active Feeds Now'}
            </button>
          </div>
        </div>

        {feedsTableMissing ? (
          <div className="mt-6 border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
            <p className="font-semibold">
              The <code>public.rss_feeds</code> table has not been created in Supabase yet.
            </p>
            <p className="mt-1 text-xs leading-relaxed">
              Run the updated <code>supabase/schema.sql</code> script in your Supabase SQL Editor to
              enable adding, editing, pausing, and deleting RSS feed URLs directly from this
              dashboard. Until then, syncing uses the 6 built-in default textile feeds.
            </p>
          </div>
        ) : (
          <>
            {/* Add / Edit Feed Form */}
            <form onSubmit={saveFeed} noValidate className="mt-6 grid gap-4 border border-rule bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-rule pb-3">
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {feedDraft.id ? 'Edit RSS Feed Source' : 'Add New RSS Feed Source'}
                </h3>
                {feedDraft.id && (
                  <button
                    type="button"
                    onClick={() => {
                      setFeedDraft(EMPTY_FEED);
                      setFeedErrors({});
                      setTestPreview(null);
                    }}
                    className="text-xs font-semibold tracking-micro uppercase text-muted hover:text-ink"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="rss-label" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    Feed Label
                  </label>
                  <input
                    id="rss-label"
                    value={feedDraft.label}
                    placeholder="e.g. Fibre2Fashion Sustainability"
                    className={fieldCls}
                    onChange={(e) => setFeedDraft((d) => ({ ...d, label: e.target.value }))}
                  />
                  {feedErrors.label && <p className="mt-1 text-xs text-red-700">{feedErrors.label}</p>}
                </div>

                <div>
                  <label htmlFor="rss-source" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    Default Source Attribution
                  </label>
                  <input
                    id="rss-source"
                    value={feedDraft.default_source_name}
                    placeholder="e.g. Fibre2Fashion"
                    className={fieldCls}
                    onChange={(e) =>
                      setFeedDraft((d) => ({ ...d, default_source_name: e.target.value }))
                    }
                  />
                  {feedErrors.default_source_name && (
                    <p className="mt-1 text-xs text-red-700">{feedErrors.default_source_name}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label htmlFor="rss-url" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    RSS / Atom XML URL
                  </label>
                  <input
                    id="rss-url"
                    type="url"
                    value={feedDraft.url}
                    placeholder="https://example.com/feed.xml"
                    className={`${fieldCls} font-mono text-xs`}
                    onChange={(e) => setFeedDraft((d) => ({ ...d, url: e.target.value }))}
                  />
                  {feedErrors.url && <p className="mt-1 text-xs text-red-700">{feedErrors.url}</p>}
                </div>

                <div>
                  <label htmlFor="rss-target" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    Site Placement
                  </label>
                  <select
                    id="rss-target"
                    value={feedDraft.feed_target}
                    onChange={(e) =>
                      setFeedDraft((d) => ({
                        ...d,
                        feed_target: e.target.value === 'owner' ? 'owner' : 'wire',
                      }))
                    }
                    className={fieldCls}
                  >
                    <option value="wire">01 · Inbound Live Wire</option>
                    <option value="owner">02 · EasiTex Owner Feed</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-rule pt-3 text-xs font-medium text-ink">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={feedDraft.is_active}
                    onChange={(e) => setFeedDraft((d) => ({ ...d, is_active: e.target.checked }))}
                    className="h-4 w-4 accent-forest"
                  />
                  Active in live wire &amp; sync
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={feedDraft.is_google_news}
                    onChange={(e) =>
                      setFeedDraft((d) => ({ ...d, is_google_news: e.target.checked }))
                    }
                    className="h-4 w-4 accent-forest"
                  />
                  Google News RSS format (split &ldquo;- Source&rdquo;)
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={feedDraft.skip_keyword_filter}
                    onChange={(e) =>
                      setFeedDraft((d) => ({ ...d, skip_keyword_filter: e.target.checked }))
                    }
                    className="h-4 w-4 accent-forest"
                  />
                  Bypass textile keyword filter (include all items from this feed)
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={savingFeed}
                  className="min-h-[40px] bg-forest px-5 py-2 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink disabled:opacity-60"
                >
                  {savingFeed
                    ? 'Saving Feed…'
                    : feedDraft.id
                      ? 'Save Feed Changes'
                      : 'Add Feed Source'}
                </button>
                <button
                  type="button"
                  onClick={() => testFeedUrl()}
                  disabled={testingFeed}
                  className="min-h-[40px] border border-ink px-4 py-2 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-sagemist disabled:opacity-60"
                >
                  {testingFeed ? 'Testing XML…' : 'Test Feed URL'}
                </button>
              </div>

              {testPreview && (
                <div
                  className={`border p-4 text-xs ${
                    testPreview.ok
                      ? 'border-forest/30 bg-sagemist/40 text-ink'
                      : 'border-red-300 bg-red-50 text-red-800'
                  }`}
                >
                  <p className="font-semibold">{testPreview.message}</p>
                  {testPreview.items && testPreview.items.length > 0 && (
                    <ul className="mt-2 divide-y divide-rule border-t border-rule">
                      {testPreview.items.map((item) => (
                        <li key={item.source_url} className="py-2">
                          <span className="font-semibold text-forest">[{item.category}]</span>{' '}
                          <span className="text-muted">{item.source_name}:</span> {item.title}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </form>

            {/* Configured Feeds List */}
            <ul className="mt-6 divide-y divide-rule border border-rule bg-white">
              {feeds.length === 0 && (
                <li className="p-6 text-sm text-muted">
                  No RSS feeds saved in <code>rss_feeds</code> yet. Add a feed above or click
                  &ldquo;Load 6 Default Feeds&rdquo;.
                </li>
              )}
              {feeds.map((feed) => (
                <li
                  key={feed.id}
                  className="flex flex-wrap items-center justify-between gap-4 p-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold tracking-micro uppercase">
                      <span
                        className={`border px-2 py-0.5 ${
                          feed.is_active
                            ? 'border-forest/40 bg-sagemist text-forest'
                            : 'border-rule bg-ivory text-muted'
                        }`}
                      >
                        {feed.is_active ? 'Active' : 'Paused'}
                      </span>
                      <span
                        className={`border px-2 py-0.5 ${
                          feed.feed_target === 'owner'
                            ? 'border-forest bg-forest text-white'
                            : 'border-rule bg-ivory text-charcoal'
                        }`}
                      >
                        {feed.feed_target === 'owner' ? '02 · Owner Feed' : '01 · Live Wire'}
                      </span>
                      {feed.is_google_news && (
                        <span className="border border-rule bg-ivory px-2 py-0.5 text-charcoal">
                          Google News
                        </span>
                      )}
                      {feed.skip_keyword_filter && (
                        <span className="border border-rule bg-ivory px-2 py-0.5 text-charcoal">
                          Unfiltered
                        </span>
                      )}
                      <span className="text-muted">{feed.default_source_name}</span>
                    </div>
                    <p className="mt-1.5 font-serif text-lg font-semibold text-ink">
                      {feed.label}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-xs text-muted">{feed.url}</p>
                    <p className="mt-1 text-[11px] text-muted">
                      {feed.last_synced_at
                        ? `Last synced ${formatDate(feed.last_synced_at)} · ${feed.last_item_count} items · status: ${feed.last_status ?? 'ok'}`
                        : 'Not synced via dashboard yet'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => testFeedUrl(feed)}
                      disabled={testingFeed}
                      className="border border-rule px-3 py-1.5 text-charcoal hover:border-ink"
                    >
                      Test
                    </button>
                    <button
                      type="button"
                      onClick={() => editFeed(feed)}
                      className="border border-rule px-3 py-1.5 text-charcoal hover:border-ink"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFeedTarget(feed)}
                      className="border border-rule px-3 py-1.5 text-charcoal hover:border-ink"
                    >
                      {feed.feed_target === 'owner' ? 'Move to Live Wire' : 'Move to Owner Feed'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFeedActive(feed)}
                      className="border border-rule px-3 py-1.5 text-charcoal hover:border-ink"
                    >
                      {feed.is_active ? 'Pause' : 'Activate'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteFeed(feed)}
                      className="border border-red-200 px-3 py-1.5 text-red-700 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {/* 2. External Textile Wire Moderation & Manual Entry */}
      <section className="border-t border-rule pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink">
              Global Textile Wire Items ({wireItems.length})
            </h2>
            <p className="mt-1 text-xs text-muted">
              Curated external headlines stored in <code className="border-b border-rule px-1">external_news</code>{' '}
              and syndicated to{' '}
              <a href="/rss-wire.xml" className="font-semibold text-forest hover:underline">
                /rss-wire.xml
              </a>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowManualWire((v) => !v)}
            className="min-h-[38px] border border-ink px-4 py-1.5 text-xs font-semibold tracking-micro uppercase text-ink hover:bg-sagemist"
          >
            {showManualWire ? 'Close Manual Form' : '+ Add Manual Wire Item'}
          </button>
        </div>

        {showManualWire && (
          <form
            onSubmit={addManualWireItem}
            className="mt-5 grid gap-4 border border-rule bg-white p-5 sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <label htmlFor="mw-title" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                Headline
              </label>
              <input
                id="mw-title"
                value={wireDraft.title}
                onChange={(e) => setWireDraft((w) => ({ ...w, title: e.target.value }))}
                placeholder="EU Commission publishes delegated act timeline for textile DPP"
                className={fieldCls}
              />
            </div>
            <div>
              <label htmlFor="mw-source" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                Source Publication
              </label>
              <input
                id="mw-source"
                value={wireDraft.source_name}
                onChange={(e) => setWireDraft((w) => ({ ...w, source_name: e.target.value }))}
                placeholder="European Commission"
                className={fieldCls}
              />
            </div>
            <div>
              <label htmlFor="mw-cat" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                Category
              </label>
              <select
                id="mw-cat"
                value={wireDraft.category}
                onChange={(e) =>
                  setWireDraft((w) => ({ ...w, category: e.target.value as WireCategory }))
                }
                className={fieldCls}
              >
                {WIRE_CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="mw-url" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                Article URL (https://...)
              </label>
              <input
                id="mw-url"
                type="url"
                value={wireDraft.source_url}
                onChange={(e) => setWireDraft((w) => ({ ...w, source_url: e.target.value }))}
                placeholder="https://ec.europa.eu/..."
                className={fieldCls}
              />
            </div>
            <div>
              <label htmlFor="mw-target" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                Site Placement
              </label>
              <select
                id="mw-target"
                value={wireDraft.feed_target}
                onChange={(e) =>
                  setWireDraft((w) => ({
                    ...w,
                    feed_target: e.target.value === 'owner' ? 'owner' : 'wire',
                  }))
                }
                className={fieldCls}
              >
                <option value="wire">01 · Inbound Live Wire</option>
                <option value="owner">02 · EasiTex Owner Feed</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={savingWire}
                className="min-h-[40px] bg-forest px-5 py-2 text-xs font-semibold tracking-micro uppercase text-white hover:bg-ink disabled:opacity-60"
              >
                {savingWire ? 'Adding…' : 'Publish to Wire'}
              </button>
            </div>
          </form>
        )}

        <ul className="mt-5 divide-y divide-rule border border-rule bg-white">
          {wireItems.length === 0 && (
            <li className="p-6 text-sm text-muted">
              No synced wire items in Supabase yet. Click &ldquo;Sync All Active Feeds Now&rdquo;
              above to pull live textile news.
            </li>
          )}
          {wireItems.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-5"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold tracking-micro uppercase text-forest">
                  {item.feed_target === 'owner' ? '02 · Owner Feed' : '01 · Live Wire'} · {item.category} · {item.source_name} · {formatDate(item.published_at)} ·{' '}
                  <span className={item.is_approved ? 'text-forest' : 'text-muted'}>
                    {item.is_approved ? 'Visible' : 'Hidden'}
                  </span>
                </p>
                <a
                  href={item.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-serif text-base font-semibold text-ink hover:text-forest"
                >
                  {item.title} ↗
                </a>
              </div>
              <div className="flex gap-2 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => toggleWireTarget(item)}
                  className="border border-rule px-3 py-1.5 text-charcoal hover:border-ink"
                >
                  {item.feed_target === 'owner' ? 'To Live Wire' : 'To Owner Feed'}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWireApproval(item)}
                  className="border border-rule px-3 py-1.5 text-charcoal hover:border-ink"
                >
                  {item.is_approved ? 'Hide' : 'Approve'}
                </button>
                <button
                  type="button"
                  onClick={() => deleteWireItem(item)}
                  className="border border-red-200 px-3 py-1.5 text-red-700 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
