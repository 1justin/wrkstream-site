// Browser side of the instant alerts (see app/api/notify/route.ts).
// Sends each event at most once per visit, with no figures or personal data.

type NotifyEvent = 'roi-used' | 'roi-sent-wrkstream' | 'roi-sent-share' | 'roi-link-opened';

const SOURCE_KEY = 'wrk-source';

/** Remembers the campaign source (utm_source) the visitor arrived with. */
export function rememberSource() {
  try {
    const src = new URLSearchParams(window.location.search).get('utm_source');
    if (src) sessionStorage.setItem(SOURCE_KEY, src);
  } catch { /* storage blocked: alerts just show "direct / unknown" */ }
}

export function notify(event: NotifyEvent, extra: { pkg?: string } = {}) {
  let source: string | null = null;
  try {
    const key = `wrk-notified-${event}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
    source = sessionStorage.getItem(SOURCE_KEY);
  } catch { /* storage blocked: still send, may repeat */ }

  const body = JSON.stringify({ event, page: window.location.pathname, source, ...extra });
  // sendBeacon survives the page handing off to an email app (mailto clicks).
  const queued = typeof navigator.sendBeacon === 'function' && navigator.sendBeacon('/api/notify', body);
  if (!queued) fetch('/api/notify', { method: 'POST', body, keepalive: true }).catch(() => {});
}
