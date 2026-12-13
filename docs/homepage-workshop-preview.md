# Homepage and workshop preview

Local branch: `codex/homepage-workshop-preview`, based on approved release
`7a9a74a3c508bc99e933623a2c949356441c9989`. Justin approved publishing the homepage and workshop changes, including the blue
service-card interaction, on December 13, 2026. Insurance and Sertler were
already published in the base release.

## Decisions

- Preserve the homepage visual identity. Add a rotating adjective between "build"
  and "businesses": ambitious, smarter, resilient, better. Each word stays for
  two seconds, with a short entrance transition and a fixed-size word slot.
  Provide a pause/resume button, stop rotation for reduced-motion preferences
  and avoid changing the accessible heading name or announcing every word.
  Pause timer updates while the browser document is hidden. Keep the supporting copy
  open to businesses across industries. Remove the secondary "Sometimes" headline.
- Put two problem-led buying paths before the broader studio capabilities and venture
  story: build something useful or resolve a leadership decision. Provide insurance
  and environmental/waste links underneath, without making either the studio identity.
  Move selected client/advisory work before the general services. Move HarborIQ's
  standalone venture showcase later. Keep its work card available earlier.
- Use a 2px brand-blue underline matching each rotating word’s actual width.
  Attach it to each word, with start alignment inside the fixed-size slot.
  The underline follows the existing word entrance; no separate width animation.
- Make the engineering grid uniform: only two perpendicular 24px gradient
  layers, each with the same 1px line and opacity. Remove the overlapping 120px
  major-grid layers while retaining the existing depth fade.
- Replace the decorative lab with a fine engineering-paper grid and a small
  technical construction detail. Entry motion is finite and stops within three
  seconds. Reduced-motion users get the static drawing and no grid sweep.
- Navigation: Solutions, Work, About, Ventures, then the existing intro-call CTA.
  Preserve these four navigation links on phones.
- Hide decorative service art. Add a brand-blue background reveal with white text and a 3px arrow
  shift on desktop hover; keyboard focus also reveals the background.
  Use #3067f5, a slightly deeper brand-blue shade, for a calculated 4.79:1
  white-text contrast. Make the service link cover the card’s action area. Hover
  movement is fine-pointer-only and disabled for reduced motion. No card movement.
- Reduce partner recruitment to a secondary text link.
- Present the supplied Honeywell, HP, PTC, Brunswick, Logitech, Life Fitness, F45,
  Oasis, GeoCam, Pawnee Waste, Rockwell Automation and System Sensor experience as
  typographic company names with
  the neutral "Experience across industries" heading. Remove the visible
  "Team careers + client engagements" line at Justin’s request. Do not change
  this into a customer/endorsement claim.
- Organize the experience names by industrial/environmental, technology/software
  and consumer/fitness domains. List System Sensor on its own, alongside Honeywell. These
  groups describe sectors, not the team’s specific roles. Sears is omitted from
  this preview for relevance, not because a later business failure negates experience.
- Align the first section’s heading and label to the same left edge as the other
  sections. Preserve the existing type size and mobile stacking.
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
- Earlier refinement review: all ten experience names render, the removed headline is
  absent, both industry destinations are correct, and the phone navigation remains
  visible. Keyboard focus reveals the service background. Desktop hover yields the
  expected arrow transform (3px, -3px), with no card displacement.
- Experience refinement: TypeScript, vinext build and whitespace checks pass.
  All twelve names render (System Sensor appears beneath Honeywell). Browser
  review at desktop and 376px phone width shows no horizontal document overflow.
  The first heading and its label have matching left coordinates.
- Rotation refinement: TypeScript, vinext build and whitespace checks pass.
  Browser verified automatic word changes, unchanged heading dimensions across
  two words, pause holding the same word, resume advancing to the next word,
  and no phone-width horizontal overflow. System Sensor is a standalone list
  item and the removed experience caption is absent. Reduced-motion behavior
  was checked in implementation, not through an OS preference change.
- December 13 visual refinement: vinext build and whitespace checks passed.
  Desktop/phone browser review confirmed the rule is stationary, grid emphasis
  is uniform, and the 376px phone document has no horizontal overflow.
- Word-length underline refinement: build and whitespace checks passed. Browser
  measurements confirmed underline width equals each word’s width, heading height
  remains fixed across words and the 376px phone document has no horizontal overflow.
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
Justin authorized publishing this reviewed branch on December 13, 2026.
Main was fetched before release and remains at the approved insurance/Sertler base.
Publish via the existing GitHub/Vercel production pipeline and verify the public
homepage and workshop page after the deployment is READY.
