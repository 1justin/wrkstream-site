import { prepareAtiInquiry } from '../../../agency-technology-index/inquiry';

const MAX_BYTES = 48_000;
const WINDOW_MS = 60_000;
let windowStart = 0;
let attempts = 0;

async function readBody(req: Request): Promise<string | null> {
  if (Number(req.headers.get('content-length')) > MAX_BYTES) return null;
  const reader = req.body?.getReader();
  if (!reader) return '';
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

export async function POST(req: Request) {
  // The browser's explicit request is the only delivery trigger.
  const origin = req.headers.get('origin');
  try {
    if (!origin || new URL(origin).origin !== new URL(req.url).origin)
      return new Response(null, { status: 403 });
  } catch {
    return new Response(null, { status: 403 });
  }
  if (
    !req.headers
      .get('content-type')
      ?.toLowerCase()
      .startsWith('application/json')
  )
    return new Response(null, { status: 415 });
  const raw = await readBody(req);
  if (raw === null) return new Response(null, { status: 413 });
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  const prepared = prepareAtiInquiry(data);
  if (!prepared.ok)
    return Response.json({ error: prepared.error }, { status: 400 });
  // Preview deployments and local builds cannot send mail, even with credentials present.
  if (process.env.VERCEL_ENV !== 'production')
    return Response.json({ preview: true });
  if (prepared.honeypot) return Response.json({ preview: false });
  if (prepared.demo)
    return Response.json(
      { error: 'Start with your own agency to send a request.' },
      { status: 400 },
    );

  const now = Date.now();
  if (now - windowStart > WINDOW_MS) {
    windowStart = now;
    attempts = 0;
  }
  // A per-instance guard, not a durable distributed limit. Retain provider protections too.
  if (++attempts > 12)
    return new Response(null, {
      status: 429,
      headers: { 'retry-after': '60' },
    });
  const { NOTIFY_RESEND_API_KEY: key, NOTIFY_EMAIL_FROM: from } = process.env;
  if (!key || !from) return new Response(null, { status: 503 });
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(10_000),
      headers: {
        authorization: `Bearer ${key}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: 'justin@wrkstream.com',
        reply_to: prepared.email,
        subject: prepared.subject,
        text: prepared.text,
      }),
    });
    // Never return provider data or submitted answers in errors/logs.
    if (!response.ok) return new Response(null, { status: 502 });
    return Response.json({ preview: false });
  } catch {
    return new Response(null, { status: 502 });
  }
}
