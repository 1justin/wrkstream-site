# Agency Technology Index preview

Branch: `codex/agency-technology-index-preview`. Route: `/agency-technology-index`.
This is a review release. Do not merge or promote to production until Justin reviews it.

## Decisions and scope

- Preserve the approved single-question experience, blue/black styling, video placeholder,
  searchable policy-system and CRM pickers, whole-dollar spend and interactive findings.
- Native Next page with server-rendered welcome content, dedicated metadata and a sitemap
  entry. The insurance hero links to ATI; its existing public-presence review remains below.
- React owns one outer boundary; a scoped, abortable DOM engine owns its descendants.
  Trusted static shell markup is rendered on the server. Every answer inserted into HTML
  is escaped. There is no iframe, eval, raw script injection or new UI dependency.
- `model.js` is shared by the browser and inquiry handler. Product-role evidence and
  self-reported behavior inform findings. No peer comparison, website audit, fabricated
  benchmark, financial forecast or tool-count score is implied.
- Versioned browser storage is independent from the earlier local prototypes. Start over
  clears the current answers. No account or database is introduced. Storage can be blocked
  by browser settings; the assessment still works in memory.
- ATI-specific analytics track start, completed section, findings viewed, download, share
  opened, consultation opened/requested and fallback. Only fixed event names and section
  identifiers enter analytics, never agency names, email, spend or answer text. Custom
  ATI events are suppressed for previews and fictional examples.
- Inquiry submission requires a contact name, work email and explicit consent to share
  the answer record, including spend and transition plans. No background lead submission.
- `/api/ati/inquiry` validates and bounds the payload, verifies the request origin, rejects
  fictional production inquiries, filters unknown fields and computes findings server-side.
  It forwards plain text to `justin@wrkstream.com` using the existing Resend configuration
  (`NOTIFY_RESEND_API_KEY`, `NOTIFY_EMAIL_FROM`). It does not email an arbitrary recipient
  supplied by a visitor, add a marketing subscription, store a database record or send Slack.
- Every environment except `VERCEL_ENV=production` returns a simulated confirmation and
  cannot call the email provider. The page shows this clearly in preview. Production
  requires successful provider acceptance before showing success. Missing configuration
  and provider failures keep the owner’s saved answers and offer retry/email/download.
- Recipient sharing remains a visitor-controlled email draft. Full downloaded findings
  include the answer record; the default share summary excludes spend and transition notes.
- TidyCal is deliberately unconfigured. Inquiries do not claim to book a meeting.
- No live website scanner, AI API, client-record ingestion or recorded demo is added.

## Verification

- 81 assessment-model, branching and validation checks; 20 inquiry checks.
- Inquiry tests mock all delivery calls: origin, consent, required fields, unsafe URLs,
  header injection, oversized input, allowlisted forwarding, shared findings, preview
  isolation, honeypot, fictional-data rejection, absent config and provider failures.
- TypeScript, targeted ESLint and the Vercel-equivalent `next build` pass.
- Browser: complete 28-screen fictional flow, policy/CRM keyboard selection, mandatory
  agency/website/direction errors, whole-dollar spend, saved-state reload, visible report
  details, tab interaction and preview submission through the real local API.
- Desktop and phone layouts inspected. The phone check caught and corrected
  intrinsic-width overflow in the video section. Hosted recheck measured document width
  below viewport width (312px within 325px). The requested viewport override was 390px;
  the in-app browser reported a narrower effective viewport for that hosted check.
- Initial hosted preview loaded and completed a simulated inquiry through Vercel.
  A final site-entry check caught a React streamed-navigation reset of the DOM engine.
  Stable markup, memoization and layout-effect initialization fixed it. Repeated
  insurance-page entry, start and example actions pass in the final local Next build.
  The corrected hosted deployment is READY; its browser session requires Vercel login.
- Vercel preview protection remains enabled. Automatic review rejected a temporary
  share link for the corrected build; use the normal authenticated deployment URL.
- No email was sent, booking made, production setting changed or production deployment promoted.

## Known limits before launch

- Real inbox delivery and analytics ingestion have not been exercised. Verify separately
  with an explicitly authorized live request after review. No production secrets were read.
- The inquiry flood guard is per server instance, matching the existing site's pattern,
  not a distributed rate limit. Honeypot and bounded payloads are included. Revisit durable
  limits or a challenge if actual abuse appears.
- Email is the handoff record. Adding a CRM or persistent assessment database is separate work.
- Locked dependency installation reports existing audit findings (53 total). This patch
  changes no dependency versions. Build success is not dependency security clearance.
- The local Next build warns about a parent lockfile when inferring the workspace root.
  This is a checkout-location warning; the production build configuration is unchanged.

## Commands

```sh
npm ci
node tests/ati-model.cjs
node tests/ati-inquiry.cjs
npx tsc --noEmit
npx eslint app/agency-technology-index app/api/ati/inquiry/route.ts
npx next build
npx next start --port 4318 --hostname 127.0.0.1
```

The repository's default dev script uses Vinext; Vercel uses the `next build` override.
The production-build local preview matches that Vercel pipeline.
