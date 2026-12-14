'use client';

import { useState } from 'react';
import { BOOKING_URL } from '../../config';
import s from './inquiry-fallback.module.css';

/** Keep a failed request recoverable without publishing a recipient address. */
export default function InquiryFallback({ details, bookingUrl = BOOKING_URL, cta }: { details: string; bookingUrl?: string; cta: string }) {
  const [status, setStatus] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(details); setStatus('Request details copied.'); }
    catch { setStatus('Select and copy your details below.'); }
  }
  return <div className={s.fallback}>
    <p>Your request has not been sent. You can copy the details below and schedule a conversation.</p>
    <div className={s.actions}><button type="button" onClick={copy}>Copy request details</button><a href={bookingUrl} target="_blank" rel="noopener noreferrer" data-cta={cta}>Schedule an introduction</a></div>
    <p role="status" className={s.status}>{status}</p>
    <details><summary>View request details</summary><textarea aria-label="Your request details" readOnly value={details} rows={8} /></details>
  </div>;
}
