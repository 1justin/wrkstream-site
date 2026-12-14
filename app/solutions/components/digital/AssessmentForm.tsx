'use client';

import { useRef, useState, type FormEvent } from 'react';
import { track } from '@vercel/analytics';
import { inquirySummary, sendInquiry, type InquiryPayload } from './inquiry';
import d from '../../digital.module.css';
import InquiryFallback from './InquiryFallback';

/** Three fields: the lowest-friction way to ask for an opportunity assessment. */
export default function AssessmentForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');
  const [requestDetails, setRequestDetails] = useState('');
  const started = useRef(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim();
    const p: InquiryPayload = { type: 'assessment', website: v('website'), name: v('name'), email: v('email'), company_url: v('company_url') };
    setState('sending');
    if (await sendInquiry(p)) {
      track('DX assessment requested');
      setState('sent');
    } else {
      track('DX intake fallback', { type: 'assessment' });
      setRequestDetails(inquirySummary(p));
      setState('fallback');
    }
  };

  if (state === 'sent') {
    return <p className={d.aDone} role="status"><b>Request received.</b> We’ll take a look at your site and get back to you personally.</p>;
  }
  if (state === 'fallback') {
    return (
      <div className={d.aDone} role="alert"><InquiryFallback details={requestDetails} cta="dx-assessment-fallback" /></div>
    );
  }
  return (
    <form className={d.aForm} onSubmit={onSubmit} onFocus={() => { if (!started.current) { started.current = true; track('DX intake started', { type: 'assessment' }); } }}>
      <label className={d.fieldF}>Your website<input name="website" type="url" inputMode="url" placeholder="https://" required maxLength={300} /></label>
      <label className={d.fieldF}>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
      <label className={d.fieldF}>Email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
      <div className={d.hp} aria-hidden="true"><label>Leave empty<input name="company_url" tabIndex={-1} autoComplete="off" /></label></div>
      <button className={d.btn} type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Request an assessment →'}</button>
    </form>
  );
}
