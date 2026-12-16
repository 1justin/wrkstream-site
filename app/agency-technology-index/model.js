// Shared browser/server interpretation. Self-reported evidence, no peer or savings claims.
export const blank = () => ({
  agency: '',
  website: '',
  noWebsite: false,
  audience: '',
  target: '',
  audienceWhy: '',
  vision: '',
  visionTiming: '',
  visionNote: '',
  size: '',
  goal: '',
  system: '',
  recordFunctions: [],
  salesHome: '',
  crm: '',
  techSpendBasis: '',
  techSpend: '',
  carrierNews: [],
  newsSharing: '',
  websiteIntent: [],
  action: '',
  handoff: '',
  followup: '',
  measurement: '',
  growthCaps: [],
  opsProcess: '',
  opsCaps: [],
  carrierCount: '',
  wholesale: '',
  carrierProcess: '',
  carrierCaps: [],
  tools: {},
  aiState: '',
  aiTasks: [],
  aiTools: '',
  priorities: [],
  example: '',
  tried: '',
  timing: '',
  authority: '',
  support: '',
  demo: '',
});

export const catalog = {
  prospecting: [
    'Find new prospects',
    'Build lists of people or businesses that fit the clients you want.',
  ],
  enrichment: [
    'Fill in missing contact details',
    'Find work emails, phone numbers or company information.',
  ],
  news: [
    'Share carrier news and updates',
    'Make product changes and important news visible to the team.',
  ],
  content: [
    'Create marketing content',
    'Articles, emails, graphics and campaign material.',
  ],
  video: [
    'Create video or audio',
    'Proposals, explainers, social clips or other useful media.',
  ],
  social: [
    'Publish social content',
    'Schedule posts and manage the channels you actually use.',
  ],
  email: [
    'Run email campaigns',
    'Relevant marketing, nurture or existing-client outreach.',
  ],
  reviews: [
    'Collect client feedback',
    'Request reviews, testimonials or satisfaction feedback.',
  ],
  intake: [
    'Collect customer details',
    'Forms, document collection and digital intake.',
  ],
  tasks: [
    'Coordinate daily work',
    'Shared tasks, owners and unfinished requests.',
  ],
  ce: [
    'Track licenses and continuing education',
    'CE requirements, due dates and staff credentials.',
  ],
  knowledge: [
    'Find internal answers',
    'Procedures, onboarding and shared agency knowledge.',
  ],
  meetings: [
    'Meet online',
    'Virtual meetings using Zoom, Google Meet, Teams or another platform.',
  ],
  transcripts: [
    'Record or summarize meetings',
    'Recordings, transcripts, notes and follow-up actions.',
  ],
  certificates: [
    'Issue and track certificates',
    'Certificates of insurance and related requests.',
  ],
  accounting: [
    'Manage agency finances',
    'Accounting, reconciliation and financial visibility.',
  ],
  automation: [
    'Connect systems and automate work',
    'Move information or trigger tasks between systems.',
  ],
  appetite: [
    'Find carrier appetite and product guidance',
    'Current market fit, underwriting appetite and product information.',
  ],
  portals: [
    'Manage carrier portal access',
    'Staff access, permissions and shared access guidance.',
  ],
  campaigns: [
    'Use carrier campaigns and support',
    'Relevant products, approved material and joint marketing.',
  ],
  production: [
    'Review carrier production',
    'Track results, commitments and relationship performance.',
  ],
  downloads: [
    'Process carrier downloads',
    'Bring policy documents or updates into agency systems.',
  ],
  commissions: [
    'Track commissions and reconciliation',
    'Understand and reconcile carrier compensation.',
  ],
};

export const profiles = [
  {
    match: /\b(applied\s*)?epic\b/i,
    name: 'Applied Epic',
    role: 'Agency management platform',
    policy: true,
    source:
      'https://www1.appliedsystems.com/globalassets/all-documents/Resources/Brochures-Data-Sheets/applied-epic_en-us.pdf',
    note: 'Published documentation describes policy administration, prospecting/CRM, quoting and reporting. Enabled modules and actual use still need confirmation.',
  },
  {
    match: /hawk\s*soft/i,
    name: 'HawkSoft',
    role: 'Agency management platform',
    policy: true,
    source: 'https://www.hawksoft.com/agency-management-system/',
    note: 'Published documentation describes client/policy records, carrier downloads, documents and agency workflows. Configuration and access still need confirmation.',
  },
  {
    match: /ez\s*lynx/i,
    name: 'EZLynx',
    role: 'Agency management platform',
    policy: true,
    source: 'https://www.ezlynx.com/products/management-system',
    note: 'Published documentation describes management, quoting and CRM/marketing capabilities. Subscription and actual feature use still need confirmation.',
  },
  {
    match: /hub\s*spot/i,
    name: 'HubSpot',
    role: 'CRM and customer platform',
    policy: false,
    source: 'https://www.hubspot.com/products',
    note: 'Published information establishes contact, deal and customer workflows. Native insurance policy administration is not established by this starter profile; custom setups need review.',
  },
];

export function profileFor(name) {
  return profiles.find((x) => x.match.test(name || '')) || null;
}

export function normalizedWebsite(value) {
  if (!value?.trim()) return null;
  try {
    const u = new URL(
      /^https?:\/\//i.test(value.trim())
        ? value.trim()
        : 'https://' + value.trim(),
    );
    if (
      !['https:', 'http:'].includes(u.protocol) ||
      !u.hostname.includes('.') ||
      /\s/.test(value) ||
      u.username ||
      u.password
    )
      return null;
    return u.href;
  } catch {
    return null;
  }
}

export function systemFit(a) {
  const profile = profileFor(a.system),
    f = a.recordFunctions || [];
  let level = null,
    title = 'Fit needs verification',
    note = 'The product and actual workflow need review before assigning fit.';
  if (
    f.includes('policies') &&
    f.includes('documents') &&
    f.includes('renewals')
  ) {
    level = profile?.policy ? 3 : null;
    title = profile?.policy
      ? 'Policy workflow supported'
      : 'Reported policy workflow; verify setup';
    note = profile?.policy
      ? 'The documented product role aligns with your reported policy, document and renewal use. This supports fit, but does not verify configuration or quality.'
      : 'You reported policy, document and renewal use. The starter catalog does not establish this product’s policy-management support; verify the setup before concluding fit.';
  } else if (f.includes('policies') || f.includes('renewals')) {
    level = 2;
    title = 'Partial policy workflow established';
    note =
      'Some policy or renewal support is established by your answers. Verify where the other essential records and tasks live.';
  } else if (f.includes('clients') && !f.includes('unknown')) {
    level = 1;
    title = 'Contact tracking established';
    note =
      'Contact records alone do not establish policy administration. Clarify where policy documents, renewal dates and coverage records live.';
  }
  return { profile, level, title, note };
}

export function evaluate(a) {
  const p = a.priorities || [],
    findings = [],
    allKeys = [...a.growthCaps, ...a.opsCaps, ...a.carrierCaps];
  const friction = Object.entries(a.tools || {}).filter(
      ([k, v]) =>
        catalog[k] &&
        allKeys.includes(k) &&
        ['friction', 'unused'].includes(v.status),
    ),
    fit = systemFit(a);
  const add = (id, lens, title, basis, implication, check) => {
    if (!findings.some((x) => x.id === id))
      findings.push({ id, lens, title, basis, implication, check });
  };
  if (
    ['personal', 'inconsistent'].includes(a.followup) ||
    a.handoff === 'variable' ||
    p.includes('followup')
  )
    add(
      'G-FOLLOWUP',
      'growth',
      'Make it clear who follows up next.',
      'You reported individual or inconsistent follow-through, or selected it as a priority.',
      'Suitable inquiries may be left waiting or depend on individual habits. Actual lost business has not been measured.',
      'Trace recent inquiries from entry to owner to next action. Test a shared process before increasing demand.',
    );
  if (p.includes('message') || p.includes('visibility') || a.noWebsite)
    add(
      'G-WEBSITE',
      'growth',
      a.noWebsite
        ? 'Establish the right public-facing path.'
        : 'Check whether your website matches your goals.',
      a.noWebsite
        ? 'You confirmed that the agency has no website.'
        : 'You selected website relevance or discoverability as a priority; your desired impression and action are recorded.',
      'Help the right people recognize your fit and reach a useful next step. Current website performance has not been inspected.',
      'Check what your target clients see on the site, how they can find it in search or AI tools, and how they can contact you. Use that evidence to choose the changes.',
    );
  if (
    ['activity', 'none', 'retrievable'].includes(a.measurement) ||
    p.includes('measurement')
  )
    add(
      'G-MEASURE',
      'growth',
      'Find out which efforts bring in the right clients.',
      'Reporting is activity-focused, untracked or manually assembled, or you selected measurement as a priority.',
      'Investment decisions may rely on traffic or impressions instead of the clients, quotes and bound business that matter.',
      'Define a practical source-to-outcome view using existing records and tools. Establish the baseline before claiming improvement.',
    );
  if (
    ['person', 'reactive'].includes(a.opsProcess) ||
    p.includes('rework') ||
    p.includes('knowledge')
  )
    add(
      'O-WORKFLOW',
      'operations',
      'Make one important workflow less dependent on individuals.',
      'You described person-dependent or reactive work, or selected re-entry / knowledge access as a priority.',
      'Absence, interruptions or repeated entry can slow service and make staff capacity harder to use. Confirm the frequency and consequence.',
      'Map one recurring workflow, its owner and information source. Check configuration and shared practice before adding technology.',
    );
  if (fit.level === 1)
    add(
      'S-FIT',
      'operations',
      'Verify where insurance policy administration happens.',
      'The system and selected functions establish contact tracking, but not a full policy/document/renewal workflow.',
      'A CRM can support sales while another system handles policies. Until that division is clear, integration or replacement advice is premature.',
      'Locate the actual policy, document and renewal sources. Verify the product, modules and customizations with the agency.',
    );
  if (friction.length || p.includes('adoption'))
    add(
      'O-ADOPTION',
      'operations',
      'Get more value from the tools already in place.',
      friction.length
        ? 'You flagged friction or unused functionality in ' +
            friction.map(([k]) => catalog[k][0].toLowerCase()).join(', ') +
            '.'
        : 'You selected staff adoption as a priority.',
      'The constraint may be setup, access, training, ownership or product fit. A premature replacement could add cost and disruption.',
      'Verify the named tools, features and a real staff workflow. Compare configuration, training, consolidation and replacement.',
    );
  if (p.includes('ce'))
    add(
      'O-CE',
      'operations',
      'Make staff requirements and due dates visible.',
      'You selected licensing and continuing education as a priority.',
      'Unclear ownership can create last-minute work or overlooked requirements. This assessment does not establish a compliance failure.',
      'Review the current tracker, owner, reminder process and relevant requirements with the appropriate staff member.',
    );
  if (
    ['person', 'scattered'].includes(a.carrierProcess) ||
    p.includes('appetite')
  )
    add(
      'C-KNOWLEDGE',
      'carriers',
      'Make current carrier guidance easier to use.',
      'You described person-dependent or scattered carrier information, or prioritized appetite guidance.',
      'Producers may spend time searching or interrupting colleagues when choosing suitable markets. Carrier count alone does not establish the impact.',
      'Choose one recurring information need. Verify its authoritative source, owner, update process and access path.',
    );
  if (p.includes('campaigns'))
    add(
      'C-CAMPAIGN',
      'carriers',
      'Validate a focused carrier-supported growth opportunity.',
      'You selected using relevant carrier opportunities as a priority.',
      'A suitable product or campaign could support your target-client strategy if it is relevant and available.',
      'Identify the actual opportunity; check audience fit, eligibility, approvals, delivery capacity and measurement before building.',
    );
  if (p.includes('carrierResults'))
    add(
      'C-RESULTS',
      'carriers',
      'Clarify which carrier results should guide decisions.',
      'You selected carrier results and commitments as a priority.',
      'Useful information should change a relationship or placement decision. More dashboards do not necessarily help.',
      'Define one decision and its necessary data. Check its source, owner and maintenance effort.',
    );
  if (a.newsSharing === 'missed')
    add(
      'C-NEWS',
      'carriers',
      'Make important carrier updates reach the right staff.',
      'You said important carrier updates sometimes fail to reach the people who need them.',
      'Product changes and news may stay in separate inboxes, leaving staff to work with different information.',
      'Choose one source, a person responsible and a simple place to share important changes. Check that the right staff can find them.',
    );
  if (a.techSpendBasis === 'unknown' && a.goal === 'tools')
    add(
      'O-SPEND',
      'operations',
      'Map software costs before making a buying decision.',
      'You do not currently know the monthly software spend and want to make a technology decision.',
      'A simple inventory can help you compare total cost, overlap and what the agency actually uses. Unknown spend alone does not prove waste.',
      'List subscriptions, owners and renewal dates. Separate essential spend from unused or overlapping capabilities before estimating savings.',
    );
  if (p.includes('retention'))
    add(
      'G-RETENTION',
      'growth',
      'Define one useful existing-client growth workflow.',
      'You selected renewals and client growth as a priority.',
      'Relevant reviews and timely outreach may be more useful than a broad campaign. Segment fit and capacity remain unverified.',
      'Choose a suitable client segment and review trigger. Confirm permissions, ownership and follow-through before automating.',
    );
  if (a.aiState === 'informal' && p.includes('adoption'))
    add(
      'AI-WORKFLOW',
      'operations',
      'Turn a useful AI use into a repeatable practice.',
      'AI is used individually, and staff adoption is a stated priority.',
      'Shared purpose, review and ownership can help the team judge quality and avoid duplicate effort. AI adoption alone is not a maturity score.',
      'Choose one real use case. Define appropriate inputs, human review, ownership and a useful outcome measure.',
    );
  const maturity = {
    growth: null,
    operations:
      { measured: 4, repeatable: 3, person: 1, reactive: 0 }[a.opsProcess] ??
      null,
    carriers:
      { reviewed: 4, shared: 2, person: 1, scattered: 0 }[a.carrierProcess] ??
      null,
  };
  const g = [];
  if (a.handoff && a.handoff !== 'unknown')
    g.push({ assigned: 3, shared: 3, manual: 2, variable: 0 }[a.handoff]);
  if (a.followup && a.followup !== 'unknown')
    g.push(
      { tracked: 3, automated: 3, personal: 1, inconsistent: 0 }[a.followup],
    );
  if (a.measurement && a.measurement !== 'unknown')
    g.push(
      { measured: 4, retrievable: 2, activity: 1, none: 0 }[a.measurement],
    );
  if (g.length >= 2)
    maturity.growth = Math.round(g.reduce((x, y) => x + y, 0) / g.length);
  if (
    ['assigned', 'shared'].includes(a.handoff) &&
    ['tracked', 'automated'].includes(a.followup) &&
    a.measurement === 'measured'
  )
    maturity.growth = 4;
  if (maturity.operations !== null && fit.level === 1)
    maturity.operations = Math.min(maturity.operations, 2);
  const priorityRules = {
    visibility: 'G-WEBSITE',
    message: 'G-WEBSITE',
    followup: 'G-FOLLOWUP',
    measurement: 'G-MEASURE',
    retention: 'G-RETENTION',
    rework: 'O-WORKFLOW',
    adoption: 'O-ADOPTION',
    knowledge: 'O-WORKFLOW',
    ce: 'O-CE',
    appetite: 'C-KNOWLEDGE',
    campaigns: 'C-CAMPAIGN',
    carrierResults: 'C-RESULTS',
  };
  const preferred = p.map((k) => priorityRules[k]).filter(Boolean);
  findings.sort((x, y) => {
    const rank = (f) =>
      preferred.includes(f.id)
        ? preferred.indexOf(f.id)
        : 10 +
          (f.lens ===
          {
            attract: 'growth',
            convert: 'growth',
            retain: 'growth',
            operations: 'operations',
            carriers: 'carriers',
          }[a.goal]
            ? 0
            : 1);
    return rank(x) - rank(y);
  });
  if (
    a.followup === 'inconsistent' &&
    ['attract', 'convert'].includes(a.goal)
  ) {
    const i = findings.findIndex((f) => f.id === 'G-FOLLOWUP');
    if (i > 0) findings.unshift(...findings.splice(i, 1));
  }
  const selected = p.filter((x) => !['none', 'unknown'].includes(x)),
    ready =
      ['month', 'quarter'].includes(a.timing) &&
      ['me', 'joint', 'recommend'].includes(a.authority);
  let route = 'verify',
    routeTitle = 'Clarify the opportunity first',
    routeText =
      'The answers do not yet establish a specific, worthwhile engagement. Verify a real example before committing to work.';
  if (!findings.length && !selected.length) {
    route = 'maintain';
    routeTitle = 'Keep what works. Review selectively.';
    routeText =
      'No material bottleneck was established by these answers. An outside review may help, but a paid project has not been justified.';
  } else if (!ready || a.support === 'findings') {
    route = 'findings';
    routeTitle = 'Use the findings at your own pace';
    routeText =
      'The findings identify what to verify. Your timing or preference does not call for active implementation yet.';
  } else if (findings.length && a.support === 'implementation') {
    route = 'implementation';
    routeTitle = 'Scoped implementation review';
    routeText =
      'You want outside execution. Validate one bounded improvement, access requirements and an outcome measure before agreeing scope.';
  } else if (
    findings.length &&
    ['advisory', 'mix', 'decide'].includes(a.support)
  ) {
    route = 'advisory';
    routeTitle = 'Focused advisory sprint';
    routeText =
      a.support === 'advisory'
        ? 'Your team can execute. Verify the opportunity, choose the changes and give your team a practical plan.'
        : 'Resolve the consequential decisions and establish a bounded plan. Implementation remains a separate, optional decision.';
  }
  return {
    fit,
    findings,
    maturity,
    scoreLabels: [
      'Needs structure',
      'Person-dependent',
      'Taking shape',
      'Repeatable',
      'Measured & maintained',
    ],
    route,
    routeTitle,
    routeText,
    summary:
      findings[0]?.title || 'Your reported workflows have a dependable base.',
    evidenceCount: [
      'handoff',
      'followup',
      'measurement',
      'opsProcess',
      'carrierProcess',
    ].filter((k) => a[k] && !['unknown', 'na'].includes(a[k])).length,
    rules: findings.map((x) => x.id).concat('ROUTE-' + route.toUpperCase()),
    method:
      'Provisional, behavior-anchored capability scales from your answers. Product-role evidence informs system fit. Unknowns are unscored. No peer percentiles, vendor-quality rankings, website grades or financial forecasts are inferred.',
  };
}
