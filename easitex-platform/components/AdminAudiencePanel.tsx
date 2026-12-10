'use client';

import { formatDate } from '@/lib/format';
import type { AssessmentRecord, SubscriberRecord } from '@/lib/types';

export default function AdminAudiencePanel({
  subscribers,
  assessments,
  onNotice,
  onReload,
}: {
  subscribers: SubscriberRecord[];
  assessments: AssessmentRecord[];
  onNotice: (n: { ok: boolean; text: string } | null) => void;
  onReload: () => Promise<void>;
}) {
  async function removeSubscriber(sub: SubscriberRecord) {
    if (!window.confirm(`Remove subscriber "${sub.email}"?`)) return;
    try {
      const res = await fetch(`/api/admin/subscribers?id=${encodeURIComponent(sub.id)}`, {
        method: 'DELETE',
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        onNotice({ ok: false, text: json.error ?? 'Could not remove subscriber.' });
        return;
      }
      onNotice({ ok: true, text: `Removed subscriber ${sub.email}.` });
      await onReload();
    } catch {
      onNotice({ ok: false, text: 'Could not remove subscriber.' });
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {/* Email Subscribers */}
      <section>
        <div className="border-b border-rule pb-3">
          <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
            Briefing List
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
            Email Subscribers ({subscribers.length})
          </h2>
        </div>

        <ul className="mt-4 divide-y divide-rule border border-rule bg-white">
          {subscribers.length === 0 && (
            <li className="p-5 text-sm text-muted">No newsletter subscribers yet.</li>
          )}
          {subscribers.map((sub) => (
            <li key={sub.id} className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{sub.email}</p>
                <p className="mt-0.5 text-[11px] text-muted">
                  Source: {sub.source} · {formatDate(sub.created_at)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeSubscriber(sub)}
                className="shrink-0 border border-red-200 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Sustainability Assessments */}
      <section>
        <div className="border-b border-rule pb-3">
          <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
            EU DPP Scorer Ledger
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
            Recent Compliance Assessments ({assessments.length})
          </h2>
        </div>

        <ul className="mt-4 divide-y divide-rule border border-rule bg-white">
          {assessments.length === 0 && (
            <li className="p-5 text-sm text-muted">No compliance assessments submitted yet.</li>
          )}
          {assessments.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold text-forest">
                  {item.verification_id}
                </p>
                <p className="mt-0.5 font-serif text-base font-semibold text-ink">
                  {item.sku_name} — {item.mill_name}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {item.verdict} · {formatDate(item.created_at)}
                </p>
              </div>
              <span className="shrink-0 border border-forest/30 bg-sagemist px-3 py-1 text-xs font-bold text-forest">
                {item.total_score}/100 ({item.grade})
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
