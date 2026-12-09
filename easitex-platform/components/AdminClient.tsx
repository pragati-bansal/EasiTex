'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { revalidateEditorialPaths } from '@/app/actions';
import AdminAudiencePanel from '@/components/AdminAudiencePanel';
import AdminRssPanel from '@/components/AdminRssPanel';
import { formatDate } from '@/lib/format';
import { getBrowserClient } from '@/lib/supabase';
import {
  CATEGORIES,
  type Article,
  type AssessmentRecord,
  type Category,
  type ExternalNewsItem,
  type RssFeedRecord,
  type SubscriberRecord,
} from '@/lib/types';
import { validateArticle } from '@/lib/validation';

type AdminTab = 'rss' | 'dispatches' | 'audience';

type Draft = {
  id: string | null;
  title: string;
  slug: string;
  category: Category;
  summary: string;
  content: string;
  author_name: string;
  source_attribution: string;
  tags: string;
  read_time_minutes: number;
  cover_image_url: string;
  is_featured: boolean;
  published: boolean;
};

const EMPTY: Draft = {
  id: null,
  title: '',
  slug: '',
  category: CATEGORIES[0],
  summary: '',
  content: '',
  author_name: 'EasiTex Editorial Desk',
  source_attribution: '',
  tags: '',
  read_time_minutes: 6,
  cover_image_url: '',
  is_featured: false,
  published: false,
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);

const fieldCls =
  'min-h-[44px] w-full border border-rule bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-muted focus:border-forest focus:outline-none sm:text-sm';

export default function AdminClient() {
  const router = useRouter();
  const sb = getBrowserClient();
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('rss');

  const [articles, setArticles] = useState<Article[]>([]);
  const [wireItems, setWireItems] = useState<ExternalNewsItem[]>([]);
  const [feeds, setFeeds] = useState<RssFeedRecord[]>([]);
  const [feedsTableMissing, setFeedsTableMissing] = useState(false);
  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>([]);
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);

  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [syncingWire, setSyncingWire] = useState(false);

  const load = useCallback(async () => {
    if (!sb) return;
    const [articlesRes, wireRes, feedsRes, subsRes, assessRes] = await Promise.all([
      sb
        .from('easitex_posts')
        .select('*')
        .order('is_featured', { ascending: false })
        .order('published_at', { ascending: false, nullsFirst: false })
        .order('created_at', { ascending: false }),
      sb
        .from('external_news')
        .select('*')
        .order('published_at', { ascending: false })
        .limit(40),
      sb.from('rss_feeds').select('*').order('created_at', { ascending: true }),
      sb
        .from('subscribers')
        .select('id, email, source, created_at')
        .order('created_at', { ascending: false })
        .limit(100),
      sb
        .from('sustainability_assessments')
        .select('id, verification_id, sku_name, mill_name, total_score, grade, verdict, created_at')
        .order('created_at', { ascending: false })
        .limit(50),
    ]);

    if (articlesRes.error) {
      setNotice({ ok: false, text: 'Could not load articles: ' + articlesRes.error.message });
    } else {
      setArticles(articlesRes.data as Article[]);
    }

    if (!wireRes.error && wireRes.data) {
      setWireItems(wireRes.data as ExternalNewsItem[]);
    }

    if (feedsRes.error) {
      setFeedsTableMissing(true);
      setFeeds([]);
    } else {
      setFeedsTableMissing(false);
      setFeeds((feedsRes.data ?? []) as RssFeedRecord[]);
    }

    if (!subsRes.error && subsRes.data) {
      setSubscribers(subsRes.data as SubscriberRecord[]);
    }

    if (!assessRes.error && assessRes.data) {
      setAssessments(assessRes.data as AssessmentRecord[]);
    }
  }, [sb]);

  const check = useCallback(async () => {
    if (!sb) {
      setReady(true);
      return;
    }
    const {
      data: { session },
    } = await sb.auth.getSession();
    setAuthed(!!session);
    if (session) {
      const { data } = await sb
        .from('admins')
        .select('user_id')
        .eq('user_id', session.user.id)
        .maybeSingle();
      setIsAdmin(!!data);
      if (data) await load();
    }
    setReady(true);
  }, [sb, load]);

  useEffect(() => {
    check();
  }, [check]);

  async function signIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!sb || signingIn) return;
    setSigningIn(true);
    setNotice(null);
    const fd = new FormData(e.currentTarget);
    const { error } = await sb.auth.signInWithPassword({
      email: String(fd.get('email')).trim(),
      password: String(fd.get('password')),
    });
    setSigningIn(false);
    if (error) {
      setNotice({ ok: false, text: `Sign-in failed: ${error.message}` });
    } else {
      setNotice(null);
      await check();
    }
  }

  async function signOut() {
    await sb?.auth.signOut();
    setAuthed(false);
    setIsAdmin(false);
    setArticles([]);
    setWireItems([]);
    setFeeds([]);
    setSubscribers([]);
    setAssessments([]);
    setDraft(EMPTY);
  }

  async function syncTextileFeeds() {
    if (!sb || syncingWire) return;
    setSyncingWire(true);
    setNotice(null);
    try {
      const {
        data: { session },
      } = await sb.auth.getSession();
      if (!session?.access_token) {
        setNotice({ ok: false, text: 'Admin session expired. Sign in again.' });
        return;
      }
      const res = await fetch('/api/cron/sync-rss', {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      const json = (await res.json()) as {
        ok: boolean;
        feedsSucceeded?: number;
        feedsAttempted?: number;
        filteredCount?: number;
        persisted?: number;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setNotice({ ok: false, text: json.error ?? 'Failed to sync textile feeds.' });
      } else {
        setNotice({
          ok: true,
          text: `Synced ${json.feedsSucceeded ?? 0}/${json.feedsAttempted ?? 0} active RSS feeds · ${json.filteredCount ?? 0} matching items · ${json.persisted ?? 0} new dispatches saved.`,
        });
        await revalidateEditorialPaths();
        await load();
        router.refresh();
      }
    } catch (err) {
      setNotice({
        ok: false,
        text: err instanceof Error ? err.message : 'Feed sync request failed.',
      });
    } finally {
      setSyncingWire(false);
    }
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!sb || saving) return;

    const errs = validateArticle(draft);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSaving(true);
    const payload = {
      title: draft.title.trim(),
      slug: draft.slug.trim(),
      category: draft.category,
      summary: draft.summary.trim(),
      content: draft.content,
      author_name: draft.author_name.trim(),
      source_attribution: draft.source_attribution.trim() || null,
      tags: draft.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      read_time_minutes: draft.read_time_minutes,
      cover_image_url: draft.cover_image_url.trim() || null,
      is_featured: draft.is_featured,
      published: draft.published,
    };

    const { error } = draft.id
      ? await sb.from('easitex_posts').update(payload).eq('id', draft.id)
      : await sb.from('easitex_posts').insert(payload);

    setSaving(false);

    if (error) {
      setNotice({
        ok: false,
        text:
          error.code === '23505'
            ? 'That slug is already in use. Choose another slug.'
            : 'Could not save dispatch: ' + error.message,
      });
      return;
    }

    setNotice({
      ok: true,
      text: draft.published
        ? 'Dispatch published. Front page and /rss.xml are now updated.'
        : 'Saved as draft.',
    });
    const savedSlug = payload.slug;
    setDraft(EMPTY);
    setSlugTouched(false);
    await revalidateEditorialPaths(savedSlug);
    await load();
    router.refresh();
  }

  async function togglePublish(a: Article) {
    const { error } = await sb!.from('easitex_posts').update({ published: !a.published }).eq('id', a.id);
    if (error) {
      setNotice({ ok: false, text: error.message });
    } else {
      setNotice({
        ok: true,
        text: a.published ? 'Unpublished from front page & RSS.' : 'Published to front page & RSS.',
      });
      await revalidateEditorialPaths(a.slug);
      await load();
      router.refresh();
    }
  }

  async function toggleFeatured(a: Article) {
    const { error } = await sb!
      .from('easitex_posts')
      .update({ is_featured: !a.is_featured })
      .eq('id', a.id);
    if (error) {
      setNotice({ ok: false, text: error.message });
    } else {
      setNotice({
        ok: true,
        text: a.is_featured ? 'Removed lead-story highlight.' : 'Promoted to Lead Story.',
      });
      await revalidateEditorialPaths(a.slug);
      await load();
      router.refresh();
    }
  }

  async function remove(a: Article) {
    if (!window.confirm(`Delete “${a.title}”? This cannot be undone.`)) return;
    const { error } = await sb!.from('easitex_posts').delete().eq('id', a.id);
    if (error) {
      setNotice({ ok: false, text: error.message });
    } else {
      setNotice({ ok: true, text: 'Dispatch deleted.' });
      await revalidateEditorialPaths(a.slug);
      await load();
      router.refresh();
    }
  }

  function edit(a: Article) {
    setDraft({
      id: a.id,
      title: a.title,
      slug: a.slug,
      category: a.category,
      summary: a.summary,
      content: a.content,
      author_name: a.author_name,
      source_attribution: a.source_attribution ?? '',
      tags: a.tags.join(', '),
      read_time_minutes: a.read_time_minutes,
      cover_image_url: a.cover_image_url ?? '',
      is_featured: a.is_featured,
      published: a.published,
    });
    setSlugTouched(true);
    setErrors({});
    setActiveTab('dispatches');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => ({ ...d, [k]: v }));
  const Err = ({ k }: { k: string }) =>
    errors[k] ? <p className="mt-1 text-xs text-red-700">{errors[k]}</p> : null;

  if (!ready) {
    return (
      <div className="mx-auto max-w-[1320px] px-4 py-12 text-sm text-muted sm:px-6 sm:py-16 lg:px-10">
        Loading Admin Dashboard…
      </div>
    );
  }

  if (!sb) {
    return (
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="max-w-2xl border border-rule bg-paper p-6 sm:p-8">
          <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
            Admin Dashboard Setup
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">Connect Supabase</h1>
          <p className="mt-4 text-sm leading-relaxed text-charcoal">
            Add <code className="border border-rule bg-ivory px-1.5 py-0.5">NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
            <code className="border border-rule bg-ivory px-1.5 py-0.5">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{' '}
            <code className="border border-rule bg-ivory px-1.5 py-0.5">.env.local</code>, run{' '}
            <code className="border border-rule bg-ivory px-1.5 py-0.5">supabase/schema.sql</code> in the Supabase SQL Editor, and restart the dev server.
          </p>
        </div>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-md">
          <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
            Restricted Access · /admin
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">Admin Sign In</h1>
          <form onSubmit={signIn} className="mt-6 grid gap-4 border border-rule bg-paper p-6">
            <div>
              <label htmlFor="a-email" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                Email
              </label>
              <input id="a-email" name="email" type="email" required autoComplete="username" className={fieldCls} />
            </div>
            <div>
              <label htmlFor="a-pw" className="mb-1 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                Password
              </label>
              <input
                id="a-pw"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className={fieldCls}
              />
            </div>
            <button
              disabled={signingIn}
              className="min-h-[44px] bg-ink px-6 py-3 text-xs font-semibold tracking-micro uppercase text-paper transition-colors hover:bg-forest disabled:opacity-60"
            >
              {signingIn ? 'Signing In…' : 'Sign In to Dashboard'}
            </button>
            {notice && (
              <p role="alert" className="text-xs text-red-700">
                {notice.text}
              </p>
            )}
          </form>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="max-w-xl border border-rule bg-paper p-6 sm:p-8">
          <h1 className="font-serif text-3xl font-bold text-ink">No Admin Access</h1>
          <p className="mt-4 text-sm leading-relaxed text-charcoal">
            Your Supabase account is authenticated, but its user ID is not registered in{' '}
            <code className="border border-rule bg-ivory px-1.5 py-0.5">public.admins</code>.
          </p>
          <button
            onClick={signOut}
            className="mt-6 min-h-[44px] border border-ink px-5 py-2.5 text-xs font-semibold tracking-micro uppercase text-ink hover:bg-ink hover:text-paper"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  const publishedCount = articles.filter((a) => a.published).length;
  const activeFeedCount = feeds.filter((f) => f.is_active).length;
  const approvedWireCount = wireItems.filter((w) => w.is_approved).length;

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink pb-5">
        <div>
          <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
            Hidden Operations Console · /admin
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-ink">
            EasiTex Admin Dashboard
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={syncTextileFeeds}
            disabled={syncingWire}
            className="min-h-[40px] rounded-full bg-sage px-4 py-2 text-xs font-semibold tracking-micro uppercase text-ink transition-colors hover:bg-forest hover:text-white disabled:opacity-60"
          >
            {syncingWire ? 'Syncing Feeds…' : 'Sync RSS Feeds Now'}
          </button>
          <Link
            href="/"
            className="border border-rule bg-white px-4 py-2 text-xs font-semibold tracking-micro uppercase text-charcoal hover:border-ink"
          >
            View Front Page
          </Link>
          <button
            onClick={signOut}
            className="border border-ink px-4 py-2 text-xs font-semibold tracking-micro uppercase text-ink hover:bg-ink hover:text-paper"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="border border-rule bg-paper p-4">
          <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
            Active RSS Feeds
          </p>
          <p className="mt-1 font-serif text-2xl font-bold text-forest">
            {feedsTableMissing ? '6 (Default)' : `${activeFeedCount} / ${feeds.length}`}
          </p>
        </div>
        <div className="border border-rule bg-paper p-4">
          <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
            Visible Wire Items
          </p>
          <p className="mt-1 font-serif text-2xl font-bold text-ink">
            {approvedWireCount} / {wireItems.length}
          </p>
        </div>
        <div className="border border-rule bg-paper p-4">
          <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
            Published Dispatches
          </p>
          <p className="mt-1 font-serif text-2xl font-bold text-ink">
            {publishedCount} / {articles.length}
          </p>
        </div>
        <div className="border border-rule bg-paper p-4">
          <p className="text-[10px] font-semibold tracking-micro uppercase text-muted">
            Subscribers &amp; Scores
          </p>
          <p className="mt-1 font-serif text-2xl font-bold text-ink">
            {subscribers.length} · {assessments.length}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div
        className="mt-8 flex flex-wrap gap-2 border-b border-rule pb-4"
        role="tablist"
        aria-label="Admin dashboard sections"
      >
        {(
          [
            { id: 'rss', label: 'RSS Feeds & Live Wire' },
            { id: 'dispatches', label: 'Editorial Dispatches' },
            { id: 'audience', label: 'Subscribers & Score Ledger' },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] border px-4 py-2 text-xs font-semibold tracking-micro uppercase transition-colors ${
                active
                  ? 'border-forest bg-forest text-white'
                  : 'border-rule bg-paper text-charcoal hover:border-ink hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {notice && (
        <p
          role="status"
          className={`mt-6 border px-4 py-3 text-sm font-medium ${
            notice.ok
              ? 'border-forest/30 bg-forest/5 text-forest'
              : 'border-red-300 bg-red-50 text-red-800'
          }`}
        >
          {notice.text}
        </p>
      )}

      {/* Active Tab Content */}
      <div className="mt-8">
        {activeTab === 'rss' && (
          <AdminRssPanel
            sb={sb}
            feeds={feeds}
            feedsTableMissing={feedsTableMissing}
            wireItems={wireItems}
            syncingWire={syncingWire}
            onSyncAll={syncTextileFeeds}
            onNotice={setNotice}
            onReload={load}
          />
        )}

        {activeTab === 'dispatches' && (
          <>
            <form onSubmit={save} noValidate className="grid gap-5 border border-rule bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-rule pb-3">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {draft.id ? 'Edit Dispatch' : 'File New Dispatch'}
                </h2>
                {draft.id && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(EMPTY);
                      setSlugTouched(false);
                      setErrors({});
                    }}
                    className="text-xs font-semibold tracking-micro uppercase text-muted hover:text-ink"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="f-title" className="mb-1.5 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                  Headline
                </label>
                <input
                  id="f-title"
                  value={draft.title}
                  className={fieldCls}
                  onChange={(e) => {
                    set('title', e.target.value);
                    if (!slugTouched) set('slug', slugify(e.target.value));
                  }}
                />
                <Err k="title" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="f-slug" className="mb-1.5 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    URL Slug
                  </label>
                  <input
                    id="f-slug"
                    value={draft.slug}
                    className={fieldCls}
                    onChange={(e) => {
                      setSlugTouched(true);
                      set('slug', e.target.value);
                    }}
                  />
                  <Err k="slug" />
                </div>
                <div>
                  <label htmlFor="f-cat" className="mb-1.5 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    Section / Category
                  </label>
                  <select
                    id="f-cat"
                    value={draft.category}
                    className={fieldCls}
                    onChange={(e) => set('category', e.target.value as Category)}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="f-sum" className="mb-1.5 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                  Editorial Standfirst / Summary (Front Page &amp; RSS Description)
                </label>
                <textarea
                  id="f-sum"
                  rows={2}
                  value={draft.summary}
                  className={fieldCls}
                  onChange={(e) => set('summary', e.target.value)}
                />
                <Err k="summary" />
              </div>

              <div>
                <label htmlFor="f-body" className="mb-1.5 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                  Article Body (HTML or Markdown — Sanitized on Render)
                </label>
                <textarea
                  id="f-body"
                  rows={12}
                  value={draft.content}
                  className={`${fieldCls} font-mono text-xs`}
                  onChange={(e) => set('content', e.target.value)}
                />
                <Err k="content" />
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label htmlFor="f-author" className="mb-1.5 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    Author Name
                  </label>
                  <input
                    id="f-author"
                    value={draft.author_name}
                    className={fieldCls}
                    onChange={(e) => set('author_name', e.target.value)}
                  />
                  <Err k="author_name" />
                </div>
                <div>
                  <label htmlFor="f-src" className="mb-1.5 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    Bureau / Source Attribution
                  </label>
                  <input
                    id="f-src"
                    value={draft.source_attribution}
                    placeholder="e.g. EasiTex Brussels Bureau"
                    className={fieldCls}
                    onChange={(e) => set('source_attribution', e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="f-rt" className="mb-1.5 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    Read Time (Minutes)
                  </label>
                  <input
                    id="f-rt"
                    type="number"
                    min={1}
                    max={120}
                    value={draft.read_time_minutes}
                    className={fieldCls}
                    onChange={(e) => set('read_time_minutes', parseInt(e.target.value, 10) || 0)}
                  />
                  <Err k="read_time_minutes" />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="f-tags" className="mb-1.5 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    Tags (Comma Separated)
                  </label>
                  <input
                    id="f-tags"
                    value={draft.tags}
                    placeholder="EU ESPR, Traceability, Tiruppur"
                    className={fieldCls}
                    onChange={(e) => set('tags', e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="f-cover" className="mb-1.5 block text-xs font-semibold tracking-micro uppercase text-charcoal">
                    Cover Image URL (https:// or /images/...)
                  </label>
                  <input
                    id="f-cover"
                    value={draft.cover_image_url}
                    placeholder="/images/panoramic-looms.jpg"
                    className={fieldCls}
                    onChange={(e) => set('cover_image_url', e.target.value)}
                  />
                  <Err k="cover_image_url" />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-rule pt-4">
                <label className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={draft.published}
                    onChange={(e) => set('published', e.target.checked)}
                    className="h-4 w-4 accent-forest"
                  />
                  Publish immediately (Front Page &amp; RSS)
                </label>
                <label className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={draft.is_featured}
                    onChange={(e) => set('is_featured', e.target.checked)}
                    className="h-4 w-4 accent-forest"
                  />
                  Feature as Lead Story (#1)
                </label>
              </div>

              <div>
                <button
                  disabled={saving}
                  className="bg-forest px-6 py-3 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink disabled:opacity-60"
                >
                  {saving ? 'Saving…' : draft.id ? 'Save Dispatch Changes' : 'Create Dispatch'}
                </button>
              </div>
            </form>

            {/* Newsroom Dispatch Roster */}
            <section className="mt-10">
              <h2 className="font-serif text-2xl font-bold text-ink">
                All Dispatches ({articles.length})
              </h2>
              <ul className="mt-4 divide-y divide-rule border border-rule bg-white">
                {articles.length === 0 && (
                  <li className="p-6 text-sm text-muted">
                    No dispatches yet. File the first dispatch above.
                  </li>
                )}
                {articles.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-micro uppercase">
                        <span className="text-forest">{a.category}</span>
                        <span className="text-rule">·</span>
                        <span className={a.published ? 'text-forest' : 'text-muted'}>
                          {a.published ? 'Published' : 'Draft'}
                        </span>
                        {a.is_featured && (
                          <>
                            <span className="text-rule">·</span>
                            <span className="text-slateaccent">Featured Lead</span>
                          </>
                        )}
                      </div>
                      <p className="mt-1 font-serif text-lg font-semibold text-ink">{a.title}</p>
                      <p className="mt-1 text-xs text-muted">
                        By {a.author_name} · {formatDate(a.published_at ?? a.created_at)}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-medium">
                      {a.published && (
                        <Link
                          href={`/knowledge-hub/${a.slug}`}
                          className="inline-flex min-h-[38px] items-center border border-rule px-3 py-1.5 text-charcoal hover:border-ink"
                        >
                          Read
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => edit(a)}
                        className="border border-rule px-3 py-1.5 text-charcoal hover:border-ink"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFeatured(a)}
                        className="border border-rule px-3 py-1.5 text-charcoal hover:border-ink"
                      >
                        {a.is_featured ? 'Unfeature' : 'Feature'}
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePublish(a)}
                        className="border border-rule px-3 py-1.5 text-charcoal hover:border-ink"
                      >
                        {a.published ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(a)}
                        className="border border-red-200 px-3 py-1.5 text-red-700 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {activeTab === 'audience' && (
          <AdminAudiencePanel
            sb={sb}
            subscribers={subscribers}
            assessments={assessments}
            onNotice={setNotice}
            onReload={load}
          />
        )}
      </div>
    </div>
  );
}
