import s from '../solutions.module.css';

// "Your tools → our engine → results". Built from real lists (not an image)
// so it reads correctly to screen readers and search engines, and reflows to
// a vertical stack on phones. Lines and motion are decoration in CSS only.

const INPUTS = [
  ['AMS', 'Your agency management system'],
  ['CRM', 'Pipeline and contacts'],
  ['Carrier portals', 'Appetite and quoting'],
  ['Lead sources', 'Prospect and lead data'],
  ['Website', 'Your digital front door'],
  ['Google Business Profile', 'Local search and reviews'],
  ['Social media', 'Your agency’s channels'],
];

const OUTPUTS = [
  ['Prioritized prospects', 'Who to call next, and why'],
  ['Cross-sell opportunities', 'Gaps in your current book'],
  ['More inbound leads', 'Found online, sent to the right producer'],
  ['Faster follow-up', 'Fewer opportunities slip through'],
  ['Clear reporting', 'What’s working, in plain language'],
];

export default function Ecosystem() {
  return (
    <figure className={s.eco} aria-labelledby="eco-caption">
      <div className={s.ecoSide}>
        <h3 className={s.ecoHead}>The tools you already use</h3>
        <ul className={`${s.ecoList} ${s.ecoIn}`}>
          {INPUTS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
        </ul>
      </div>

      <div className={s.ecoArrow} aria-hidden="true">↓</div>

      <div className={s.ecoCore}>
        <span className={s.ecoCoreTag}>Run by our team</span>
        <strong>WRKSTREAM<br />Growth Engine</strong>
        <p>Connects your systems, finds the opportunities and keeps everything running.</p>
        <ul aria-label="What powers it">
          <li>Data</li><li>Automation</li><li>AI</li><li>People</li>
        </ul>
      </div>

      <div className={s.ecoArrow} aria-hidden="true">↓</div>

      <div className={s.ecoSide}>
        <h3 className={s.ecoHead}>What your agency gets</h3>
        <ul className={`${s.ecoList} ${s.ecoOut}`}>
          {OUTPUTS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
        </ul>
      </div>

      <figcaption id="eco-caption" className={s.srOnly}>
        Your existing tools (AMS, CRM, carrier portals, lead sources, website, Google Business Profile and social media)
        connect to the WRKSTREAM Growth Engine, which our team runs, to produce prioritized prospects, cross-sell
        opportunities, more inbound leads, faster follow-up and clear reporting.
      </figcaption>
    </figure>
  );
}
