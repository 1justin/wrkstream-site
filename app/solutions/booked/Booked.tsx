import Link from 'next/link';
import type { ReactNode } from 'react';
import { Label, SolutionsNav } from '../components/chrome';
import BookedTracker from './BookedTracker';
import s from '../solutions.module.css';

/*
 * Post-booking confirmation pages. TidyCal redirects here after a booking
 * (set per event in TidyCal: Event > Settings > Redirect after booking).
 *
 * Job of the page: confirm, set expectations, give one small, optional
 * prep step and one useful next click. It is not indexed and not in the
 * sitemap, and it records a "Booking confirmed" analytics event, which
 * counts real bookings rather than clicks on a booking button.
 */
export function bookedMeta(title: string) {
  return { title, robots: { index: false, follow: false } };
}

export type Step = { title: string; body: string };

export default function Booked({ audience, title, lead, steps, prep, next }: {
  audience: 'carrier' | 'agency';
  title: ReactNode;
  lead: string;
  steps: Step[];
  prep: ReactNode;
  next: { href: string; label: string };
}) {
  return (
    <main className={s.page}>
      <BookedTracker audience={audience} />
      <SolutionsNav cta={`${audience}-booked-nav`} hideCta back={['/solutions', '← All solutions']} />

      <header className={s.hero}>
        <div className={s.meta}><span>Booking confirmed</span><span>Check your inbox for the invite</span></div>
        <h1 style={{ maxWidth: '16ch' }}>{title}</h1>
        <p className={s.lead} style={{ marginTop: 32, maxWidth: '62ch' }}>{lead}</p>
      </header>

      <section className={s.section}>
        <Label n="01">What happens next</Label>
        <div className={s.cols3}>
          {steps.map((st, i) => (
            <article key={st.title}><span className={s.num}>0{i + 1}</span><h3>{st.title}</h3><p>{st.body}</p></article>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <Label n="02">Optional: before we talk</Label>
        <div className={s.head}>
          <div className={s.body}>{prep}</div>
        </div>
        <div className={s.ctaRow}>
          <Link className={s.btnGhost} href={next.href}>{next.label}</Link>
        </div>
        <p className={s.body} style={{ marginTop: 28 }}>
          Need to reschedule or cancel? Use the link in your confirmation email.
        </p>
      </section>
    </main>
  );
}
