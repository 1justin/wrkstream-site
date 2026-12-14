'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { track } from '@vercel/analytics';
import { inquirySummary, sendInquiry, type InquiryPayload } from './digital/inquiry';
import a from '../insurance/agency.module.css';
import InquiryFallback from './digital/InquiryFallback';
import { BOOKING, BOOKING_URL } from '../config';

const LEAD_SOURCES = ['Client referrals', 'Carrier referrals', 'Networking / in person', 'Website / search', 'Social media', 'Purchased leads', 'Other'];
const CHANNELS = ['Google / Business Profile', 'Bing', 'LinkedIn', 'Facebook', 'Instagram', 'YouTube', 'Other'];
type Status = 'idle' | 'sending' | 'sent' | 'fallback';

/** Public-presence review. No client records, credentials, or private analytics. */
export default function AgencyReviewForm({ preview = false }: { preview?: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const [requestDetails, setRequestDetails] = useState('');
  const started = useRef(false);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'sent' || status === 'fallback') result.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const data = new FormData(event.currentTarget);
    const one = (key: string) => String(data.get(key) ?? '').trim();
    const selected = (key: string) => data.getAll(key).map(String);
    const payload: InquiryPayload = {
      type: 'assessment', assessmentFor: 'insurance-agency',
      website: one('website'), name: one('name'), email: one('email'),
      preferredCustomers: one('preferredCustomers'),
      leadSources: selected('leadSources'), channels: selected('channels'),
      channelUrls: one('channelUrls'), company_url: one('company_url'),
    };
    setStatus('sending');
    // Local review must never contact production delivery services.
    if (preview) { setStatus('sent'); return; }
    if (await sendInquiry(payload)) {
      track('Agency review requested');
      setStatus('sent');
    } else {
      track('Agency review fallback');
      setRequestDetails(inquirySummary(payload));
      setStatus('fallback');
    }
  }

  if (status === 'sent') return (
    <div ref={result} tabIndex={-1} className={a.formResult} role="status">
      <span className={a.eyebrow}>{preview ? 'Preview complete' : 'Request received'}</span>
      <h3>{preview ? 'That’s the whole request.' : 'We’ll take a closer look.'}</h3>
      <p>{preview ? 'No request was sent. In the live flow, we’ll review the public website and channels you shared, then follow up personally.' : 'We’ll review your public website and the channels you shared, then follow up personally about your opportunity brief.'}</p>
      <button className={a.textButton} type="button" onClick={() => setStatus('idle')}>{preview ? 'Try the form again' : 'Send another request'}</button>
    </div>
  );

  return (
    <form className={a.form} onSubmit={submit} onFocus={() => {
      if (!started.current) {
        started.current = true;
        if (!preview) track('Agency review started');
      }
    }}>
      <h3>Start with your website.</h3>
      <p className={a.formIntro}>Three required fields. Add context if you have a moment.</p>
      {preview && <p className={a.previewNote}>Local preview. This form won’t send a request.</p>}
      <label className={a.field}>Agency website<input name="website" type="url" inputMode="url" placeholder="https://youragency.com" required maxLength={300} autoComplete="url" /></label>
      <div className={a.formPair}>
        <label className={a.field}>Your name<input name="name" required maxLength={120} autoComplete="name" /></label>
        <label className={a.field}>Work email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      </div>
      <label className={a.field}>Who would you like more of? <span>Optional</span><input name="preferredCustomers" maxLength={500} placeholder="For example, contractors in Chicagoland" /></label>
      <details className={a.optional}>
        <summary>Add lead sources and active channels <span>Optional</span></summary>
        <fieldset className={a.choices}><legend>Where does your business come from?</legend><p>Select any that apply. An estimate is fine.</p><div>{LEAD_SOURCES.map(value => <label key={value}><input type="checkbox" name="leadSources" value={value} /><span>{value}</span></label>)}</div></fieldset>
        <fieldset className={a.choices}><legend>Where is your agency active?</legend><p>We’ll look at audience fit, content and the next step for a prospect.</p><div>{CHANNELS.map(value => <label key={value}><input type="checkbox" name="channels" value={value} /><span>{value}</span></label>)}</div></fieldset>
        <label className={a.field}>Profile links or anything else? <span>Optional</span><textarea name="channelUrls" rows={3} maxLength={1000} placeholder="Paste links, mention a local event, or tell us what’s working." /></label>
      </details>
      <div className={a.honeypot} aria-hidden="true"><label>Leave empty<input name="company_url" tabIndex={-1} autoComplete="off" /></label></div>
      <button className={a.submit} type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Request my opportunity review'}</button>
      <p className={a.privacy}>No preparation or client data needed. We use your details to respond to this request.</p>
      {status === 'fallback' && <div ref={result} tabIndex={-1} role="alert" className={a.fallback}><InquiryFallback details={requestDetails} bookingUrl={BOOKING.agency ?? BOOKING_URL} cta="agency-review-fallback" /><p>You can also try submitting the form again.</p></div>}
    </form>
  );
}
