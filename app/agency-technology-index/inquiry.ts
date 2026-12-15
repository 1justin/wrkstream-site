import { blank, catalog, evaluate } from './model';

// A minimal, versioned handoff contract. Do not accept an arbitrary email body,
// recipient or HTML from the browser. Forward only these agency-level fields.
const SCALARS = [
  'agency',
  'website',
  'audience',
  'target',
  'audienceWhy',
  'vision',
  'visionTiming',
  'visionNote',
  'size',
  'goal',
  'system',
  'salesHome',
  'crm',
  'techSpendBasis',
  'techSpend',
  'newsSharing',
  'action',
  'handoff',
  'followup',
  'measurement',
  'opsProcess',
  'carrierCount',
  'wholesale',
  'carrierProcess',
  'aiState',
  'aiTools',
  'example',
  'tried',
  'timing',
  'authority',
  'support',
  'demo',
] as const;
const ARRAYS = [
  'recordFunctions',
  'carrierNews',
  'websiteIntent',
  'growthCaps',
  'opsCaps',
  'carrierCaps',
  'aiTasks',
  'priorities',
] as const;
const EMAIL = /^[^\s@\r\n]{1,64}@[^\s@\r\n]{1,190}\.[^\s@\r\n]{2,}$/;
const object = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value);
const clean = (v: unknown, max: number) =>
  typeof v === 'string'
    ? v
        .replace(/[\u0000-\u001f\u007f]/g, ' ')
        .trim()
        .slice(0, max)
    : '';

type Prepared =
  | { ok: false; error: string }
  | {
      ok: true;
      honeypot: boolean;
      demo: boolean;
      email: string;
      subject: string;
      text: string;
    };

export function prepareAtiInquiry(data: unknown): Prepared {
  if (!object(data) || data.consent !== true || !object(data.answers))
    return {
      ok: false,
      error: 'Confirm that you want to share your findings and answers.',
    };
  const name = clean(data.name, 120),
    email = typeof data.email === 'string' ? data.email.trim() : '';
  if (!name || !EMAIL.test(email))
    return { ok: false, error: 'A name and valid work email are required.' };
  const source = data.answers;
  const answers: Record<string, unknown> = { ...blank() };
  for (const key of SCALARS)
    answers[key] = clean(
      source[key],
      key === 'agency' || key === 'system' || key === 'crm' ? 200 : 2000,
    );
  for (const key of ARRAYS)
    answers[key] = Array.isArray(source[key])
      ? source[key]
          .slice(0, 30)
          .map((x) => clean(x, 100))
          .filter(Boolean)
      : [];
  answers.noWebsite = source.noWebsite === true;
  if (!answers.agency || !answers.system || !answers.vision || !answers.goal)
    return {
      ok: false,
      error: 'Complete the agency, direction and core system questions first.',
    };
  if (answers.salesHome === 'separate' && !answers.crm)
    return { ok: false, error: 'Enter the separate CRM name.' };
  if (!answers.noWebsite) {
    try {
      const site = new URL(String(answers.website));
      if (
        !['http:', 'https:'].includes(site.protocol) ||
        !site.hostname.includes('.') ||
        site.username ||
        site.password
      )
        throw new Error();
      answers.website = site.href;
    } catch {
      return {
        ok: false,
        error: 'Enter a valid agency website, or confirm there is no website.',
      };
    }
  }
  if (['total', 'person'].includes(String(answers.techSpendBasis))) {
    const raw = String(answers.techSpend).replace(/[$,\s]/g, '');
    if (!/^\d+(?:\.\d{0,2})?$/.test(raw) || !Number.isFinite(Number(raw)))
      return { ok: false, error: 'Enter a valid software-spend estimate.' };
    answers.techSpend = Math.round(Number(raw));
  } else answers.techSpend = '';
  const tools: Record<string, { name: string; status: string }> = {};
  const selected = [
    ...(answers.growthCaps as string[]),
    ...(answers.opsCaps as string[]),
    ...(answers.carrierCaps as string[]),
  ];
  if (object(source.tools))
    for (const key of selected) {
      if (
        !(key in catalog) ||
        !/^[a-zA-Z]{1,40}$/.test(key) ||
        ['constructor', 'prototype', '__proto__'].includes(key)
      )
        continue;
      const tool = source.tools[key];
      if (object(tool))
        tools[key] = {
          name: clean(tool.name, 300),
          status: clean(tool.status, 40),
        };
    }
  answers.tools = tools;
  const campaign: Record<string, string> = {};
  if (object(data.campaign))
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) {
      const value = clean(data.campaign[key], 80);
      if (/^[a-z0-9_\- .]{1,80}$/i.test(value)) campaign[key] = value;
    }
  // Raw answers preserve the owner's actual context. These are not verified facts.
  const findings = evaluate(answers);
  const text = [
    'ATI conversation request',
    `Name: ${name}`,
    `Email: ${email}`,
    `Agency: ${answers.agency}`,
    `Website: ${answers.noWebsite ? 'No website' : answers.website}`,
    'Consent: Owner explicitly agreed to share ATI answers, including spend and transition plans, for this conversation.',
    'Source page: /agency-technology-index',
    `Campaign: ${JSON.stringify(campaign)}`,
    'Assessment version: ati-1.0-preview',
    '',
    'Answer-based findings:',
    ...findings.findings.map(
      (finding: { title: string; check: string }) =>
        `${finding.title}\nNext check: ${finding.check}`,
    ),
    `Suggested next step: ${findings.routeTitle}`,
    '',
    'Self-reported answer record (not a verified website or system audit):',
    JSON.stringify(answers, null, 2),
  ].join('\n');
  return {
    ok: true,
    honeypot: !!clean(data.company_url, 200),
    demo: !!answers.demo,
    email,
    subject: `ATI conversation request: ${answers.agency}`,
    text,
  };
}
