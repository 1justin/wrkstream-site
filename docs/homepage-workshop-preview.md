# Homepage and workshop preview

Local branch: `codex/homepage-workshop-preview`, based on approved release
`7a9a74a3c508bc99e933623a2c949356441c9989`. Local review only. Justin's prior
approval covered insurance and Sertler, not this new work.

## Decisions

- Preserve the homepage visual identity and headline. Make the supporting copy
  specific to agency growth and leadership technology decisions.
- Put two buying paths before the broader studio capabilities and venture story.
  Move selected client/advisory work before the general services. Move HarborIQ's
  standalone venture showcase later. Keep its work card available earlier.
- Remove the large decorative lab from the hero, hide decorative service art,
  and reduce partner recruitment to a secondary text link.
- Present the supplied Honeywell, HP, Life Fitness, F45 and Oasis experience as
  typographic company names with explicit team-career context. These are not
  labeled as Workstream customers or corporate endorsements.
- On workshops, bring Clarke advisory context near the top, linking to the full
  existing case study. The existing session image remains explicitly labeled
  representative; it is not evidence of a photographed customer session.
- Clarify half-day versus full-day fit while retaining existing from-prices.
  Describe decision records, priorities and action owners as intended outputs.
  Do not invent cohort sizes, quantified customer outcomes, implementation
  inclusion, deadlines or guarantees.
- Add practical FAQs about preparation, format choice, the planning call and
  implementation scope. Keep a single existing 15-minute planning-call route.
- Keep the workshop page server-rendered. FAQs use native details/summary.
  New styling is scoped to these two pages. No new packages or backend changes.

## Verification

- Production `npx next build`, TypeScript and whitespace checks passed.
- Browser review at desktop width and phone frame with measured 376px document
  width: no horizontal document overflow on either page.
- Homepage starting-point anchor and destination links checked. Workshop format
  anchor and planning anchor checked. Native FAQ opens and exposes its answer.
- No error/warning logs captured in the local review tab at the time checked.
- Homepage and workshop drafts remain absent from production.
- Booking completion and measured conversion impact are not verified.

## Approved release status

Insurance and Sertler were published through PR #17 on December 11, 2026.
Vercel deployment `dpl_Cv5u7u7FvuKp2NBHTXXWs8cVSyma` is READY and aliased to
`www.wrkstream.com`. Both pages and all three carrier marks return HTTP 200.
Live insurance-to-case-study navigation was checked in the browser. The live
inquiry endpoint rejects an empty body with HTTP 400. Delivery remains covered
by mocked checks plus verified production variable presence, not an outbound
inbox test.

## Review

Open the local review desk at http://127.0.0.1:4320/wrkstream-preview.html.
Use Homepage / Workshops, then Desktop / Phone. Direct dev pages run at
http://localhost:4317/ and
http://localhost:4317/solutions/strategy-innovation-workshops.
Publishing this branch still requires Justin's approval.
