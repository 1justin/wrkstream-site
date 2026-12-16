import { expandedProducts } from './expanded-products';

// Public-source editorial selection from ATI evidence workbook v0.3 and
// the versioned directory expansion. Original inventory rows remain intact.
// No private research, customer data, transcripts or reputation claims belong here.
export const DIRECTORY_PATH = '/agency-technology-index/directory';
export const CHECKED = '2026-12-16';
export const CHECKED_LABEL = 'Second half of 2026';

export const needs = [
  { value: 'policies', label: 'Manage policies' },
  { value: 'leads', label: 'Manage leads and relationships' },
  { value: 'documents', label: 'Review insurance documents' },
  { value: 'content', label: 'Create marketing content' },
  { value: 'automation', label: 'Connect systems' },
  { value: 'marketing', label: 'Market and retain clients' },
  { value: 'communications', label: 'Handle calls and messages' },
  { value: 'intake', label: 'Collect client information' },
] as const;
export type Need = typeof needs[number]['value'];
export type Source = { title: string; url: string };
export type Price = { plan: string; amount: number; unit: string; basis: string; note?: string; calculated?: boolean; source: Source };
export type Product = {
  id: string; slug: string; name: string; parent: string; aliases: string[];
  category: string; need: Need; insurance: boolean;
  summary: string; use: string; fit: string; limits: string;
  priceSummary: string; priceContext: string; prices: Price[];
  priceLimits: string; official: string; sources: Source[]; owned?: boolean;
};
const source = (title: string, url: string): Source => ({ title, url });
const out = source('Outmarket pricing and billing selector', 'https://outmarket.ai/pricing');
const hp = source('HarborIQ pricing', 'https://harboriq.co/pricing');
const high = source('HighLevel pricing', 'https://www.gohighlevel.com/pricing');
const eleven = source('ElevenLabs creative plans', 'https://elevenlabs.io/pricing');
const higgs = source('Higgsfield pricing in Markdown', 'https://higgsfield.ai/pricing.md');

const originalProducts: Product[] = [
  {
    id: 'ATI-118', slug: 'agencyzoom', name: 'AgencyZoom', parent: 'Vertafore', aliases: ['AgencyZoom CRM'],
    category: 'Insurance CRM', need: 'leads', insurance: true,
    summary: 'Sales and retention automation built for insurance agencies, working alongside an AMS.',
    use: 'Lead pipelines, producer follow-up and customer engagement.',
    fit: 'P&C agencies adding a dedicated sales workflow to their existing management system.',
    limits: 'An AMS extension. The reviewed sources do not establish it as a replacement for policy administration.',
    priceSummary: '$149 / month', priceContext: 'Independent Essential. Up to 7 users.',
    prices: [
      { plan: 'Independent Essential', amount: 149, unit: 'agency / month', basis: 'Monthly', source: source('AgencyZoom plan types', 'https://support.agencyzoom.com/en/articles/16131002-overview-of-plan-types-in-agencyzoom') },
      { plan: 'Independent Essential annual', amount: 1430.4, unit: 'agency / year', basis: 'Annual charge, calculated', note: 'Published monthly equivalent of $119.20 × 12.', calculated: true, source: source('AgencyZoom plan types', 'https://support.agencyzoom.com/en/articles/16131002-overview-of-plan-types-in-agencyzoom') },
    ],
    priceLimits: 'These amounts cover the reviewed independent-agency entry plan. Additional seats, other plans, messaging and any Zapier subscription or task costs need a separate budget.',
    official: 'https://www.agencyzoom.com/',
    sources: [source('AgencyZoom product', 'https://www.agencyzoom.com/'), source('AgencyZoom plan types', 'https://support.agencyzoom.com/en/articles/16131002-overview-of-plan-types-in-agencyzoom'), source('AgencyZoom integrations and AMS FAQ', 'https://www.agencyzoom.com/info/integrations')],
  },
  {
    id: 'ATI-051', slug: 'canva', name: 'Canva', parent: 'Canva; Canva US, Inc. for US billing', aliases: [],
    category: 'Design and content', need: 'content', insurance: false,
    summary: 'A general design platform for graphics, presentations and marketing materials.',
    use: 'Create agency presentations, social graphics and other visual content.',
    fit: 'Agency teams preparing their own branded marketing materials.',
    limits: 'General-purpose creative software. Insurance-specific workflow support was not established in this pilot.',
    priceSummary: 'Not verified', priceContext: 'Plan pricing was not reviewed in this pilot.', prices: [],
    priceLimits: 'No plan amount is asserted here. Confirm current plan, team and content-license terms directly.',
    official: 'https://www.canva.com/',
    sources: [source('About Canva', 'https://www.canva.com/about/'), source('Canva terms and contracting entities', 'https://www.canva.com/policies/terms-of-use/')],
  },
  {
    id: 'ATI-007', slug: 'elevenlabs', name: 'ElevenLabs', parent: 'Eleven Labs Inc.', aliases: ['ElevenCreative', 'ElevenAgents', 'ElevenAPI'],
    category: 'AI creative media', need: 'content', insurance: false,
    summary: 'AI voice, creative media and conversational agents, with APIs and connections to other tools.',
    use: 'Create narrated content, transcribe audio or build voice agents that can use connected tools, with human review.',
    fit: 'Agencies producing media or evaluating a defined voice-agent workflow.',
    limits: 'The vendor has several product families. Creative, Agents and API workflows have different requirements; the entry Creative price does not cover every use case.',
    priceSummary: '$6 / month', priceContext: 'Creative Starter only. Agents and API costs vary.',
    prices: [
      { plan: 'ElevenCreative Starter', amount: 6, unit: 'month', basis: 'Monthly', note: '30,000 credits per month. Promotional first-month pricing excluded.', source: eleven },
      { plan: 'ElevenCreative Starter annual', amount: 60, unit: 'year', basis: 'Billed annually', note: '30,000 credits per month.', source: eleven },
    ],
    priceLimits: 'Credits are usage units, not a guaranteed number of finished assets. Additional usage, licensing and the cost of your selected models need checking. This is not a full pricing assessment.',
    official: 'https://elevenlabs.io/', sources: [eleven, source('ElevenLabs terms for non-EEA users', 'https://elevenlabs.io/terms-of-use')],
  },
  {
    id: 'ATI-001', slug: 'ezlynx', name: 'EZLynx', parent: 'Applied Systems', aliases: ['Applied EZLynx', 'EZLynx Management System'],
    category: 'Agency management system', need: 'policies', insurance: true,
    summary: 'An agency management platform combining policy administration, quoting and renewal workflows.',
    use: 'Manage client and policy information and service work in an insurance system.',
    fit: 'US independent agencies looking for an AMS with quoting capabilities.',
    limits: 'EZLynx also sells a rater and other products. The SALT integration reviewed here routes data to EZLynx Rater; it does not establish every AMS workflow.',
    priceSummary: 'Not verified', priceContext: 'No verified amount in this pilot.', prices: [],
    priceLimits: 'The pilot did not establish a current plan price, included users, implementation charges or contract total. Unknown does not mean pricing is unavailable.',
    official: 'https://www.ezlynx.com/products/management-system',
    sources: [source('EZLynx management system', 'https://www.ezlynx.com/products/management-system'), source('EZLynx company and ownership', 'https://www.ezlynx.com/company/')],
  },
  {
    id: 'ATI-004', slug: 'harboriq', name: 'HarborIQ', parent: 'WRKSTREAM LLC', aliases: ['HarborIQ Free CRM', 'HarborIQ Intelligence'], owned: true,
    category: 'Insurance CRM and carrier research', need: 'leads', insurance: true,
    summary: 'A free agency CRM with paid carrier research and reporting, used alongside your AMS.',
    use: 'Track clients, prospects, renewals and follow-ups; add source-backed carrier answers on Intelligence.',
    fit: 'Independent agencies retaining their AMS and seeking a shared CRM and carrier-research workspace.',
    limits: 'Periodic CSV imports are documented. Automatic AMS synchronization is not supported by the reviewed pricing FAQ.',
    priceSummary: 'Free CRM', priceContext: 'Intelligence: $29 introductory / $49 standard per month.',
    prices: [
      { plan: 'Free CRM', amount: 0, unit: 'agency', basis: 'Free', source: hp },
      { plan: 'Intelligence introductory', amount: 29, unit: 'agency / month', basis: 'Monthly, first 12 months', note: 'Start a paid subscription by December 31, 2026; then $49/month.', source: hp },
      { plan: 'Intelligence introductory annual', amount: 290, unit: 'agency / year', basis: 'First year billed upfront', note: 'Same December 31 eligibility deadline; then $490/year.', source: hp },
      { plan: 'Intelligence standard', amount: 49, unit: 'agency / month', basis: 'Monthly', source: hp },
      { plan: 'Intelligence standard annual', amount: 490, unit: 'agency / year', basis: 'Annual upfront', source: hp },
    ],
    priceLimits: 'Intelligence covers up to 30 people and 300 shared carrier checks per month. Optional $10 packs add 100 checks, with no automatic top-ups. Larger teams require a quote. A complete setup/migration fee policy and paid evaluation conditions remain unresolved.',
    official: 'https://harboriq.co/', sources: [hp, source('HarborIQ free CRM', 'https://harboriq.co/free'), source('HarborIQ terms and WRKSTREAM ownership', 'https://harboriq.co/terms')],
  },
  {
    id: 'ATI-003', slug: 'hawksoft', name: 'HawkSoft', parent: 'HawkSoft; privately held founding group', aliases: ['HawkSoft AMS'],
    category: 'Agency management system', need: 'policies', insurance: true,
    summary: 'An insurance agency management system for client records, policies and service workflows.',
    use: 'Manage client and policy data, documents, downloads and daily service activity.',
    fit: 'Independent agencies needing a dedicated insurance system of record.',
    limits: 'Capabilities vary by interface and connector. A partnership label does not prove automatic lead ownership or full two-way synchronization.',
    priceSummary: 'Not verified', priceContext: 'No verified amount in this pilot.', prices: [],
    priceLimits: 'The pilot did not establish a current subscription, user, conversion or connector fee schedule.',
    official: 'https://www.hawksoft.com/agency-management-system/',
    sources: [source('HawkSoft agency management system', 'https://www.hawksoft.com/agency-management-system/'), source('HawkSoft ownership', 'https://www.hawksoft.com/about/story/')],
  },
  {
    id: 'ATI-008', slug: 'higgsfield', name: 'Higgsfield', parent: 'Higgsfield Inc.', aliases: ['Higgsfield AI'],
    category: 'AI visual media', need: 'content', insurance: false,
    summary: 'AI image and video creation tools for general creative work.',
    use: 'Produce visual assets for reviewed agency marketing content.',
    fit: 'Agency teams with a defined content need and someone responsible for reviewing output.',
    limits: 'General-purpose creative software. Its dynamic pricing page supplies an official Markdown version for plan details.',
    priceSummary: '$19 / month', priceContext: 'Starter. 270 credits per month.',
    prices: [
      { plan: 'Starter', amount: 19, unit: 'month', basis: 'Monthly', note: '270 credits per month.', source: higgs },
      { plan: 'Starter annual', amount: 228, unit: 'year', basis: 'Billed annually', note: '270 credits per month.', source: higgs },
    ],
    priceLimits: 'Credit use varies by model and asset. The pilot did not verify a complete usage-cost scenario, licensing conditions or all higher-tier offers.',
    official: 'https://higgsfield.ai/', sources: [higgs, source('Higgsfield pricing page', 'https://higgsfield.ai/pricing'), source('Higgsfield terms', 'https://higgsfield.ai/terms-of-use-agreement')],
  },
  {
    id: 'ATI-005', slug: 'highlevel', name: 'HighLevel', parent: 'HighLevel LLC, subsidiary of GoHighLevel Inc.', aliases: ['GoHighLevel', 'GHL'],
    category: 'CRM and marketing automation', need: 'leads', insurance: false,
    summary: 'A general CRM and marketing automation platform for contacts, campaigns and connected workflows.',
    use: 'Manage leads and follow-up campaigns with a configurable workflow builder.',
    fit: 'Agencies prepared to configure a general-purpose CRM around their insurance process.',
    limits: 'The reviewed material does not establish native insurance policy administration. Telecom and AI usage sit outside the base subscription.',
    priceSummary: '$97 / month', priceContext: 'Starter. Usage charges apply.',
    prices: [
      { plan: 'Starter', amount: 97, unit: 'account / month', basis: 'Monthly', note: 'Three subaccounts; unlimited users and contacts.', source: high },
      { plan: 'Unlimited', amount: 297, unit: 'account / month', basis: 'Monthly', source: high },
      { plan: 'Founder', amount: 497, unit: 'account / month', basis: 'Monthly', source: high },
      { plan: 'Advanced Account Setup', amount: 1000, unit: 'service', basis: 'Optional one-time service', source: source('HighLevel pricing guide', 'https://help.gohighlevel.com/support/solutions/articles/155000001156-highlevel-pricing-guide') },
    ],
    priceLimits: 'Annual offer mapping remains unresolved after a live-page review. Phone, email, AI, paid add-ons and migration services need their own budget. A 14-day trial is published; it is not proof of zero usage charges.',
    official: 'https://www.gohighlevel.com/', sources: [high, source('HighLevel pricing guide', 'https://help.gohighlevel.com/support/solutions/articles/155000001156-highlevel-pricing-guide'), source('HighLevel terms', 'https://www.gohighlevel.com/terms-of-service')],
  },
  {
    id: 'ATI-006', slug: 'hubspot', name: 'HubSpot', parent: 'HubSpot, Inc. for US contracts', aliases: ['HubSpot Customer Platform', 'Sales Hub'],
    category: 'CRM platform', need: 'leads', insurance: false,
    summary: 'A general customer platform. This pilot reviewed Sales Hub as the sales-workflow example.',
    use: 'Organize contacts, deals and sales activity.',
    fit: 'Agencies needing a configurable CRM rather than assuming a CRM handles policy administration.',
    limits: 'HubSpot is a product family. Sales Hub evidence does not establish the features or prices of every HubSpot product.',
    priceSummary: 'Not verified', priceContext: 'Plan amounts remain unresolved.', prices: [],
    priceLimits: 'An official Sales Hub pricing page was located. This pilot did not establish a comparable plan, seat count and contract total.',
    official: 'https://www.hubspot.com/products/sales',
    sources: [source('HubSpot Sales Hub', 'https://www.hubspot.com/products/sales'), source('HubSpot Sales pricing', 'https://www.hubspot.com/pricing/sales'), source('HubSpot customer terms', 'https://legal.hubspot.com/terms-of-service')],
  },
  {
    id: 'ATI-066', slug: 'insuredmine', name: 'InsuredMine', parent: 'InsuredMine Inc.', aliases: ['InsuredMine CRM'],
    category: 'Insurance CRM', need: 'leads', insurance: true,
    summary: 'An insurance-focused CRM for sales pipelines, customer engagement and analytics.',
    use: 'Coordinate lead follow-up and engagement alongside an existing AMS.',
    fit: 'Independent agencies adding shared CRM workflows and checking the details of their AMS connection.',
    limits: 'Supported records and write-back vary by AMS. Read the HawkSoft pairing below before assuming every field syncs both ways.',
    priceSummary: 'Not verified', priceContext: 'No verified amount in this pilot.', prices: [],
    priceLimits: 'Subscription, setup, user and connector charges were not established. An integration description alone does not establish its price.',
    official: 'https://www.insuredmine.com/', sources: [source('InsuredMine platform', 'https://www.insuredmine.com/'), source('InsuredMine terms', 'https://www.insuredmine.com/terms/')],
  },
  {
    id: 'ATI-002', slug: 'outmarket', name: 'Outmarket', parent: 'Outmarket brand', aliases: ['Outmarket AI'],
    category: 'AI insurance document workflows', need: 'documents', insurance: true,
    summary: 'Insurance document tools for comparisons, proposals and policy review.',
    use: 'Review uploaded insurance documents and prepare comparison or proposal outputs.',
    fit: 'Agencies evaluating a defined document workflow; Lite is limited to one to four seats.',
    limits: 'Lite has no AMS integrations. Enterprise requires at least five seats and a negotiated price.',
    priceSummary: '$1,000 / seat / year', priceContext: 'Lite, billed annually. Monthly option available.',
    prices: [
      { plan: 'Lite annual', amount: 1000, unit: 'seat / year', basis: 'Billed annually', note: 'Use the billed total, not $83 × 12.', source: out },
      { plan: 'Lite monthly', amount: 125, unit: 'seat / month', basis: 'Billed monthly', source: out },
      { plan: 'Lite quarterly', amount: 300, unit: 'seat / quarter', basis: 'Calculated installment', note: 'Public selector shows $1,200/year billed quarterly; divided by four.', calculated: true, source: out },
    ],
    priceLimits: 'Base prices exclude tax. Recurring quotas, overages and Enterprise-specific charges remain unresolved. The seven-day Lite guarantee needs reconciliation with the general MSA refund terms.',
    official: 'https://outmarket.ai/', sources: [out, source('Outmarket master services agreement', 'https://outmarket.ai/docs/terms')],
  },
  {
    id: 'ATI-158', slug: 'zapier', name: 'Zapier', parent: 'Zapier, Inc.', aliases: ['Zaps'],
    category: 'Workflow automation', need: 'automation', insurance: false,
    summary: 'Middleware that connects documented triggers and actions across applications.',
    use: 'Move data or start work in another app when a supported event occurs.',
    fit: 'Agencies with a specific repeatable workflow and compatible application access.',
    limits: 'An app listing does not prove a complete workflow. Field mappings, plan access, task volume and failure handling matter.',
    priceSummary: 'Not verified', priceContext: 'Scenario-specific plan and task cost not established.', prices: [],
    priceLimits: 'The pilot did not price a task-volume scenario. The cost of both connected products and Zapier must be included.',
    official: 'https://zapier.com/', sources: [source('Zapier platform', 'https://zapier.com/'), source('Zapier plans', 'https://zapier.com/pricing'), source('Zapier terms', 'https://zapier.com/legal/terms-of-service')],
  },
];

export const products: Product[] = [...originalProducts, ...expandedProducts]
  .sort((a, b) => a.name.localeCompare(b.name, 'en-US'));

export type Integration = { id: string; productIds: string[]; name: string; mechanism: string; supported: string; unresolved: string; sources: Source[] };
export const integrations: Integration[] = [
  {
    id: 'INT-001', productIds: ['ATI-003', 'ATI-066'], name: 'HawkSoft with InsuredMine',
    mechanism: 'API relationship with file-assisted intake and policy import.',
    supported: 'An InsuredMine form can generate a CMSMTF file for manual import into HawkSoft to create a contact. A separate HawkSoft-to-InsuredMine field list includes producer and CSR. Policy write-back uses a documented importer process.',
    unresolved: 'The reverse field list does not prove that an incoming form sets the correct HawkSoft owner. Identity mapping, current sync timing, connector cost and successful execution require account-level verification.',
    sources: [source('HawkSoft partners', 'https://www.hawksoft.com/about/partners/'), source('InsuredMine form mapping to HawkSoft', 'https://www.insuredmine.com/knowledge-base/create-contact-through-form-mapping-to-hawksoft/'), source('HawkSoft-to-InsuredMine data flow', 'https://www.insuredmine.com/knowledge-base/hawksoft-integration/'), source('Policy import process', 'https://www.insuredmine.com/knowledge-base/policy-sync-from-im-to-hs-cmsmtf-process/')],
  },
  {
    id: 'INT-002', productIds: ['ATI-001'], name: 'SALT to EZLynx Rater',
    mechanism: 'Documented direct rater connection.',
    supported: 'SALT sends applicant data under the assigned user’s approved EZLynx username. Home and auto support optional automatic sending; renters require a manual send. Rater sends do not consume SALT Data Credits.',
    unresolved: 'This establishes documented rater routing, not a separate AMS lead-owner field. Approved usernames, field omissions, actual behavior and subscription charges need checking. Only one SALT rater can be active.',
    sources: [source('EZLynx SALT partnership', 'https://www.ezlynx.com/news/press-releases/2021/salt-integration/'), source('SALT EZLynx integration guide', 'https://support.saltinsure.com/knowledge-base/ezlynx-guide')],
  },
  {
    id: 'INT-003', productIds: ['ATI-118', 'ATI-158'], name: 'AgencyZoom through Zapier',
    mechanism: 'Middleware connector with inbound actions and outbound events.',
    supported: 'Public documentation lists lead creation actions and lead-change events. AgencyZoom lists Zapier in Independent Essential, Growth and Pro. Native web-lead routing and CSV owner assignment are documented separately.',
    unresolved: 'The direct Zapier lead-owner field is not established by the public action summary. Full connector fields require login. A task assignee or native web-lead rule is not proof of lead ownership through this action. Actual cost and runtime behavior remain untested.',
    sources: [source('AgencyZoom Zapier actions', 'https://zapier.com/apps/agencyzoom-ca67272/integrations'), source('AgencyZoom tiers', 'https://support.agencyzoom.com/en/articles/16131002-overview-of-plan-types-in-agencyzoom'), source('Native web-lead assignment, a separate route', 'https://support.agencyzoom.com/en/articles/16774047-how-to-change-the-producer-or-csr-assignment-for-a-web-lead-vendor')],
  },
];

export function filterProducts(query = '', need = '', scope = '') {
  const q = query.trim().toLocaleLowerCase('en-US').replace(/\s+/g, ' ');
  return products.filter(p => (!q || [p.name, p.parent, ...p.aliases, p.summary, p.use, p.category].join(' ').toLocaleLowerCase('en-US').includes(q))
    && (!need || p.need === need)
    && (!scope || (scope === 'insurance' ? p.insurance : !p.insurance)));
}
export function productPath(product: Product) { return `${DIRECTORY_PATH}/${product.slug}`; }
export function relatedIntegrations(product: Product) { return integrations.filter(i => i.productIds.includes(product.id)); }
export function directoryIsPublic() {
  return process.env.VERCEL_ENV === 'production';
}
export function directoryEnabled() {
  return directoryIsPublic() || process.env.VERCEL_ENV === 'preview' || process.env.ATI_DIRECTORY_PREVIEW === '1';
}
