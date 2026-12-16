'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BOOKING_URL } from '../solutions/config';
import { useLatestArticle, type LatestArticle } from './LatestArticle';
import s from './site-header.module.css';

// The one header for the whole site. Menus are plain lists of links that open
// on hover or click (desktop) and as tap-to-expand sections (small screens).
// To change what the menu offers, edit MENUS below. List only pages that
// exist: an empty group or a dead link should never ship.

type MenuLink = { label: string; href: string; note?: string };
type Menu = {
  id: string;
  label: string;
  groups: { title: string; links: MenuLink[] }[];
  all?: MenuLink;
  feature?: { kicker: string; title: string; body: string; href: string; cta: string };
};

const MENUS: Menu[] = [
  {
    id: 'solutions',
    label: 'Solutions',
    groups: [
      { title: 'Build', links: [
        { label: 'Websites + digital experiences', href: '/solutions/digital-experiences', note: 'Sites, portals and interactive tools' },
      ] },
      { title: 'Grow', links: [
        { label: 'Agency growth program', href: '/solutions/insurance', note: 'Prospects, website and systems for independent agencies' },
      ] },
      { title: 'Advise', links: [
        { label: 'Business + technology assessment', href: '/solutions/business-assessment', note: 'What to keep, connect or replace' },
        { label: 'Strategy + AI workshops', href: '/solutions/strategy-innovation-workshops', note: 'Half-day and full-day working sessions' },
      ] },
    ],
    all: { label: 'All solutions', href: '/solutions' },
    feature: {
      kicker: 'Not sure where to start?',
      title: 'Business + technology assessment',
      body: 'A fixed-fee review of your tools, workflows and AI options, ending in a prioritized roadmap.',
      href: '/solutions/business-assessment',
      cta: 'See what’s included',
    },
  },
  {
    id: 'industries',
    label: 'Industries',
    groups: [
      { title: 'Insurance', links: [
        { label: 'Independent insurance agencies', href: '/solutions/insurance', note: 'The agency growth program' },
        { label: 'Insurance carriers', href: '/solutions/insurance/partners', note: 'Help your appointed agencies grow' },
      ] },
      { title: 'More industries', links: [
        { label: 'Environmental + waste', href: '/solutions/environmental-waste', note: 'A technology partner for operators' },
        { label: 'Senior living', href: '/solutions/senior-living', note: 'Project Move In' },
      ] },
    ],
  },
  {
    id: 'work',
    label: 'Work',
    groups: [
      { title: 'Client projects', links: [
        { label: 'Sertler & Associates', href: '/work/sertler-associates', note: 'A five-language agency website' },
        { label: 'Enterprise AI advisory', href: '/work/enterprise-ai-advisory', note: 'A focused first AI investment' },
        { label: 'The Paddle House at Goose Hill', href: '/work/goose-hill', note: 'A hospitality brand online' },
      ] },
      { title: 'Products we’ve built', links: [
        { label: 'HarborIQ', href: '/work/harboriq', note: 'An operating platform for agencies' },
        { label: 'Universe Companion', href: '/work/universe-companion', note: 'A spoiler-safe viewing guide' },
      ] },
    ],
    all: { label: 'All work', href: '/work' },
  },
  {
    id: 'company',
    label: 'Company',
    groups: [
      { title: 'WRKSTREAM', links: [
        { label: 'About', href: '/about', note: 'Who we are and who we help' },
        { label: 'Founder', href: '/about#justin-mayer', note: 'Justin Mayer' },
        { label: 'How we work', href: '/about#how-we-work', note: 'What to expect from an engagement' },
      ] },
      { title: 'Ventures', links: [
        { label: 'What we’re building', href: '/#building', note: 'Our own products and ventures' },
      ] },
    ],
  },
];

// Resources appears only once at least one article is live, so the menu never
// links to an empty library.
function resourcesMenu(latest: LatestArticle): Menu | null {
  if (!latest) return null;
  return {
    id: 'resources',
    label: 'Resources',
    groups: [
      { title: 'Read', links: [
        { label: 'Insights', href: '/insights', note: 'Advice and comparisons' },
      ] },
      { title: 'By industry', links: [
        { label: 'For insurance agencies', href: '/resources/insurance', note: 'A curated collection' },
        { label: 'Agency Technology Index', href: '/agency-technology-index/directory', note: 'Software directory for independent agencies' },
      ] },
    ],
    all: { label: 'All resources', href: '/resources' },
    feature: { kicker: 'Latest', title: latest.title, body: latest.dek, href: latest.href, cta: 'Read the article' },
  };
}

const isCurrent = (menu: Menu, path: string) =>
  [...menu.groups.flatMap((g) => g.links), ...(menu.all ? [menu.all] : [])].some((l) => {
    const base = l.href.split('#')[0];
    return base !== '/' && (path === base || path.startsWith(`${base}/`));
  });

export type SiteHeaderProps = {
  /** Names the booking button in analytics, e.g. "agency-nav". */
  cta: string;
  ctaLabel?: string;
  /** Audience-specific TidyCal link; null or omitted uses the general intro. */
  href?: string | null;
  hideCta?: boolean;
  /** 'dark' for pages with the ink background (the homepage). */
  tone?: 'light' | 'dark';
};

export default function SiteHeader({ cta, ctaLabel = 'Book an intro', href, hideCta = false, tone = 'light' }: SiteHeaderProps) {
  const path = usePathname() ?? '';
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const root = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);
  // Which menu was opened by a click (as opposed to hover). A click on a menu
  // that hover already opened should keep it open, not snap it shut.
  const pinned = useRef<string | null>(null);

  const resources = resourcesMenu(useLatestArticle());
  const menus = resources ? [...MENUS.slice(0, 3), resources, MENUS[3]] : MENUS;

  // Hover opens after a short pause so brushing past the bar does nothing, and
  // closes after a longer one so a diagonal move toward the panel keeps it up.
  const later = (id: string | null, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { pinned.current = null; setOpen(id); }, ms);
  };
  const cancel = () => window.clearTimeout(timer.current);
  const closeAll = () => { cancel(); pinned.current = null; setOpen(null); setSheet(false); };
  const toggle = (id: string) => {
    cancel();
    const close = open === id && pinned.current === id;
    pinned.current = close ? null : id;
    setOpen(close ? null : id);
  };

  useEffect(() => {
    if (!open && !sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const id = open;
      closeAll();
      // Return focus to whatever opened the menu.
      root.current?.querySelector<HTMLElement>(id ? `[data-menu="${id}"]` : '[data-sheet-toggle]')?.focus();
    };
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) closeAll(); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
    // closeAll only touches refs and setters, so it is safe to leave out.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, sheet]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const book = { href: href ?? BOOKING_URL, target: '_blank', rel: 'noopener noreferrer', 'data-cta': cta };

  return (
    <header
      ref={root}
      className={`${s.header} ${tone === 'dark' ? s.dark : s.light}`}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse' && !pinned.current) later(null, 220); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null); }}
    >
      <div className={s.bar}>
        <Link className={s.wordmark} href="/" aria-label="WRKSTREAM home" onClick={closeAll}><span>WRK</span>STREAM</Link>

        <nav className={s.items} aria-label="Primary">
          {menus.map((m) => (
            <button
              key={m.id}
              type="button"
              className={s.item}
              data-menu={m.id}
              data-current={isCurrent(m, path) || undefined}
              aria-expanded={open === m.id}
              aria-controls={`menu-${m.id}`}
              onClick={() => toggle(m.id)}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !pinned.current) later(m.id, open ? 140 : 90); }}
            >
              {m.label}<span className={s.caret} aria-hidden="true" />
            </button>
          ))}
        </nav>

        <div className={s.actions}>
          {!hideCta && <a className={s.cta} {...book}>{ctaLabel} <span aria-hidden="true">↗</span><span className={s.srOnly}> (opens TidyCal in a new tab)</span></a>}
          <button type="button" className={s.sheetToggle} data-sheet-toggle aria-expanded={sheet} aria-controls="site-menu-sheet" onClick={() => { setOpen(null); setSheet(!sheet); }}>
            {sheet ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Desktop panels. All stay in the HTML so crawlers and assistive tech can read every link. */}
      {menus.map((m) => (
        <div key={m.id} id={`menu-${m.id}`} className={s.panel} hidden={open !== m.id} onPointerEnter={cancel}>
          <div className={s.panelInner}>
            <div className={s.groups}>
              {m.groups.map((g) => (
                <div key={g.title} className={s.group}>
                  <p className={s.groupTitle}>{g.title}</p>
                  <ul>
                    {g.links.map((l) => (
                      <li key={l.href + l.label}>
                        <Link href={l.href} onClick={closeAll} aria-current={path === l.href ? 'page' : undefined}>
                          <b>{l.label}</b>{l.note && <small>{l.note}</small>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {m.all && <Link className={s.all} href={m.all.href} onClick={closeAll}>{m.all.label} <span aria-hidden="true">→</span></Link>}
            </div>
            {m.feature && (
              <Link className={s.feature} href={m.feature.href} onClick={closeAll}>
                <span className={s.groupTitle}>{m.feature.kicker}</span>
                <b>{m.feature.title}</b>
                <span className={s.featureBody}>{m.feature.body}</span>
                <span className={s.featureCta}>{m.feature.cta} <span aria-hidden="true">→</span></span>
              </Link>
            )}
          </div>
        </div>
      ))}

      {/* Small screens: one sheet, each menu a tap-to-expand section. */}
      <div id="site-menu-sheet" className={s.sheet} hidden={!sheet}>
        {menus.map((m) => (
          <details key={m.id} className={s.sheetGroup}>
            <summary>{m.label}</summary>
            <ul>
              {m.groups.flatMap((g) => g.links).map((l) => (
                <li key={l.href + l.label}><Link href={l.href} onClick={closeAll}>{l.label}</Link></li>
              ))}
              {m.all && <li><Link href={m.all.href} onClick={closeAll}>{m.all.label} →</Link></li>}
            </ul>
          </details>
        ))}
        {!hideCta && <a className={s.sheetCta} {...book}>{ctaLabel} <span aria-hidden="true">↗</span></a>}
      </div>
    </header>
  );
}
