'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { track } from '@vercel/analytics';
import { BOOKING, BOOKING_URL } from '../../config';
import {
  ASSETS, INQUIRY_TYPES, INTEGRATIONS, MOMENTS, OBJECTIVES, OFFERINGS, PLANS, TIMING,
  type InquiryInitial, type InquiryType,
} from '../../digital';
import { inquiryMailto, sendInquiry, type InquiryPayload } from './inquiry';
import d from '../../digital.module.css';

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const TYPES = Object.keys(INQUIRY_TYPES) as InquiryType[];

type Status = 'idle' | 'sending' | 'sent' | 'fallback';

/**
 * Structured project inquiry. The page passes ?type=, ?offering=, ?moment=
 * and ?plan= in as `initial`, so every CTA can open it pre-filled. Asks only for
 * what's needed to scope a first conversation.
 */
export default function InquiryForm({ initial = {} }: { initial?: InquiryInitial }) {
  const [type, setType] = useState<InquiryType>(initial.type ?? 'project');
  const [offering, setOffering] = useState<string>(initial.offering ?? '');
  const [moment, setMoment] = useState<string>(initial.moment ?? '');
  const [plan, setPlan] = useState<string>(initial.plan ?? '');
  const [status, setStatus] = useState<Status>('idle');
  const [mailto, setMailto] = useState('');
  const started = useRef(false);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'sent' || status === 'fallback') doneRef.current?.focus();
  }, [status]);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track('DX intake started', { type, offering: offering || 'none' });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const all = (k: string) => f.getAll(k).map(String);
    const one = (k: string) => String(f.get(k) ?? '').trim();
    const offeringName = OFFERINGS.find((o) => o.id === offering)?.name;
    const momentName = MOMENTS.find((m) => m.id === moment)?.name;
    const planName = PLANS.find((p) => p.id === plan)?.name;
    const payload: InquiryPayload = {
      type,
      name: one('name'),
      email: one('email'),
      business: one('business'),
      website: one('website'),
      phone: one('phone'),
      offering: offeringName ?? (type === 'project' ? 'Not sure yet' : undefined),
      moment: momentName,
      plan: planName,
      objectives: all('objectives'),
      assets: all('assets'),
      integrations: all('integrations'),
      timing: one('timing'),
      context: one('context'),
      company_url: one('company_url'),
    };
    setStatus('sending');
    const ok = await sendInquiry(payload);
    const props = { type, offering: offering || 'none', moment: moment || 'none', ...(plan && { plan }) };
    if (ok) {
      track('DX intake completed', props);
      setStatus('sent');
    } else {
      track('DX intake fallback', props);
      setMailto(inquiryMailto(payload));
      setStatus('fallback');
    }
  };

  const book = BOOKING.digital ?? BOOKING_URL;

  if (status === 'sent') {
    return (
      <div className={d.done} ref={doneRef} tabIndex={-1} role="status">
        <span className={d.doneMark} aria-hidden="true">✓</span>
        <h2>Thank you. <em>We’ve got it.</em></h2>
        <p>We’ll review what you shared and get back to you personally, usually with a few questions to confirm scope. If you’d like to talk sooner, pick a time below.</p>
        <a className={d.btn} href={book} target="_blank" rel="noopener noreferrer" data-cta="dx-intake-done">Schedule an Introduction ↗</a>
      </div>
    );
  }
  if (status === 'fallback') {
    return (
      <div className={d.done} ref={doneRef} tabIndex={-1} role="alert">
        <h2>Almost there.</h2>
        <p>We couldn’t send the form just now. Your answers are ready in an email instead. Press send and it comes straight to us.</p>
        <div className={d.doneRow}>
          <a className={d.btn} href={mailto} data-cta="dx-intake-mailto">Open the pre-written email</a>
          <a className={d.btnGhost} href={book} target="_blank" rel="noopener noreferrer" data-cta="dx-intake-fallback">Or schedule an introduction ↗</a>
        </div>
      </div>
    );
  }

  const isProject = type === 'project';
  const isPlan = type === 'plan';

  return (
    <form className={d.form} onSubmit={onSubmit} onFocus={onStart} noValidate={false}>
      <fieldset className={d.fType}>
        <legend>What would you like to talk about?</legend>
        <div className={d.segs}>
          {TYPES.map((t) => (
            <label key={t} className={d.seg}>
              <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} />
              <span>{INQUIRY_TYPES[t]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend><span className={d.step}>01</span>About you</legend>
        <div className={d.grid2}>
          <label className={d.fieldF}>Your name<input name="name" autoComplete="name" required maxLength={120} /></label>
          <label className={d.fieldF}>Email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
          <label className={d.fieldF}>Business name<input name="business" autoComplete="organization" required={type !== 'assessment'} maxLength={160} /></label>
          <label className={d.fieldF}>
            Current website {type === 'assessment' ? '' : <small>(if you have one)</small>}
            <input name="website" type="url" inputMode="url" placeholder="https://" required={type === 'assessment'} maxLength={300} />
          </label>
          <label className={d.fieldF}>Phone <small>(optional)</small><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
        </div>
        {/* Honeypot, hidden from people and assistive tech. */}
        <div className={d.hp} aria-hidden="true"><label>Leave empty<input name="company_url" tabIndex={-1} autoComplete="off" /></label></div>
      </fieldset>

      {isProject && (
        <>
          <fieldset>
            <legend><span className={d.step}>02</span>Which starting point fits?</legend>
            <div className={d.pick3}>
              {OFFERINGS.map((o) => (
                <label key={o.id} className={d.pickCard}>
                  <input type="radio" name="offering" value={o.id} checked={offering === o.id} onChange={() => { setOffering(o.id); track('DX offering selected', { offering: o.id, where: 'intake' }); }} />
                  <span><b>{o.name}</b><small>Starting at {usd(o.from)}</small></span>
                </label>
              ))}
              <label className={d.pickCard}>
                <input type="radio" name="offering" value="" checked={offering === ''} onChange={() => setOffering('')} />
                <span><b>Not sure yet</b><small>We’ll recommend one</small></span>
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend><span className={d.step}>03</span>What’s next for your business?</legend>
            <div className={d.pick4}>
              {MOMENTS.map((m) => (
                <label key={m.id} className={d.pickCard}>
                  <input type="radio" name="moment" value={m.id} checked={moment === m.id} onChange={() => setMoment(m.id)} />
                  <span><b>{m.name}</b></span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend><span className={d.step}>04</span>What matters most? <small>Choose any</small></legend>
            <div className={d.checks}>{OBJECTIVES.map((o) => <label key={o}><input type="checkbox" name="objectives" value={o} /> {o}</label>)}</div>
          </fieldset>

          <fieldset>
            <legend><span className={d.step}>05</span>What do you already have? <small>Choose any</small></legend>
            <div className={d.checks}>{ASSETS.map((o) => <label key={o}><input type="checkbox" name="assets" value={o} /> {o}</label>)}</div>
          </fieldset>

          <fieldset>
            <legend><span className={d.step}>06</span>Anything it needs to connect to? <small>Choose any</small></legend>
            <div className={d.checks}>{INTEGRATIONS.map((o) => <label key={o}><input type="checkbox" name="integrations" value={o} /> {o}</label>)}</div>
          </fieldset>
        </>
      )}

      {isPlan && (
        <fieldset>
          <legend><span className={d.step}>02</span>Which plan are you curious about?</legend>
          <div className={d.pick3}>
            {PLANS.map((p) => (
              <label key={p.id} className={d.pickCard}>
                <input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} />
                <span><b>{p.name}</b><small>{p.startingAt ? 'From ' : ''}{usd(p.price)}{p.per}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend><span className={d.step}>{isProject ? '07' : isPlan ? '03' : '02'}</span>Timing and context</legend>
        <div className={d.grid2}>
          {(isProject || isPlan) && (
            <label className={d.fieldF}>Desired timing
              <select name="timing" defaultValue="">
                <option value="">Choose one</option>
                {TIMING.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          )}
          <label className={`${d.fieldF} ${d.wide}`}>
            {type === 'partnership' ? 'Tell us about your agency or practice and the clients you serve' : type === 'assessment' ? 'Anything you’d like us to look at closely? (optional)' : 'Anything else we should know? (optional)'}
            <textarea name="context" rows={4} maxLength={2000} required={type === 'partnership'} />
          </label>
        </div>
      </fieldset>

      <div className={d.submitRow}>
        <button className={d.btn} type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : type === 'assessment' ? 'Request my assessment' : 'Send my inquiry'} →
        </button>
        <p className={d.formNote}>No obligation. We only use your details to respond to you.</p>
      </div>
    </form>
  );
}
