// Project inquiries from /solutions/digital-experiences. Forwards a
// structured summary to email (Resend) and/or Slack, using the same
// environment variables as the instant alerts in ../notify/route.ts:
//   NOTIFY_RESEND_API_KEY, NOTIFY_EMAIL_TO, NOTIFY_EMAIL_FROM
//   NOTIFY_SLACK_WEBHOOK_URL
// If nothing is configured, or every delivery fails, it answers 503 and the
// browser keeps a copyable request summary and offers a booking fallback.
//
// Privacy: stores nothing. Only what the visitor typed is forwarded, plus the
// page and campaign source. No IP address or device data.

const TYPES: Record<string, string> = {
  project: 'Project inquiry',
  assessment: 'Digital opportunity assessment',
  partnership: 'Agency partnership',
  plan: 'Ongoing support',
};
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const PAGE = /^\/[a-z0-9\-/]{0,80}$/i;
const SOURCE = /^[a-z0-9_-]{1,40}$/i;

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 12;
let windowStart = 0;
let sent = 0;

function sameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  if (origin) {
    try { return new URL(origin).host === new URL(req.url).host; } catch { return false; }
  }
  return req.headers.get('sec-fetch-site') === 'same-origin';
}

/** Trim, collapse control characters and cap length. */
function clean(v: unknown, max: number): string {
  if (typeof v !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max);
}
function list(v: unknown, maxItems = 10, max = 80): string[] {
  return Array.isArray(v) ? v.slice(0, maxItems).map((x) => clean(x, max)).filter(Boolean) : [];
}
/** Slack treats <...> and & as markup (links, @channel). Neutralize them. */
const slackSafe = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function POST(req: Request) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });
  const text = await req.text();
  if (text.length > 8000) return new Response(null, { status: 413 });

  let data: Record<string, unknown>;
  try { data = JSON.parse(text); } catch { return new Response(null, { status: 400 }); }

  // Honeypot filled in: pretend success, send nothing.
  if (clean(data.company_url, 200)) return new Response(null, { status: 204 });

  const type = typeof data.type === 'string' && TYPES[data.type] ? data.type : null;
  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  if (!type || !name || !EMAIL.test(email)) return new Response(null, { status: 400 });

  const agencyReview = type === 'assessment' && data.assessmentFor === 'insurance-agency';
  if (agencyReview) {
    try {
      const website = new URL(clean(data.website, 300));
      if (!['https:', 'http:'].includes(website.protocol) || !website.hostname.includes('.') || website.username || website.password) {
        return new Response(null, { status: 400 });
      }
    } catch { return new Response(null, { status: 400 }); }
  }

  const now = Date.now();
  if (now - windowStart > WINDOW_MS) { windowStart = now; sent = 0; }
  if (++sent > MAX_PER_WINDOW) return new Response(null, { status: 429 });

  const page = typeof data.page === 'string' && PAGE.test(data.page) ? data.page : '';
  const source = typeof data.source === 'string' && SOURCE.test(data.source) ? data.source : 'direct / unknown';
  const business = clean(data.business, 160);

  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Business', business],
    ['Website', clean(data.website, 300)],
    ['Phone', clean(data.phone, 40)],
    ['Offering', clean(data.offering, 60)],
    ['Business moment', clean(data.moment, 40)],
    ['Plan', clean(data.plan, 60)],
    ['Objectives', list(data.objectives).join('; ')],
    ['Existing assets', list(data.assets).join('; ')],
    ['Integrations', list(data.integrations).join('; ')],
    ['Timing', clean(data.timing, 60)],
    ['Preferred customers', clean(data.preferredCustomers, 500)],
    ['Current lead sources', list(data.leadSources).join('; ')],
    ['Active channels', list(data.channels).join('; ')],
    ['Channel links / other sources', clean(data.channelUrls, 1000)],
    ['Source', source],
    ['Page', page ? `wrkstream.com${page}` : ''],
  ];
  const filled = rows.filter(([, v]) => v);
  const context = clean(data.context, 2000);
  const title = agencyReview ? 'agency digital opportunity review' : TYPES[type].toLowerCase();
  const subject = `New ${title}${business ? `: ${business}` : ` from ${name}`}`;
  const plain = `${filled.map(([k, v]) => `${k}: ${v}`).join('\n')}${context ? `\n\n${context}` : ''}`;

  const env = process.env;
  const deliveries: Promise<Response>[] = [];
  if (env.NOTIFY_RESEND_API_KEY && env.NOTIFY_EMAIL_TO && env.NOTIFY_EMAIL_FROM) {
    deliveries.push(fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${env.NOTIFY_RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from: env.NOTIFY_EMAIL_FROM, to: env.NOTIFY_EMAIL_TO, reply_to: email, subject, text: plain }),
    }));
  }
  if (env.NOTIFY_SLACK_WEBHOOK_URL) {
    deliveries.push(fetch(env.NOTIFY_SLACK_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: `📝 ${slackSafe(subject)}\n${slackSafe(plain)}` }),
    }));
  }
  if (!deliveries.length) {
    console.warn('[inquiry] no delivery configured; browser will retain a copyable request summary');
    return new Response(null, { status: 503 });
  }

  const results = await Promise.allSettled(deliveries);
  const delivered = results.some((r) => r.status === 'fulfilled' && r.value.ok);
  for (const r of results) {
    if (r.status === 'rejected') console.error('[inquiry] delivery failed:', r.reason);
    else if (!r.value.ok) console.error('[inquiry] delivery failed:', r.value.status);
  }
  return new Response(null, { status: delivered ? 204 : 502 });
}
