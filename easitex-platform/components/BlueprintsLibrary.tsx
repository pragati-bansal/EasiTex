'use client';

import { useState, type FormEvent } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitInquiry } from '@/app/actions';
import type { Blueprint, FormState } from '@/lib/types';
import { validateInquiry } from '@/lib/validation';

const INITIAL: FormState = { ok: false, message: '' };
const inputCls =
  'min-h-[44px] w-full border border-rule bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-muted focus:border-forest focus:outline-none';

function SubmitUnlockButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="min-h-[44px] w-full bg-forest px-5 py-3 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink disabled:opacity-60"
    >
      {pending ? 'Unlocking Blueprint…' : 'Unlock & Download Blueprint'}
    </button>
  );
}

function downloadBlueprintSummary(bp: Blueprint) {
  const content = [
    `EASITEX COMPLIANCE BLUEPRINT`,
    `============================================================`,
    `Title: ${bp.title}`,
    `Category: ${bp.category}`,
    `Format: ${bp.format} (${bp.pages})`,
    ``,
    `OVERVIEW`,
    `${bp.description}`,
    ``,
    `INCLUDED CHECKLISTS & DELIVERABLES`,
    ...bp.highlights.map((h, i) => `${i + 1}. ${h}`),
    ``,
    `------------------------------------------------------------`,
    `Published by EasiTex (www.easitex.online)`,
    `For full SaaS integration or custom mill onboarding, visit /compliance-saas`,
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${bp.id}-${bp.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48)}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function BlueprintsLibrary({ blueprints }: { blueprints: Blueprint[] }) {
  const [activeBlueprint, setActiveBlueprint] = useState<Blueprint | null>(null);
  const [state, action] = useFormState(submitInquiry, INITIAL);
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    const fd = new FormData(e.currentTarget);
    const errs = validateInquiry({
      kind: 'blueprint',
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      company: String(fd.get('company') ?? ''),
    });
    setLocalErrors(errs);
    if (Object.keys(errs).length) e.preventDefault();
  }

  const errors = Object.keys(localErrors).length ? localErrors : (state.errors ?? {});

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blueprints.map((bp) => (
          <article
            key={bp.id}
            className="flex h-full flex-col border border-rule bg-paper p-6 transition-colors hover:border-forest sm:p-7"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="border border-forest/25 bg-sagemist px-2.5 py-0.5 text-[10px] font-semibold tracking-micro uppercase text-forest">
                {bp.category}
              </span>
              <span className="text-xs font-medium text-muted">
                {bp.format} · {bp.pages}
              </span>
            </div>

            <h2 className="mt-4 font-serif text-xl font-bold leading-snug text-ink">
              {bp.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-charcoal">{bp.description}</p>

            <ul className="mt-4 space-y-1.5 border-t border-rule pt-4 text-xs text-charcoal">
              {bp.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-forest">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => {
                setLocalErrors({});
                setActiveBlueprint(bp);
              }}
              className="mt-auto pt-4"
            >
              <span className="flex min-h-[44px] w-full items-center justify-center border border-forest bg-ivory px-4 py-2.5 text-xs font-semibold tracking-micro uppercase text-forest transition-colors hover:bg-forest hover:text-white">
                Download Blueprint →
              </span>
            </button>
          </article>
        ))}
      </div>

      {/* Lead-Capture Download Modal */}
      {activeBlueprint && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blueprint-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
        >
          <div className="w-full max-w-lg border border-ink bg-ivory p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-micro uppercase text-forest">
                  Download Blueprint ({activeBlueprint.format})
                </p>
                <h3
                  id="blueprint-modal-title"
                  className="mt-1 font-serif text-2xl font-bold text-slateink"
                >
                  {activeBlueprint.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveBlueprint(null)}
                aria-label="Close download modal"
                className="rounded-lg border border-rule bg-white px-2.5 py-1 text-sm text-muted hover:text-ink"
              >
                ✕
              </button>
            </div>

            {state.ok ? (
              <div className="mt-6 space-y-4">
                <p className="rounded-lg border border-forest/25 bg-forest/5 p-4 text-sm font-medium text-forest">
                  {state.message}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (activeBlueprint.file_url) {
                        window.open(activeBlueprint.file_url, '_blank', 'noopener,noreferrer');
                      } else {
                        downloadBlueprintSummary(activeBlueprint);
                      }
                    }}
                    className="rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900"
                  >
                    Download Now ({activeBlueprint.format})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveBlueprint(null)}
                    className="rounded-lg border border-rule bg-white px-4 py-2.5 text-sm font-medium text-charcoal"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form action={action} onSubmit={handleSubmit} noValidate className="mt-5 grid gap-4">
                <input type="hidden" name="kind" value="blueprint" />
                <input type="hidden" name="message" value={`Blueprint requested: ${activeBlueprint.title}`} />
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <div>
                  <label htmlFor="bp-name" className="mb-1 block text-xs font-semibold text-slateink">
                    Full Name
                  </label>
                  <input id="bp-name" name="name" placeholder="Ananya Krishnan" className={inputCls} />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="bp-company" className="mb-1 block text-xs font-semibold text-slateink">
                    Company / Mill Name
                  </label>
                  <input id="bp-company" name="company" placeholder="Tiruppur Knitwear Exports" className={inputCls} />
                  {errors.company && <p className="mt-1 text-xs text-red-700">{errors.company}</p>}
                </div>

                <div>
                  <label htmlFor="bp-email" className="mb-1 block text-xs font-semibold text-slateink">
                    Work Email
                  </label>
                  <input id="bp-email" name="email" type="email" placeholder="compliance@mill.com" className={inputCls} />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>

                <SubmitUnlockButton />
                {state.message && !state.ok && (
                  <p role="alert" className="text-xs text-red-700">
                    {state.message}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
