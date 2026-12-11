// Browser side of /api/inquiry. Sends the form; if delivery isn't available
// (not configured, offline, rate-limited) the caller falls back to a
// pre-written email so a lead is never lost.

import { CONTACT_EMAIL } from '../../config';
import { INQUIRY_TYPES, type InquiryType } from '../../digital';

export type InquiryPayload = {
  type: InquiryType;
  name: string;
  email: string;
  business?: string;
  website?: string;
  phone?: string;
  offering?: string;
  moment?: string;
  plan?: string;
  objectives?: string[];
  assets?: string[];
  integrations?: string[];
  timing?: string;
  context?: string;
  assessmentFor?: 'insurance-agency';
  preferredCustomers?: string;
  leadSources?: string[];
  channels?: string[];
  channelUrls?: string;
  /** Honeypot: real people never fill this in. */
  company_url?: string;
};

export function campaignSource() {
  try { return sessionStorage.getItem('wrk-source') ?? new URLSearchParams(location.search).get('utm_source'); } catch { return null; }
}

export async function sendInquiry(p: InquiryPayload): Promise<boolean> {
  try {
    const res = await fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...p, source: campaignSource(), page: location.pathname }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** The same details as a pre-filled email, for the fallback path. */
export function inquiryMailto(p: InquiryPayload) {
  const title = p.assessmentFor === 'insurance-agency' ? 'Agency digital opportunity review' : INQUIRY_TYPES[p.type];
  const lines = [
    `Type: ${title}`,
    `Name: ${p.name}`,
    `Email: ${p.email}`,
    p.business && `Business: ${p.business}`,
    p.website && `Website: ${p.website}`,
    p.phone && `Phone: ${p.phone}`,
    p.offering && `Offering: ${p.offering}`,
    p.moment && `Business moment: ${p.moment}`,
    p.plan && `Plan: ${p.plan}`,
    p.objectives?.length && `Objectives: ${p.objectives.join('; ')}`,
    p.assets?.length && `Existing assets: ${p.assets.join('; ')}`,
    p.integrations?.length && `Integrations: ${p.integrations.join('; ')}`,
    p.timing && `Timing: ${p.timing}`,
    p.preferredCustomers && `Preferred customers: ${p.preferredCustomers}`,
    p.leadSources?.length && `Current lead sources: ${p.leadSources.join('; ')}`,
    p.channels?.length && `Active channels: ${p.channels.join('; ')}`,
    p.channelUrls && `Channel links / other sources: ${p.channelUrls}`,
    p.context && `\n${p.context}`,
  ].filter(Boolean);
  const subject = `${title}${p.business ? `: ${p.business}` : ''}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
