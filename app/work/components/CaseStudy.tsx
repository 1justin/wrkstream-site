import Link from 'next/link';
import type { CSSProperties } from 'react';
import { BOOKING, SITE_URL } from '../../solutions/config';
import { MOMENTS, OFFERINGS } from '../../solutions/digital';
import { ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs } from '../../solutions/components/chrome';
import VideoSlot from '../../solutions/components/VideoSlot';
import SectionView from '../../solutions/components/SectionView';
import { CASES, type CaseProject } from '../projects';
import MotionClip from './MotionClip';
import s from '../../solutions/solutions.module.css';
import c from '../case.module.css';

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/**
 * Shared case-study template. Structure is common; each project brings its
 * own personality through `theme` (palette + display face) and optional
 * sections (motion showcase, results, testimonial, disclosure).
 */
export default function CaseStudy({ p }: { p: CaseProject }) {
  const path = `/work/${p.slug}`;
  const offering = OFFERINGS.find((o) => o.id === p.offering)!;
  const moment = MOMENTS.find((m) => m.id === p.moment)!;
  const others = CASES.filter((x) => x.slug !== p.slug);
  const next = others[(CASES.findIndex((x) => x.slug === p.slug)) % others.length];
  const showVideo = Boolean(p.video && (p.video.src || process.env.NODE_ENV !== 'production'));

  const theme = {
    '--c-bg': p.theme.bg,
    '--c-ink': p.theme.ink,
    '--c-muted': p.theme.muted,
    '--c-accent': p.theme.accent,
    '--c-display': p.theme.display === 'serif' ? 'Georgia, "Times New Roman", serif' : 'var(--sans)',
  } as CSSProperties;

  const jsonLd = [
    {
      '@type': 'CreativeWork',
      '@id': `${SITE_URL}${path}#work`,
      name: `${p.name}: ${p.headline}`,
      headline: p.headline,
      description: p.seo.description,
      url: `${SITE_URL}${path}`,
      image: `${SITE_URL}${p.hero.src}`,
      creator: { '@id': ORG_ID },
      genre: p.category,
      about: { '@type': 'Thing', name: p.industry },
      keywords: p.capabilities.join(', '),
    },
    breadcrumbs([['Home', '/'], ['Work', '/work'], [p.name, path]]),
  ];

  return (
    <main className={`${s.page} ${c.page} ${p.theme.dark ? c.isDark : ''}`} style={theme}>
      <SolutionsNav href={BOOKING.digital} cta={`case-${p.slug}-nav`} ctaLabel="Book a call" back={['/work', '← All work']} />

      {/* ---------- hero ---------- */}
      <header className={c.hero}>
        <div className={c.meta}><span>{p.category} / {p.industry}</span><span>{moment.name} · {p.year}</span></div>
        <p className={c.kicker}>{p.name}</p>
        <h1 className={c.title}>{p.headline}</h1>
        <div className={c.heroRow}>
          <p className={c.summary}>{p.summary}</p>
          <div className={c.heroCtas}>
            <a className={c.live} href={p.liveUrl} target="_blank" rel="noopener noreferrer" data-cta={`case-${p.slug}-live`}>
              Visit the live experience <span aria-hidden="true">↗</span><span className={s.srOnly}> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className={c.devices}>
          <figure className={c.desktop}>
            <div className={c.bar}><i /><i /><i /><span>{p.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span></div>
            <img src={p.hero.src} alt={p.hero.alt} width={p.hero.width} height={p.hero.height} fetchPriority="high" />
          </figure>
          {p.mobile && (
            <figure className={c.phone}>
              <img src={p.mobile.src} alt={p.mobile.alt} width={p.mobile.width} height={p.mobile.height} loading="lazy" />
            </figure>
          )}
        </div>
        <ul className={c.caps} aria-label="Capabilities">{p.capabilities.map((x) => <li key={x}>{x}</li>)}</ul>
      </header>

      {/* ---------- challenge ---------- */}
      <section className={c.section} aria-labelledby="challenge">
        <Label n="01">The challenge</Label>
        <div className={c.split}>
          <h2 id="challenge" className={c.h2}>{p.challenge[0]}</h2>
          <div>
            {p.challenge.slice(1).map((t) => <p key={t} className={c.p}>{t}</p>)}
            <div className={c.opportunity}>
              <span>The opportunity we saw</span>
              <p>{p.opportunity}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- approach + gallery ---------- */}
      <section className={`${c.section} ${c.tinted}`} aria-labelledby="approach">
        <Label n="02">The approach</Label>
        <div className={c.split}>
          <h2 id="approach" className={c.h2}>{p.approach[0]}</h2>
          <div>{p.approach.slice(1).map((t) => <p key={t} className={c.p}>{t}</p>)}</div>
        </div>
        <div className={c.gallery}>
          {p.gallery.map((g, i) => (
            <figure key={g.src} className={i === 0 && p.gallery.length % 2 === 1 ? c.gWide : c.gItem}>
              <div className={c.frame}><img src={g.src} alt={g.alt} width={g.width} height={g.height} loading="lazy" /></div>
              {g.caption && <figcaption>{g.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- motion showcase ---------- */}
      {p.motion && p.motion.length > 0 && (
        <SectionView name={`case-${p.slug}-motion`} className={`${c.section} ${c.motion}`} aria-labelledby="motion">
          <Label n="03">Creative production</Label>
          <div className={c.split}>
            <h2 id="motion" className={c.h2}>Photography that moves.</h2>
            <p className={c.p}>Cinematic motion assets created from the owners’ own photography, used to set the mood of the experience without changing what the property looks like.</p>
          </div>
          <div className={c.motionList}>
            {p.motion.map((m) => (
              <article key={m.video} className={m.original ? c.pair : c.single}>
                {m.original && (
                  <figure className={c.before}>
                    <img src={m.original.src} alt={m.original.alt} width={m.original.width} height={m.original.height} loading="lazy" />
                    <figcaption>Original photograph</figcaption>
                  </figure>
                )}
                <figure className={c.after}>
                  <MotionClip src={m.video} poster={m.poster} label={m.title} />
                  <figcaption>{m.original ? 'Motion asset' : 'In motion'}</figcaption>
                </figure>
                <div className={c.motionText}>
                  <h3>{m.title}</h3>
                  <p>{m.approach}</p>
                  {m.usedOn && <span>Used on: {m.usedOn}</span>}
                </div>
              </article>
            ))}
          </div>
        </SectionView>
      )}

      {/* ---------- transformation ---------- */}
      <section className={`${c.section} ${c.feature}`} aria-labelledby="transformation">
        <Label n={p.motion?.length ? '04' : '03'}>The transformation</Label>
        <p id="transformation" className={c.big}>{p.transformation}</p>
        <div className={c.nowGrid}>
          <h3>What {p.slug === 'universe-companion' ? 'fans' : p.industry === 'Hospitality' ? 'guests and owners' : 'prospective clients'} can do now</h3>
          <ol className={c.now}>{p.nowCan.map((t) => <li key={t}>{t}</li>)}</ol>
        </div>
        {p.results && p.results.length > 0 && (
          <ul className={c.results}>{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
        )}
        {p.testimonial && (
          <blockquote className={c.quote}>“{p.testimonial.quote}”<small>{p.testimonial.name} / {p.testimonial.title}</small></blockquote>
        )}
      </section>

      {/* ---------- walkthrough video ---------- */}
      {showVideo && p.video && (
        <SectionView name={`case-${p.slug}-video`} className={c.section} aria-labelledby="walkthrough">
          <Label>Walkthrough / {p.video.length}</Label>
          <h2 id="walkthrough" className={c.h2} style={{ margin: '40px 0 36px' }}>The story behind {p.name}.</h2>
          <VideoSlot
            event="Case study video played"
            src={p.video.src}
            poster={p.video.poster}
            captions={p.video.captions}
            transcript={p.video.transcript}
            length={p.video.length}
            title={`${p.name} case study walkthrough`}
            placeholder={process.env.NODE_ENV !== 'production'}
          />
        </SectionView>
      )}

      {/* ---------- role + related ---------- */}
      <section className={c.section} aria-label="Our role and related offering">
        <div className={c.roleGrid}>
          <div>
            <span className={c.small}>Our role</span>
            <p className={c.p}>{p.role}</p>
            {p.disclosure && <p className={c.disclosure}>{p.disclosure}</p>}
          </div>
          <Link className={c.related} href={`/solutions/digital-experiences#offerings`}>
            <span className={c.small}>Related offering</span>
            <strong>{offering.name}</strong>
            <span className={c.relPrice}>Starting at {usd(offering.from)}</span>
            <span className={c.relGo}>Explore Digital Experiences →</span>
          </Link>
          <Link className={c.related} href={`/work/${next.slug}`}>
            <span className={c.small}>Next project</span>
            <strong>{next.name}</strong>
            <span className={c.relPrice}>{next.category}</span>
            <span className={c.relGo}>Read the case study →</span>
          </Link>
        </div>
      </section>

      <ClosingCta
        href={BOOKING.digital}
        kicker={`${moment.name}? We can help.`}
        title={<>Whatever’s next for your business, <em>let’s bring it to life.</em></>}
        body="Tell us where your business is headed. We’ll help you find the right starting point and show you what your digital experience could become."
        cta={`case-${p.slug}-footer`}
        ctaLabel="Schedule an Introduction"
        emailSubject={`Inspired by ${p.name}`}
        start={{ href: `/solutions/digital-experiences/start?offering=${p.offering}&moment=${p.moment}`, label: 'Start a Project' }}
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}
