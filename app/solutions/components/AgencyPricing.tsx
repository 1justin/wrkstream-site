import { AGENCY_PACKAGES, BOOKING, PACKAGE_ROWS, SYSTEM_PAYMENT_OPTIONS, paymentTotal, usd } from '../config';
import { BookLink } from './chrome';
import a from '../insurance/agency.module.css';

const CONTINUING_WORK = [
  ['Build the foundation', 'The prospecting, cross-sell, website and setup work in Growth Accelerator.'],
  ['Refresh the opportunities', 'Quarterly intelligence refreshes to keep your producers focused.'],
  ['Improve the systems', 'Defined website enhancements and quarterly technology improvements.'],
  ['Keep a working rhythm', 'Monthly strategy meetings and ongoing AI evaluation and enablement.'],
];

export default function AgencyPricing({ showPrices, draft = false }: { showPrices: boolean; draft?: boolean }) {
  const annual = AGENCY_PACKAGES.find(p => p.id === 'system')!;
  const upfront = SYSTEM_PAYMENT_OPTIONS[0];
  const monthly = SYSTEM_PAYMENT_OPTIONS[1];
  const savings = paymentTotal(monthly) - paymentTotal(upfront);

  return <div className={a.pricing}>
    <article className={a.annual} aria-labelledby="pkg-system">
      <div className={a.annualOffer}>
        <span className={a.annualLabel}>The ongoing partnership</span>
        <h3 id="pkg-system">Growth System</h3>
        <p className={a.annualSummary}>Build the foundation. Keep improving it all year.</p>
        {showPrices ? <>
          <div className={a.annualPrice}>{usd(annual.price)}<span> / year</span></div>
          <p className={a.annualTerms}>About {usd(annual.price / 12)} per month, paid annually.<br />12-month commitment.</p>
          <p className={a.monthlyAlternative}>Or {usd(monthly.amount)}/month for 12 months.<br /><span>{usd(paymentTotal(monthly))} total.</span></p>
          {draft && <p className={a.annualTerms}>Draft prices for review</p>}
        </> : <p className={a.annualTerms}>A 12-month engagement, scoped to your agency.</p>}
        <BookLink href={BOOKING.agency} cta="agency-package-system">Plan your annual partnership</BookLink>
        {showPrices && <>
          <details className={a.paymentDetails}>
            <summary>Compare payment schedules</summary>
            <table><caption>Same 12-month commitment. Choose how you pay.</caption><thead><tr><th scope="col">Schedule</th><th scope="col">Payment</th><th scope="col">Year total</th></tr></thead><tbody>
              {SYSTEM_PAYMENT_OPTIONS.map(option => <tr key={option.id}><th scope="row">{option.label}</th><td>{option.payments} × {usd(option.amount)}</td><td>{usd(paymentTotal(option))}</td></tr>)}
            </tbody></table>
            <p>Pay annually and save {usd(savings)} compared with 12 monthly payments. All options cover the full year.</p>
          </details>
          <a className={a.annualCalc} href="#roi-system">Explore the economics</a>
        </>}
      </div>
      <div className={a.annualWork}>
        <h4>From the initial build to the next opportunity.</h4>
        <ul>{CONTINUING_WORK.map(([title, body]) => <li key={title}><b>{title}</b><p>{body}</p></li>)}</ul>
        <p className={a.annualBoundary}>Your producers handle outreach and sales. We handle the agreed research, digital work and improvements.</p>
      </div>
    </article>

    <div className={a.projectHeading}><h3>Need a focused project first?</h3><p>Start with direction or implementation. Move into an ongoing partnership when it fits.</p></div>
    <div className={a.projectGrid}>
      {AGENCY_PACKAGES.filter(p => p.id !== 'system').map(p => <article key={p.id} className={a.project} aria-labelledby={`pkg-${p.id}`}>
        <span className={a.eyebrow}>{p.cadence}</span>
        <h3 id={`pkg-${p.id}`}>{p.name}</h3>
        <p>{p.summary}</p>
        {showPrices && <div className={a.projectPrice}>{usd(p.price)}<span> total</span></div>}
        {showPrices && p.id === 'accelerator' && <p className={a.projectEquivalent}>{usd(p.price / 3)}/month equivalent over three months.</p>}
        <p className={a.projectTerms}>Fixed project. {p.id === 'accelerator' ? 'Monthly equivalent is a comparison, not a payment schedule. ' : ''}Scope, timing and payment terms agreed before work begins.</p>
        <details className={a.projectDetails}><summary>What’s included</summary><dl>{PACKAGE_ROWS.map(row => <div key={row.key}><dt>{row.label}</dt><dd>{p.rows[row.key]}</dd></div>)}</dl></details>
        <BookLink href={BOOKING.agency} cta={`agency-package-${p.id}`} variant="ghost">Discuss {p.name.replace('Growth ', '')}</BookLink>
      </article>)}
    </div>
  </div>;
}
