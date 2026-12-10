import Link from 'next/link';
import type { CSSProperties } from 'react';
import { BOOKING, SITE_URL } from '../solutions/config';
import { MOMENTS } from '../solutions/digital';
import { ClosingCta, JsonLd, Label, SolutionsNav, breadcrumbs, pageMeta } from '../solutions/components/chrome';
import { CASES, PROJECTS, type LegacyProject } from './projects';
import s from '../solutions/solutions.module.css';
import c from './case.module.css';

const TITLE = 'Our Work: Websites, Digital Experiences + Products | WRKSTREAM';
const DESCRIPTION =
  'Case studies from WRKSTREAM: professional services websites, a hospitality brand transformation, interactive digital experiences, and the products and ventures behind them.';

export const metadata = pageMeta('/work', TITLE, DESCRIPTION, { url: '/og/work.jpg', width: 1200, height: 630, alt: 'WRKSTREAM work: different businesses, different challenges, one belief in what’s possible.' });

const LEGACY = PROJECTS.filter((p): p is LegacyProject => p.kind === 'legacy');

export default function WorkIndex() {
  const jsonLd = [
    {
      '@type': 'CollectionPage',
      name: 'WRKSTREAM work',
      url: `${SITE_URL}/work`,
      description: DESCRIPTION,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [...CASES.map((p) => `/work/${p.slug}`), ...LEGACY.map((p) => p.href)].map((u, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}${u}` })),
      },
    },
    breadcrumbs([['Home', '/'], ['Work', '/work']]),
  ];

  return (
    <main className={`${s.page} ${c.page}`}>
      <SolutionsNav href={BOOKING.digital} cta="work-nav" ctaLabel="Book a call" back={['/', '← WRKSTREAM home']} />

      <header className={c.wHero}>
        <Label>Our work</Label>
        <h1 className={c.wTitle}>Different businesses. Different challenges.<br /><em>One belief in what’s possible.</em></h1>
        <p className={c.wLead}>From establishing a professional presence to reimagining a hospitality business and creating entirely new interactive experiences, explore how strategy, creativity and technology come together.</p>
      </header>

      <div className={c.features}>
        {CASES.map((p) => {
          const theme = {
            '--c-bg': p.theme.bg, '--c-ink': p.theme.ink, '--c-muted': p.theme.muted, '--c-accent': p.theme.accent,
            '--c-display': p.theme.display === 'serif' ? 'Georgia, "Times New Roman", serif' : 'var(--sans)',
          } as CSSProperties;
          const moment = MOMENTS.find((m) => m.id === p.moment)!;
          return (
            <article key={p.slug} className={`${c.featureRow} ${p.theme.dark ? c.isDarkRow : ''}`} style={theme} aria-labelledby={`w-${p.slug}`}>
              <Link className={c.fMedia} href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true">
                <figure className={c.desktop} style={{ margin: 0 }}>
                  <div className={c.bar}><i /><i /><i /><span>{p.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span></div>
                  <img src={p.hero.src} alt="" width={p.hero.width} height={p.hero.height} loading="lazy" style={p.hero.height > p.hero.width * 0.8 ? { aspectRatio: '16 / 10', objectFit: 'cover', objectPosition: 'top left' } : undefined} />
                </figure>
              </Link>
              <div className={c.fCopy}>
                <span className={c.fTag}>{p.category} · {p.industry} · {moment.name}</span>
                <h2 id={`w-${p.slug}`}>{p.headline}</h2>
                <h3>{p.name}</h3>
                <p style={{ marginTop: 14 }}>{p.summary}</p>
                <ul className={c.fCaps} aria-label="Capabilities">{p.capabilities.slice(0, 4).map((x) => <li key={x}>{x}</li>)}</ul>
                <div className={c.fLinks}>
                  <Link className={c.fRead} href={`/work/${p.slug}`}>Read the case study <span aria-hidden="true">→</span></Link>
                  <a className={c.fLive} href={p.liveUrl} target="_blank" rel="noopener noreferrer" data-cta={`work-live-${p.slug}`}>Live site ↗<span className={s.srOnly}> (opens in a new tab)</span></a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section className={c.more} aria-labelledby="more-title">
        <Label>More from the studio</Label>
        <h2 id="more-title" style={{ marginTop: 40 }}>Products, ventures <em>and advisory work.</em></h2>
        <div className={c.moreGrid}>
          {LEGACY.map((p) => (
            <Link key={p.slug} className={c.mCard} href={p.href}>
              <img src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="lazy" />
              <div><small>{p.industry} · {p.category}</small><strong>{p.name}</strong><p>{p.summary}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <ClosingCta
        href={BOOKING.digital}
        kicker="Your project next?"
        title={<>Whatever’s next for your business, <em>let’s bring it to life.</em></>}
        body="See what we offer, with transparent starting prices, or start a project and we’ll help you find the right starting point."
        cta="work-footer"
        ctaLabel="Schedule an Introduction"
        emailSubject="Start a project"
        start={{ href: '/solutions/digital-experiences', label: 'Explore Digital Experiences' }}
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}
