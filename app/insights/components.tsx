import Link from 'next/link';
import type { ReactNode } from 'react';
import { BOOKING, BOOKING_URL } from '../solutions/config';
import { AUTHORS, IS_PREVIEW, articlePath, getArticle, formatDate, previewBadge, type ArticleMeta, type CtaKind } from './articles';
import i from './insights.module.css';

// Building blocks for Insights pages and article bodies. Article files in
// ./content use Cta, Table, Sources and Review; everything else is page chrome.

/** Where each kind of call to action sends the reader. One place to change a destination. */
export const CTAS: Record<CtaKind, { title: string; body: string; label: string; href: string; external?: boolean; closing: string }> = {
  agency: {
    title: 'Want us to run this for you?',
    body: 'Tell us what’s slowing your team down. We’ll look at your systems, website and follow-up with your staff and show you what to keep, connect or replace.',
    label: 'Book an agency conversation',
    href: BOOKING.agency ?? BOOKING_URL,
    external: true,
    closing: 'Talk through your agency’s technology',
  },
  harboriq: {
    title: 'Try the CRM we built for agencies',
    body: 'HarborIQ’s CRM is free for the whole agency: prospects, pipeline, renewals and follow-ups, alongside the AMS you already have.',
    label: 'Try HarborIQ free',
    href: 'https://harboriq.co/free',
    external: true,
    closing: 'Ask us which CRM fits your agency',
  },
  assessment: {
    title: 'Want an outside view of your technology?',
    body: 'Our business and technology assessment is a fixed-fee, three-week review that ends in a prioritized roadmap your team can act on.',
    label: 'See the assessment',
    href: '/solutions/business-assessment',
    closing: 'Talk through an assessment',
  },
  advisory: {
    title: 'Have an AI decision stuck between departments?',
    body: 'We run working sessions and advisory projects that get leadership, IT and finance to one plan with owners and next steps.',
    label: 'See workshops + advisory',
    href: '/solutions/strategy-innovation-workshops',
    closing: 'Talk through your AI project',
  },
  digital: {
    title: 'Building something custom?',
    body: 'Prototype the feature or the look yourself, then hand it to us. We’ll build the version that holds up with real customers and real data.',
    label: 'See how we build',
    href: '/solutions/digital-experiences',
    closing: 'Talk through what you’re building',
  },
};

/** The call-to-action box for one article. Copy comes from the article's entry in articles.ts,
 *  so the box in the body and the one in the side rail always say the same thing. */
export function Cta({ article, placement }: { article: string; placement: string }) {
  const meta = getArticle(article);
  if (!meta) return null;
  const c = { ...CTAS[meta.cta], title: meta.ctaTitle, body: meta.ctaBody };
  // Tell HarborIQ which article sent the visitor, so a signup can be traced back to it.
  if (meta.cta === 'harboriq') c.href += `?utm_source=wrkstream&utm_medium=article&utm_campaign=${meta.slug}`;
  const inner = <>{c.label} <span aria-hidden="true">{c.external ? '↗' : '→'}</span></>;
  return (
    <aside className={i.cta}>
      <p className={i.ctaTitle}>{c.title}</p>
      <p>{c.body}</p>
      {c.external
        ? <a className={i.ctaLink} href={c.href} target="_blank" rel="noopener noreferrer" data-cta={placement}>{inner}</a>
        : <Link className={i.ctaLink} href={c.href} data-cta={placement}>{inner}</Link>}
    </aside>
  );
}

/** Wide tables scroll sideways on a phone instead of breaking the page. */
export function Table({ caption, children }: { caption?: string; children: ReactNode }) {
  return (
    <div className={i.tableWrap} role="region" aria-label={caption ?? 'Table'} tabIndex={0}>
      <table>{caption && <caption>{caption}</caption>}{children}</table>
    </div>
  );
}

/** A picture inside an article, with a caption and optional credit line. */
export function Figure({ src, alt, width, height, caption, credit }: { src: string; alt: string; width: number; height: number; caption: ReactNode; credit?: string }) {
  return (
    <figure className={i.figure}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      <figcaption>{caption}{credit && <span className={i.credit}> {credit}</span>}</figcaption>
    </figure>
  );
}

export function Sources({ checked, children }: { checked: string; children: ReactNode }) {
  return (
    <section className={i.sources} aria-labelledby="sources-title">
      <h2 id="sources-title">Sources</h2>
      <p className={i.sourcesNote}>Vendor prices and features change. We checked these on {checked}.</p>
      <ul>{children}</ul>
    </section>
  );
}

export function Source({ href, children }: { href: string; children: ReactNode }) {
  return <li><a href={href} target="_blank" rel="noopener noreferrer">{children}</a></li>;
}

/**
 * A note to the editor: a fact to confirm or a story to add before the piece
 * goes live. Shown in local development and preview deployments only. Readers
 * of the live site never see it, so the text around it must read fine alone.
 */
export function Review({ children }: { children: ReactNode }) {
  if (!IS_PREVIEW) return null;
  return <p className={i.review}><b>Editor’s note (not shown on the live site):</b> {children}</p>;
}

export function ArticleCard({ a, lead = false }: { a: ArticleMeta; lead?: boolean }) {
  const badge = previewBadge(a);
  return (
    <article className={lead ? `${i.card} ${i.cardLead}` : i.card}>
      <p className={i.cardMeta}>{a.format} · {a.topics[0]}{badge && <span className={i.badge}>{badge}</span>}</p>
      <h3><Link href={articlePath(a)}>{a.title}</Link></h3>
      <p className={i.cardDek}>{a.dek}</p>
      <p className={i.cardFoot}>{AUTHORS[a.author].name} · {badge ? `${a.minutes} min read` : `${formatDate(a.publishAt)} · ${a.minutes} min read`}</p>
    </article>
  );
}

export function CardGrid({ articles, leadFirst = false }: { articles: ArticleMeta[]; leadFirst?: boolean }) {
  return <div className={i.grid}>{articles.map((a, n) => <ArticleCard key={a.slug} a={a} lead={leadFirst && n === 0} />)}</div>;
}

export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav className={i.crumbs} aria-label="Breadcrumb">
      <ol>{items.map(([label, href]) => <li key={label}>{href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</li>)}</ol>
    </nav>
  );
}
