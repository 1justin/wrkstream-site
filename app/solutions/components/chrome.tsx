import Link from 'next/link';
import type { ReactNode } from 'react';
import { BOOKING_URL, SITE_URL } from '../config';
import EmailButton from './EmailButton';
import s from '../solutions.module.css';

export const Arrow = () => <span aria-hidden="true">↗</span>;

// Every booking CTA goes through here. The site-wide listener in
// app/tracking.tsx counts clicks on TidyCal links and reads data-cta, so each
// placement can be told apart in analytics without extra wiring.
export function BookLink({ cta, children, variant = 'primary', href = BOOKING_URL }: { cta: string; children: ReactNode; variant?: 'primary' | 'ghost' | 'light'; href?: string | null }) {
  const cls = variant === 'ghost' ? s.btnGhost : variant === 'light' ? s.btnLight : s.btnPrimary;
  return (
    <a className={cls} href={href ?? BOOKING_URL} target="_blank" rel="noopener noreferrer" data-cta={cta}>
      {children} <Arrow />
      <span className={s.srOnly}> (opens TidyCal in a new tab)</span>
    </a>
  );
}

export function SolutionsNav({ cta, ctaLabel = 'Book an intro call', back = ['/solutions', '← All solutions'], href = BOOKING_URL, hideCta = false }: { cta: string; ctaLabel?: string; back?: [string, string]; href?: string | null; hideCta?: boolean }) {
  return (
    <nav className={s.nav} aria-label="Primary">
      <Link className={s.wordmark} href="/" aria-label="WRKSTREAM home"><span>WRK</span>STREAM</Link>
      <div className={s.navMid}>
        <Link className={s.back} href={back[0]}>{back[1]}</Link>
        {back[0] !== '/work' && <Link className={s.back} href="/work">Our work</Link>}
      </div>
      {!hideCta && (
        <a className={s.navCta} href={href ?? BOOKING_URL} target="_blank" rel="noopener noreferrer" data-cta={cta}>
          {ctaLabel} <Arrow />
        </a>
      )}
    </nav>
  );
}

export function Label({ n, children }: { n?: string; children: ReactNode }) {
  return <div className={s.label}>{n ? `${n} / ` : ''}{children}</div>;
}

export function ClosingCta({ id, kicker, title, body, cta, ctaLabel, emailSubject, href, note, start }: {
  id?: string; kicker: string; title: ReactNode; body: string; cta: string; ctaLabel: string; emailSubject: string; href?: string | null; note?: string;
  /** Optional on-site primary action (e.g. a project intake); the booking link then becomes secondary. */
  start?: { href: string; label: string };
}) {
  return (
    <footer className={s.footer} id={id}>
      <p className={s.kicker}>{kicker}</p>
      <h2>{title}</h2>
      <p className={s.footerBody}>{body}</p>
      <div className={s.ctaRow}>
        {start && <Link className={s.btnPrimary} href={start.href} data-cta={`${cta}-start`}>{start.label} <span aria-hidden="true">→</span></Link>}
        <BookLink cta={cta} href={href} variant={start ? 'ghost' : 'primary'}>{ctaLabel}</BookLink>
        {!start && <EmailButton subject={emailSubject} />}
      </div>
      {note && <p className={s.footerNote}>{note}</p>}
      <div className={s.footerBottom}>
        <b><span>WRK</span>STREAM</b>
        <small>Product + venture studio / Chicago</small>
      </div>
    </footer>
  );
}

// Page-level JSON-LD. The Organization node lives in app/structured-data.tsx;
// these nodes point at it by @id rather than repeating it.
export const ORG_ID = `${SITE_URL}/#organization`;

export function breadcrumbs(items: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}` })),
  };
}

export function JsonLd({ nodes }: { nodes: object[] }) {
  const data = { '@context': 'https://schema.org', '@graph': nodes };
  // Static, authored data only. Escaping '<' keeps a stray "</script>" in copy
  // from ever closing the tag early.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

// Shared metadata so every page gets a unique title, description, canonical
// URL and social card without repeating the boilerplate.
export function pageMeta(path: string, title: string, description: string, image = { url: '/og.jpg', width: 1731, height: 909, alt: 'WRKSTREAM' }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [image] },
    twitter: { card: 'summary_large_image' as const, title, description, images: [image.url] },
  };
}
