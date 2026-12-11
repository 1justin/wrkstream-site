// Pure ROI math for the agency calculator, kept apart from the UI so it can
// be checked on its own. Hypothetical illustration only: it ignores servicing
// cost, producer compensation, timing, taxes and close rates.

export type RoiField = 'investment' | 'premium' | 'commission' | 'accounts' | 'retention';
export type RoiValues = Record<RoiField, string>;
export type RoiErrors = Partial<Record<RoiField, string>>;

export type RoiResult = {
  writtenPremium: number;
  annualCommission: number;
  commissionPerAccount: number;
  /** null when one account earns no commission (premium or rate is zero). */
  recoveryAccounts: number | null;
  /** null when retention is left blank. */
  threeYearCommission: number | null;
};

const OPTIONAL: RoiField[] = ['retention'];
const PERCENT: RoiField[] = ['commission', 'retention'];

export function validate(values: RoiValues): { errors: RoiErrors; nums: Record<RoiField, number | null> } {
  const errors: RoiErrors = {};
  const nums = {} as Record<RoiField, number | null>;
  for (const key of Object.keys(values) as RoiField[]) {
    const raw = values[key].trim().replace(/[$,%\s]/g, '');
    if (raw === '') {
      nums[key] = null;
      if (!OPTIONAL.includes(key)) errors[key] = 'Enter a number.';
      continue;
    }
    const n = Number(raw);
    nums[key] = Number.isFinite(n) ? n : null;
    if (!Number.isFinite(n)) errors[key] = 'Enter a number.';
    else if (n < 0) errors[key] = 'Use zero or more.';
    else if (PERCENT.includes(key) && n > 100) errors[key] = 'Use a percentage from 0 to 100.';
    else if (key === 'accounts' && !Number.isInteger(n)) errors[key] = 'Use a whole number of accounts.';
  }
  return { errors, nums };
}

export function compute(n: { investment: number; premium: number; commission: number; accounts: number; retention: number | null }): RoiResult {
  const rate = n.commission / 100;
  const writtenPremium = n.premium * n.accounts;
  const annualCommission = writtenPremium * rate;
  const commissionPerAccount = n.premium * rate;
  const recoveryAccounts = commissionPerAccount > 0 ? Math.ceil(n.investment / commissionPerAccount) : null;
  // Year one plus years two and three, each shrunk by the retention rate.
  const r = n.retention === null ? null : n.retention / 100;
  const threeYearCommission = r === null ? null : annualCommission * (1 + r + r * r);
  return { writtenPremium, annualCommission, commissionPerAccount, recoveryAccounts, threeYearCommission };
}

// Shared-link query keys. Business figures only; nothing that identifies a person.
export const PARAMS: Partial<Record<RoiField, string>> = { investment: 'inv', premium: 'premium', commission: 'rate', accounts: 'accounts', retention: 'ret' };

export type SharedRoi = { pkg?: string; billing?: string } & Partial<Record<RoiField, string>>;

/** Turns a page's query string into calculator values from a shared link. */
export function readShared(q: Record<string, string | string[] | undefined>): SharedRoi | null {
  const one = (k: string) => (typeof q[k] === 'string' ? (q[k] as string).slice(0, 20) : undefined);
  const out: SharedRoi = {};
  for (const [field, key] of Object.entries(PARAMS) as [RoiField, string][]) { const v = one(key); if (v !== undefined) out[field] = v; }
  const pkg = one('pkg'); if (pkg) out.pkg = pkg;
  const billing = one('billing');
  if (billing && ['annual', 'monthly', 'quarterly'].includes(billing)) out.billing = billing;
  return Object.keys(out).length ? out : null;
}
