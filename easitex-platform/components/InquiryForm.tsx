'use client';

import { useState, type FormEvent } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitInquiry } from '@/app/actions';
import type { FormState } from '@/lib/types';
import { validateInquiry } from '@/lib/validation';

const INITIAL: FormState = { ok: false, message: '' };
const inputCls =
  'min-h-[44px] w-full border border-rule bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-muted focus:border-forest focus:outline-none';

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="min-h-[44px] w-full bg-forest px-6 py-3 text-xs font-semibold tracking-micro uppercase text-white transition-colors hover:bg-ink disabled:opacity-60 sm:w-auto"
    >
      {pending ? 'Submitting…' : label}
    </button>
  );
}

export default function InquiryForm({
  kind,
  defaultMessage = '',
}: {
  kind: 'newsletter' | 'demo';
  defaultMessage?: string;
}) {
  const [state, action] = useFormState(submitInquiry, INITIAL);
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const fd = new FormData(e.currentTarget);
    const errs = validateInquiry({
      kind,
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      company: String(fd.get('company') ?? ''),
      message: String(fd.get('message') ?? ''),
    });
    setLocalErrors(errs);
    if (Object.keys(errs).length) e.preventDefault();
  }

  const errors = Object.keys(localErrors).length ? localErrors : (state.errors ?? {});
  const Err = ({ k }: { k: string }) =>
    errors[k] ? <p className="mt-1 text-xs text-red-700">{errors[k]}</p> : null;

  if (state.ok) {
    return (
      <div
        role="status"
        className="border border-forest/30 bg-sagemist p-5 text-sm font-medium text-forest"
      >
        {state.message}
      </div>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="grid gap-4">
      <input type="hidden" name="kind" value={kind} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {kind === 'demo' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${kind}-name`} className="mb-1 block text-[11px] font-semibold tracking-micro uppercase text-ink">
              Full Name
            </label>
            <input id={`${kind}-name`} name="name" placeholder="Meera Subramanian" className={inputCls} />
            <Err k="name" />
          </div>
          <div>
            <label htmlFor={`${kind}-company`} className="mb-1 block text-[11px] font-semibold tracking-micro uppercase text-ink">
              Mill / Brand / Organization
            </label>
            <input id={`${kind}-company`} name="company" placeholder="Kaveri Spinning & Exports" className={inputCls} />
            <Err k="company" />
          </div>
        </div>
      )}

      <div>
        <label htmlFor={`${kind}-email`} className="mb-1 block text-[11px] font-semibold tracking-micro uppercase text-ink">
          Work Email
        </label>
        <input
          id={`${kind}-email`}
          name="email"
          type="email"
          placeholder="compliance@company.com"
          className={inputCls}
        />
        <Err k="email" />
      </div>

      {kind === 'demo' && (
        <div>
          <label htmlFor={`${kind}-msg`} className="mb-1 block text-[11px] font-semibold tracking-micro uppercase text-ink">
            Export Markets &amp; Compliance Focus
          </label>
          <textarea
            id={`${kind}-msg`}
            name="message"
            rows={3}
            defaultValue={defaultMessage}
            placeholder="e.g., EU Digital Product Passport readiness, ZDHC MRSL inventory, or GOTS audit consolidation."
            className="min-h-[96px] w-full border border-rule bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-muted focus:border-forest focus:outline-none"
          />
          <Err k="message" />
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <SubmitButton label={kind === 'demo' ? 'Book Compliance Demo' : 'Subscribe to Briefings'} />
        {state.message && !state.ok && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
