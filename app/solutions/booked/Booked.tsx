import Link from 'next/link';
import type { ReactNode } from 'react';
import { Label, SolutionsNav } from '../components/chrome';
import BookedTracker from './BookedTracker';
import s from '../solutions.module.css';
import b from './booked.module.css';

/*
 * Post-booking confirmation pages. TidyCal redirects here after a booking
 * (set per event in TidyCal: Event > Settings > Redirect after booking).
 *
 * Job of the page: make the customer feel looked after. Confirm, show that
 * we will come prepared and carry the work, give one small optional prep
 * step and one useful next click. Not indexed, not in the sitemap, and it
 * records a "Booking confirmed" analytics event (real bookings, not clicks).
 */
export function bookedMeta(title: string) {
  return { title, robots: { index: false, follow: false } };
}

export type Step = { when: string; title: string; body: string; checks: string[] };

export default function Booked({ audience, title, titleEm, lead, steps, prepTitle, prep, media, next }: {
  audience: 'carrier' | 'agency' | 'senior-living' | 'environmental';
  title: string;
  titleEm: string;
  lead: string;
  steps: Step[];
  prepTitle: ReactNode;
  prep: ReactNode;
  /** Optional media beside the prep copy, e.g. the overview video. */
  media?: ReactNode;
  next: { href: string; label: string };
}) {
  return (
    <main className={s.page}>
      <BookedTracker audience={audience} />
      <SolutionsNav cta={`${audience}-booked-nav`} hideCta />

      <div className={b.wrap}>
        <header className={b.hero}>
          <div className={s.meta}><span>Booking confirmed</span><span>Your invite is on its way</span></div>
          <h1 style={{ marginTop: 28 }}>{title} <em>{titleEm}</em></h1>
          <p className={`${s.lead} ${b.lead}`}>{lead}</p>
        </header>

        <section aria-label="What happens next">
          <Label n="01">What happens next</Label>
          <ol className={b.steps}>
            {steps.map((st, i) => (
              <li key={st.title} className={b.step}>
                <div className={b.when}><span>{st.when}</span><b>0{i + 1}</b></div>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
                <ul className={b.checks}>
                  {st.checks.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section className={`${b.prep} ${media ? '' : b.solo}`} aria-labelledby="prep-title">
          <div className={b.copy}>
            <Label n="02">Optional · before we talk</Label>
            <h2 id="prep-title">{prepTitle}</h2>
            {prep}
            {media && <div className={b.media}>{media}</div>}
            <div className={b.after}>
              <div className={s.ctaRow} style={{ marginBottom: 24 }}>
                <Link className={s.btnGhost} href={next.href}>{next.label}</Link>
              </div>
              <p className={b.note}>Need to reschedule? Use the link in your confirmation email.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
