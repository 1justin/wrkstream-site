// Instant alerts for high-intent moments on the Solutions pages, e.g.
// "someone just ran the agency calculator". The browser sends a tiny ping;
// this forwards it to Slack and/or email, whichever is configured.
//
// Configure with environment variables (never commit them):
//   NOTIFY_SLACK_WEBHOOK_URL  Slack "Incoming Webhook" URL
//   NOTIFY_RESEND_API_KEY     Resend API key (sending domain must be verified)
//   NOTIFY_EMAIL_TO           where alert emails go
//   NOTIFY_EMAIL_FROM         e.g. "WRKSTREAM Alerts <alerts@wrkstream.com>"
// With none set, pings are accepted and quietly dropped.
//
// Privacy: pings carry no figures, names, emails or IP addresses. Only the
// event, the page, the selected package and the campaign source (utm_source).

const EVENTS: Record<string, string> = {
  'roi-used': 'is running the numbers on the agency growth calculator',
  'roi-sent-wrkstream': 'clicked “Send these to WRKSTREAM” (watch your inbox)',
  'roi-sent-share': 'is emailing their calculator results to themselves or a partner',
  'roi-link-opened': 'opened a shared calculator link (someone passed it along)',
};
const PACKAGES = new Set(['blueprint', 'accelerator', 'system']);
const PAGES = /^\/solutions(\/[a-z-]+){0,2}$/;
const SOURCE = /^[a-z0-9_-]{1,40}$/i;

// Crude flood guard per server instance: a public endpoint must not be able
// to spam your phone. Real visitors send at most a few pings per visit.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 20;
let windowStart = 0;
let sent = 0;

function sameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  if (origin) {
    try { return new URL(origin).host === new URL(req.url).host; } catch { return false; }
  }
  return req.headers.get('sec-fetch-site') === 'same-origin';
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });

  const text = await req.text();
  if (text.length > 1000) return new Response(null, { status: 413 });

  let data: { event?: unknown; page?: unknown; pkg?: unknown; source?: unknown };
  try { data = JSON.parse(text); } catch { return new Response(null, { status: 400 }); }

  const event = typeof data.event === 'string' && EVENTS[data.event] ? data.event : null;
  const page = typeof data.page === 'string' && PAGES.test(data.page) ? data.page : null;
  if (!event || !page) return new Response(null, { status: 400 });
  const pkg = typeof data.pkg === 'string' && PACKAGES.has(data.pkg) ? data.pkg : null;
  const source = typeof data.source === 'string' && SOURCE.test(data.source) ? data.source : null;

  const now = Date.now();
  if (now - windowStart > WINDOW_MS) { windowStart = now; sent = 0; }
  if (++sent > MAX_PER_WINDOW) return new Response(null, { status: 429 });

  const details = [
    pkg && `Package: ${pkg[0].toUpperCase()}${pkg.slice(1)}`,
    `Source: ${source ?? 'direct / unknown'}`,
    `Page: wrkstream.com${page}`,
  ].filter(Boolean) as string[];
  const headline = `Someone ${EVENTS[event]}.`;

  const env = process.env;
  const deliveries: Promise<unknown>[] = [];
  if (env.NOTIFY_SLACK_WEBHOOK_URL) {
    deliveries.push(fetch(env.NOTIFY_SLACK_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: `📈 ${headline}\n${details.join(' · ')}` }),
    }));
  }
  if (env.NOTIFY_RESEND_API_KEY && env.NOTIFY_EMAIL_TO && env.NOTIFY_EMAIL_FROM) {
    deliveries.push(fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${env.NOTIFY_RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: env.NOTIFY_EMAIL_FROM,
        to: env.NOTIFY_EMAIL_TO,
        subject: `📈 ${headline}`,
        text: `${headline}\n\n${details.join('\n')}\n\nNo personal details are collected; this is an anonymous activity alert.`,
      }),
    }));
  }

  const results = await Promise.allSettled(deliveries);
  for (const r of results) {
    if (r.status === 'rejected') console.error('[notify] delivery failed:', r.reason);
    else if (r.value instanceof Response && !r.value.ok) console.error('[notify] delivery failed:', r.value.status);
  }
  return new Response(null, { status: 204 });
}
