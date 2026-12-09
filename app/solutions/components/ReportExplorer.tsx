'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import s from '../solutions.module.css';

// FICTIONAL SAMPLE. A made-up company, used only to show what the private
// report looks like. No client data belongs here.

const VIEWS = [
  { id: 'executive', label: 'Executive summary' },
  { id: 'technology', label: 'Technology & AI' },
  { id: 'roadmap', label: 'Action roadmap' },
] as const;
type View = (typeof VIEWS)[number]['id'];

const MATURITY: [string, number][] = [
  ['Strategy', 75],
  ['Technology', 55],
  ['Operations', 40],
  ['AI adoption', 25],
  ['Governance', 45],
  ['Investment', 60],
];

const ROADMAP = [
  { when: '30 days', title: 'Quick wins', body: 'Inventory software licenses, set AI usage guidelines and streamline customer intake.' },
  { when: '90 days', title: 'Build foundations', body: 'Improve CRM workflows and test the integrations that matter most.' },
  { when: '12 months', title: 'Scale', body: 'Review early results and prioritize the larger investments.' },
];

export default function ReportExplorer() {
  const [view, setView] = useState<View>('executive');

  return (
    <div className={s.report}>
      <div className={s.reportBar}>
        <div>
          <span className={s.reportKicker}>WRKSTREAM · Private report</span>
          <strong className={s.reportTitle}>Sample company · Opportunity assessment</strong>
        </div>
        <span className={s.sampleTag}>Fictional sample</span>
      </div>

      <div className={s.toggle} role="group" aria-label="Report view">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={view === v.id}
            onClick={() => { setView(v.id); track('Sample report view', { view: v.id }); }}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className={s.reportBody} aria-live="polite">
        {view === 'executive' && (
          <>
            <dl className={s.reportStats}>
              <div><dt>Opportunities</dt><dd>14</dd></div>
              <div><dt>Quick wins</dt><dd>5</dd></div>
              <div><dt>Priority risks</dt><dd>3</dd></div>
            </dl>
            <h3>Leadership priorities</h3>
            <p>Cut duplicate software, streamline customer intake and adopt AI responsibly. Confirm the benefits on a small scale before making larger investments.</p>
          </>
        )}

        {view === 'technology' && (
          <>
            <h3>Current-state maturity <span className={s.reportUnit}>score out of 100</span></h3>
            <ul className={s.bars}>
              {MATURITY.map(([name, score]) => (
                <li key={name}>
                  <span>{name}</span>
                  <b>{score}</b>
                  <i aria-hidden="true"><i style={{ width: `${score}%` }} /></i>
                </li>
              ))}
            </ul>
            <p><strong>Sample finding:</strong> overlapping subscriptions and inconsistent handling of company data in AI tools. Next step: review licenses and agree on a short list of approved tools.</p>
          </>
        )}

        {view === 'roadmap' && (
          <>
            <ol className={s.roadmap}>
              {ROADMAP.map((r) => (
                <li key={r.when}><span className={s.num}>{r.when.toUpperCase()}</span><h3>{r.title}</h3><p>{r.body}</p></li>
              ))}
            </ol>
            <p>In a real report, every recommendation includes the reasoning, dependencies, an indicative cost and a proposed owner.</p>
          </>
        )}
      </div>
      <p className={s.fine}>Illustrative only. This public demo contains no client data.</p>
    </div>
  );
}
