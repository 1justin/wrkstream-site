import Image from 'next/image';
import Link from 'next/link';
import { BOOKING, SITE_URL } from '../solutions/config';
import { ClosingCta, JsonLd, Label, SolutionsNav, breadcrumbs, pageMeta } from '../solutions/components/chrome';
import { CASES, PROJECTS, splitHeadline, type LegacyProject } from './projects';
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
    <main className={s.page}>
      <SolutionsNav href={BOOKING.digital} cta="work-nav" ctaLabel="Book a 15-minute intro" />

      <header className={c.wHero}>
        <h1 className={c.wTitle}>Selected <em>work.</em></h1>
        <p className={c.wLead}>Websites, products and advisory projects across industries.</p>
      </header>

      <section aria-label="Featured projects">
        {CASES.map((p, index) => {
          const [head, accent] = splitHeadline(p);
          return (
            <article key={p.slug} className={c.featureRow} aria-labelledby={`w-${p.slug}`}>
              <Link className={c.fMedia} href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true">
                <Image
                  src={p.hero.src}
                  alt=""
                  width={p.hero.width}
                  height={p.hero.height}
                  sizes="(max-width: 1000px) calc(100vw - 48px), (max-width: 1328px) 60vw, 760px"
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </Link>
              <div className={c.fCopy}>
                <p className={c.fName}>{p.name}</p>
                <h2 id={`w-${p.slug}`}>{head}{accent && <em>{accent}</em>}</h2>
                <p className={c.fSummary}>{p.summary}</p>
                <div className={c.fLinks}>
                  <Link className={c.fRead} href={`/work/${p.slug}`}>Read the case study<span className={s.srOnly}> for {p.name}</span> <span aria-hidden="true">→</span></Link>
                  <a className={c.fLive} href={p.liveUrl} target="_blank" rel="noopener noreferrer" data-cta={`work-live-${p.slug}`}>Live site <span aria-hidden="true">↗</span><span className={s.srOnly}> for {p.name} (opens in a new tab)</span></a>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className={c.more} aria-labelledby="more-title">
        <Label>More from the studio</Label>
        <h2 id="more-title" style={{ marginTop: 40 }}>Products, ventures <em>and advisory work.</em></h2>
        <div className={c.moreGrid}>
          {LEGACY.map((p) => (
            <Link key={p.slug} className={c.mCard} href={p.href}>
              <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(max-width: 520px) calc(100vw - 48px), 250px" />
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
        ctaLabel="Book a 15-minute intro"
        emailSubject="Start a project"
        start={{ href: '/solutions/digital-experiences', label: 'Explore Digital Experiences' }}
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}
