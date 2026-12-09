'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import s from '../solutions.module.css';

// FICTIONAL SAMPLE DATA. These businesses do not exist. They illustrate how
// the three sources combine; they are not leads, customers or carrier
// decisions. Keep them generic: no real company names or places.
type Opportunity = {
  name: string;
  priority: 'High' | 'Medium';
  book: string;
  appetite: string;
  market: string;
  coverage: string;
  territory: string;
  contact: string;
  next: string;
};

const SAMPLES: Record<'new' | 'cross', Opportunity[]> = {
  new: [
    {
      name: 'Commercial landscaping company',
      priority: 'High',
      book: 'You already insure several similar contractors',
      appetite: 'Fits an appointed carrier’s small-contractor appetite',
      market: 'Recently added a second crew and fleet vehicles',
      coverage: 'General liability · Commercial auto · Workers’ comp',
      territory: 'Inside your core territory',
      contact: 'Owner identified and contact verified',
      next: 'Producer outreach',
    },
    {
      name: 'Two-location family restaurant',
      priority: 'Medium',
      book: 'Similar hospitality accounts in your book',
      appetite: 'BOP and liquor liability appetite with one appointed carrier',
      market: 'Permit filed for a third location',
      coverage: 'BOP · Liquor liability · Workers’ comp',
      territory: 'Adjacent county',
      contact: 'General inbox only — decision-maker to confirm',
      next: 'Verify the decision-maker',
    },
    {
      name: 'Residential HVAC contractor',
      priority: 'Medium',
      book: 'Few trade accounts today — a growth gap',
      appetite: 'Appointed carrier is actively writing HVAC trades',
      market: 'Hiring technicians; strong local reviews',
      coverage: 'General liability · Inland marine · Commercial auto',
      territory: 'Inside your core territory',
      contact: 'Owner identified, contact not yet verified',
      next: 'Verify contact, then outreach',
    },
  ],
  cross: [
    {
      name: 'Electrical contractor (existing client)',
      priority: 'High',
      book: 'Commercial auto only, with you for six years',
      appetite: 'Appointed carrier writes GL for electrical trades',
      market: 'Hiring field technicians',
      coverage: 'Review: General liability · Workers’ comp · Umbrella',
      territory: 'Current client',
      contact: 'Existing relationship with your account manager',
      next: 'Coverage review before renewal',
    },
    {
      name: 'Dental practice (existing client)',
      priority: 'Medium',
      book: 'BOP in force; no cyber or EPLI on record',
      appetite: 'Cyber and EPLI available through an appointed market',
      market: 'Opened a second office',
      coverage: 'Review: Cyber · EPLI · Property schedule',
      territory: 'Current client',
      contact: 'Existing relationship with the practice manager',
      next: 'Producer conversation',
    },
    {
      name: 'Homeowner client who started a business',
      priority: 'Medium',
      book: 'Personal lines household, home and auto',
      appetite: 'Small-business BOP appetite with an appointed carrier',
      market: 'New LLC registered at the home address',
      coverage: 'Review: Home-business coverage · BOP · Commercial auto',
      territory: 'Current client',
      contact: 'Existing relationship with the household',
      next: 'Personal-to-commercial check-in',
    },
  ],
};

const MODES = [
  { id: 'new', label: 'New business' },
  { id: 'cross', label: 'Cross-sell' },
] as const;

export default function OpportunityExplorer() {
  const [mode, setMode] = useState<'new' | 'cross'>('new');
  const items = SAMPLES[mode];

  return (
    <div className={s.explorer}>
      <div className={s.explorerTop}>
        <div className={s.toggle} role="group" aria-label="Opportunity type">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => { setMode(m.id); track('Opportunity sample toggled', { mode: m.id }); }}
            >
              {m.label}
            </button>
          ))}
        </div>
        <span className={s.sampleTag}>Fictional sample</span>
      </div>

      <ol className={s.oppList} aria-live="polite" aria-label={`Sample ${mode === 'new' ? 'new-business' : 'cross-sell'} opportunities, highest priority first`}>
        {items.map((o, i) => (
          <li key={o.name} className={s.opp}>
            <div className={s.oppHead}>
              <span className={s.oppRank}>0{i + 1}</span>
              <h3>{o.name}</h3>
              <span className={o.priority === 'High' ? s.prioHigh : s.prioMed}>{o.priority} priority</span>
            </div>
            <ul className={s.signals} aria-label="Why it surfaced">
              <li><b className={s.sigBook}>Book</b>{o.book}</li>
              <li><b className={s.sigAppetite}>Appetite</b>{o.appetite}</li>
              <li><b className={s.sigMarket}>Market</b>{o.market}</li>
            </ul>
            <dl className={s.oppMeta}>
              <div><dt>Potential coverage</dt><dd>{o.coverage}</dd></div>
              <div><dt>Territory</dt><dd>{o.territory}</dd></div>
              <div><dt>Contact status</dt><dd>{o.contact}</dd></div>
              <div><dt>Next action</dt><dd>{o.next}</dd></div>
            </dl>
          </li>
        ))}
      </ol>
      <p className={s.fine}>
        Illustrative businesses, not real prospects or leads. Every potential fit is reviewed by your producers
        and remains subject to carrier underwriting.
      </p>
    </div>
  );
}
