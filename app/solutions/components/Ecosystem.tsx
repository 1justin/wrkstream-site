import s from '../solutions.module.css';

// "Your tools → our engine → results". Built from real lists (not an image)
// so it reads correctly to screen readers and search engines, and reflows to
// a vertical stack on phones. Lines and motion are decoration in CSS only.
// Defaults are the insurance agency version; other pages pass their own.

type Item = [title: string, detail: string];

export type EcosystemProps = {
  inHead?: string;
  inputs?: Item[];
  coreTag?: string;
  coreTitle?: [string, string];
  coreBody?: string;
  coreChips?: string[];
  outHead?: string;
  outputs?: Item[];
  /** Read by screen readers in place of the diagram. */
  caption?: string;
  /** Optional line under the diagram, e.g. what flows back to the client. */
  footnote?: string;
};

const AGENCY: Required<Omit<EcosystemProps, 'footnote'>> = {
  inHead: 'The tools you already use',
  inputs: [
    ['AMS', 'Your agency management system'],
    ['CRM', 'Pipeline and contacts'],
    ['Carrier portals', 'Appetite and quoting'],
    ['Lead sources', 'Prospect and lead data'],
    ['Website', 'Your digital front door'],
    ['Google Business Profile', 'Local search and reviews'],
    ['Social media', 'Your agency’s channels'],
  ],
  coreTag: 'Run by our team',
  coreTitle: ['WRKSTREAM', 'Growth Engine'],
  coreBody: 'Connects your systems, finds the opportunities and keeps everything running.',
  coreChips: ['Data', 'Automation', 'AI', 'People'],
  outHead: 'What your agency gets',
  outputs: [
    ['Prioritized prospects', 'Who to call next, and why'],
    ['Cross-sell opportunities', 'Gaps in your current book'],
    ['More inbound leads', 'Found online, sent to the right producer'],
    ['Faster follow-up', 'Fewer opportunities slip through'],
    ['Clear reporting', 'What’s working, in plain language'],
  ],
  caption:
    'Your existing tools (AMS, CRM, carrier portals, lead sources, website, Google Business Profile and social media) connect to the WRKSTREAM Growth Engine, which our team runs, to produce prioritized prospects, cross-sell opportunities, more inbound leads, faster follow-up and clear reporting.',
};

export default function Ecosystem(props: EcosystemProps) {
  const c = { ...AGENCY, ...props };
  const id = `eco-${c.coreTitle.join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return (
    <figure className={s.eco} aria-labelledby={id}>
      <div className={s.ecoSide}>
        <h3 className={s.ecoHead}>{c.inHead}</h3>
        <ul className={`${s.ecoList} ${s.ecoIn}`}>
          {c.inputs.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
        </ul>
      </div>

      <div className={s.ecoArrow} aria-hidden="true">↓</div>

      <div className={s.ecoCore}>
        <span className={s.ecoCoreTag}>{c.coreTag}</span>
        <strong>{c.coreTitle[0]}<br />{c.coreTitle[1]}</strong>
        <p>{c.coreBody}</p>
        <ul aria-label="What powers it">
          {c.coreChips.map((chip) => <li key={chip}>{chip}</li>)}
        </ul>
      </div>

      <div className={s.ecoArrow} aria-hidden="true">↓</div>

      <div className={s.ecoSide}>
        <h3 className={s.ecoHead}>{c.outHead}</h3>
        <ul className={`${s.ecoList} ${s.ecoOut}`}>
          {c.outputs.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
        </ul>
      </div>

      <figcaption id={id} className={s.srOnly}>{c.caption}</figcaption>
      {props.footnote && <p className={s.ecoFoot}>{props.footnote}</p>}
    </figure>
  );
}
