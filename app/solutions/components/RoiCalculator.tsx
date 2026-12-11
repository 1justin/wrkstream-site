'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { CONTACT_EMAIL, SITE_URL, paymentTotal, usd, type AgencyPaymentOption } from '../config';
import s from '../solutions.module.css';
import { notify, rememberSource } from './notify';
import { PARAMS, compute, validate, type RoiField, type RoiResult, type RoiValues, type SharedRoi } from './roi';

type Pkg = { id: string; name: string; price: number; cadence: string; paymentOptions?: readonly AgencyPaymentOption[] };

const FIELDS: { key: RoiField; label: string; hint: string; prefix?: string; suffix?: string }[] = [
  { key: 'investment', label: 'Program investment', hint: 'What you would spend with us.', prefix: '$' },
  { key: 'premium', label: 'Average annual premium per new account', hint: 'A typical commercial account you want more of.', prefix: '$' },
  { key: 'commission', label: 'Commission rate', hint: 'Your average new-business commission.', suffix: '%' },
  { key: 'accounts', label: 'New accounts won', hint: 'From new prospects and cross-sell combined.' },
  { key: 'retention', label: 'Retention rate (optional)', hint: 'Adds a three-year view. Leave blank to skip.', suffix: '%' },
];

const PAGE_URL = `${SITE_URL}/solutions/insurance`;

// A fixed prefix, not useId(): vinext's server and client renders can
// generate different useId values, which breaks label/description links
// after hydration. There is only one calculator per page.
const id = 'roi';

export default function RoiCalculator({ packages, defaultPackage, defaultInvestment, shared = null }: {
  /** Empty when prices are hidden: the investment field is shown instead. */
  packages: Pkg[];
  defaultPackage: string;
  defaultInvestment: number;
  /** Figures from a shared link, read from the URL by the page. */
  shared?: SharedRoi | null;
}) {
  const usePackages = packages.length > 0;
  const { pkg: sharedPkg, billing: sharedBilling, ...sharedValues } = shared ?? {};
  const [pkgId, setPkgId] = useState(sharedPkg && packages.some((p) => p.id === sharedPkg) ? sharedPkg : defaultPackage);
  const [values, setValues] = useState<RoiValues>({
    investment: String(defaultInvestment), premium: '8000', commission: '12', accounts: '10', retention: '', ...sharedValues,
  });
  const tracked = useRef(false);
  const selected = usePackages ? packages.find((p) => p.id === pkgId) ?? packages[0] : null;
  const [billingId, setBillingId] = useState(sharedBilling ?? 'annual');
  const payment = selected?.paymentOptions?.find(option => option.id === billingId) ?? selected?.paymentOptions?.[0];
  const priced = selected && payment ? { ...selected, price: paymentTotal(payment), cadence: `12-month commitment · ${payment.label.toLowerCase()}` } : selected;

  const noteUse = (pkg = selected?.id) => {
    // Count that the calculator was used, once per visit. Never send the numbers.
    if (!tracked.current) {
      tracked.current = true;
      track('ROI calculator used', { page: window.location.pathname });
      notify('roi-used', { pkg });
    }
  };
  const set = (key: RoiField, value: string) => { setValues((v) => ({ ...v, [key]: value })); noteUse(); };
  const choose = (pid: string) => { setPkgId(pid); noteUse(pid); };

  // A shared link arrives with figures the page read on the server (so the
  // first render already shows them). Package links on the cards use
  // #roi-<package>, handled here after mount.
  useEffect(() => {
    rememberSource();
    if (shared) { track('ROI shared link opened'); notify('roi-link-opened', { pkg: shared.pkg }); }
    const fromHash = () => {
      const m = window.location.hash.match(/^#roi-([a-z]+)$/);
      if (!m || !packages.some((x) => x.id === m[1])) return;
      setPkgId(m[1]);
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('roi')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
      // Reset the hash so clicking the same package link again still works.
      history.replaceState(null, '', '#roi');
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [packages, shared]);

  const effective: RoiValues = priced ? { ...values, investment: String(priced.price) } : values;
  const { errors, nums } = validate(effective);
  const valid = Object.keys(errors).length === 0;
  const result = valid
    ? compute({ investment: nums.investment!, premium: nums.premium!, commission: nums.commission!, accounts: nums.accounts!, retention: nums.retention })
    : null;

  const fields = FIELDS.filter((f) => !(selected && f.key === 'investment'));

  return (
    <div className={s.calc}>
      {usePackages && (
        <fieldset className={s.pkgPick}>
          <legend><span className={s.step}>1</span>Choose your package</legend>
          <div className={s.pkgPickGrid}>
            {packages.map((p) => {
              const display = p.id === selected?.id && priced ? priced : p;
              return (
              <label key={p.id} className={s.pkgOption}>
                <input type="radio" name="roi-package" value={p.id} checked={selected?.id === p.id} onChange={() => choose(p.id)} />
                <span className={s.pkgOptionName}>{p.name}</span>
                <span className={s.pkgOptionPrice}>{usd(display.price)}</span>
                <span className={s.pkgOptionCadence}>{display.cadence}</span>
              </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <form className={s.calcForm} onSubmit={(e) => e.preventDefault()} noValidate aria-describedby={`${id}-note`}>
        {usePackages && <div className={s.stepLabel}><span className={s.step}>2</span>Add your agency’s numbers</div>}
        {selected?.paymentOptions && <div className={s.field}>
          <label htmlFor={`${id}-billing`}>Annual partnership payment schedule</label>
          <select id={`${id}-billing`} className={s.billingSelect} value={payment?.id ?? 'annual'} onChange={e => { setBillingId(e.target.value); noteUse(); }}>
            {selected.paymentOptions.map(option => <option key={option.id} value={option.id}>{option.label}: {usd(paymentTotal(option))} total</option>)}
          </select>
          <small>The calculator uses the full 12-month cost, whichever schedule you choose.</small>
        </div>}
        {fields.map((f) => {
          const err = errors[f.key];
          return (
            <div className={s.field} key={f.key}>
              <label htmlFor={`${id}-${f.key}`}>{f.label}</label>
              <div className={s.inputWrap} data-invalid={err ? '' : undefined}>
                {f.prefix && <span aria-hidden="true">{f.prefix}</span>}
                <input
                  id={`${id}-${f.key}`}
                  inputMode="decimal"
                  autoComplete="off"
                  value={values[f.key]}
                  onChange={(e) => set(f.key, e.target.value)}
                  aria-invalid={err ? true : undefined}
                  aria-describedby={`${id}-${f.key}-hint${err ? ` ${id}-${f.key}-err` : ''}`}
                />
                {f.suffix && <span aria-hidden="true">{f.suffix}</span>}
              </div>
              <small id={`${id}-${f.key}-hint`}>{f.hint}</small>
              {err && <small className={s.fieldError} id={`${id}-${f.key}-err`}>{err}</small>}
            </div>
          );
        })}
      </form>

      <div className={s.calcOut}>
        <div className={s.calcOutLabel}>{selected ? `Illustrative result · ${selected.name}` : 'Illustrative result'}</div>
        {result ? (
          <>
            <dl className={s.metrics}>
              <div><dt>New written premium</dt><dd>{usd(result.writtenPremium)}</dd></div>
              <div><dt>Gross annual commission</dt><dd>{usd(result.annualCommission)}</dd></div>
              <div className={s.metricKey}>
                <dt>Accounts to recover the investment</dt>
                <dd>{result.recoveryAccounts === null ? '—' : result.recoveryAccounts.toLocaleString('en-US')}</dd>
              </div>
              {result.threeYearCommission !== null && (
                <div><dt>Three-year gross commission, with retention</dt><dd>{usd(result.threeYearCommission)}</dd></div>
              )}
            </dl>
            <p className={s.srOnly} aria-live="polite">
              {result.recoveryAccounts === null
                ? 'Enter a premium and commission rate above zero to see how many accounts recover the investment.'
                : `About ${result.recoveryAccounts} new accounts would recover the investment, before costs.`}
            </p>
            {result.recoveryAccounts === null && (
              <p className={s.calcHint}>Enter a premium and commission rate above zero to see the recovery point.</p>
            )}
            <ShareResults values={effective} result={result} pkg={priced} billing={payment?.id} />
          </>
        ) : (
          <p className={s.calcHint} role="status">Fix the highlighted field to see results.</p>
        )}
        <p className={s.fine} id={`${id}-note`}>
          A hypothetical illustration, not a forecast or guarantee. Gross commission only: it excludes servicing costs,
          producer compensation, timing, close rates and taxes. Nothing you enter is stored unless you choose to email it.
        </p>
      </div>
    </div>
  );
}

function ShareResults({ values, result, pkg, billing }: { values: RoiValues; result: RoiResult; pkg: Pkg | null; billing?: string }) {
  const q = new URLSearchParams();
  if (pkg) q.set('pkg', pkg.id);
  if (billing) q.set('billing', billing);
  for (const [field, key] of Object.entries(PARAMS) as [RoiField, string][]) {
    if (pkg && field === 'investment') continue;
    if (values[field].trim() !== '') q.set(key, values[field].trim());
  }
  const link = `${PAGE_URL}?${q.toString()}#roi`;

  const lines = [
    pkg ? `Package: ${pkg.name} (${usd(pkg.price)}, ${pkg.cadence.toLowerCase()})` : `Investment: ${usd(Number(values.investment.replace(/[$,\s]/g, '')))}`,
    `Average annual premium per new account: ${usd(Number(values.premium.replace(/[$,\s]/g, '')))}`,
    `Commission rate: ${values.commission.replace(/%/g, '')}%`,
    `New accounts won: ${values.accounts}`,
    ...(values.retention.trim() ? [`Retention rate: ${values.retention.replace(/%/g, '')}%`] : []),
    '',
    `New written premium: ${usd(result.writtenPremium)}`,
    `Gross annual commission: ${usd(result.annualCommission)}`,
    `Accounts to recover the investment: ${result.recoveryAccounts ?? 'n/a'}`,
    ...(result.threeYearCommission !== null ? [`Three-year gross commission, with retention: ${usd(result.threeYearCommission)}`] : []),
    '',
    `See or adjust these numbers: ${link}`,
    '',
    'A hypothetical illustration from WRKSTREAM’s agency growth calculator, not a forecast.',
  ].join('\n');

  const subject = 'Agency growth numbers';
  const toSelf = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Here are the numbers I ran:\n\n${lines}`)}`;
  const toUs = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${subject}: I’d like to talk`)}&body=${encodeURIComponent(`Hi Justin,\n\nI ran the numbers for my agency and would like to talk.\n\n${lines}`)}`;

  return (
    <div className={s.shareRow}>
      <a className={s.btnPrimary} href={toUs} onClick={() => { track('ROI results sent', { to: 'wrkstream' }); notify('roi-sent-wrkstream', { pkg: pkg?.id }); }}>Send these to WRKSTREAM</a>
      <a className={s.btnGhostDark} href={toSelf} onClick={() => { track('ROI results sent', { to: 'share' }); notify('roi-sent-share', { pkg: pkg?.id }); }}>Email to myself or a partner</a>
    </div>
  );
}
