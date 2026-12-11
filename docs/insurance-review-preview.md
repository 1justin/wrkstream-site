# Insurance page and Sertler case study release

Local branch: `codex/insurance-review-preview`. Based on main at
`5a0d702a8f6c7e42270f2010bdaef17ef2adaa68`. Justin approved the local preview and
authorized publishing the insurance page and Sertler case study on December 11, 2026.
Homepage and workshop changes require separate preview approval.

## Decisions

- Keep the existing visual identity and upfront package prices. Changes to hierarchy are
  scoped to the insurance page through `agency.module.css`.
- Put relevant relationships and the existing Sertler quote before service detail.
  Carrier design-partner relationships were supplied by Justin. Their marks came
  from the official Pekin, Liberty Mutual and GEICO websites. These are separate
  from the agency client relationship. Broader career logos remain out of scope.
- Feature the 12-month Growth System rather than nudging buyers into the middle
  project. Approved payment terms: $14,995 upfront; 12 monthly payments of
  $1,400 ($16,800 total); four quarterly payments of $4,000 ($16,000 total).
  Every schedule covers the full year. About $1,250/month is explicitly an
  equivalent for annual prepayment, not a monthly installment offer.
- Blueprint is a one-month fixed project. Accelerator is up to three months.
  Its $1,665 monthly equivalent is a comparison, not a payment schedule.
- The ROI calculator uses full contract cost for each payment schedule and
  preserves the selected schedule in shared links. Growth System is the default.
- Shorten the three growth descriptions and remove repeated outcome lines.
- Keep the landing-page proof section to a results-focused headline, the original
  attributed quote and a direct case-study link. Put the detailed evidence in
  the case study: the observed Russian-language trucking search, ChatGPT referral
  observations, source/date context and the planned next actions.
- Label Sertler as featured agency work. The updated case narrative emphasizes
  multilingual strengths, existing reviews, search/AI discovery foundations,
  measurement and ongoing content work. The supplied December 2026 report
  supports qualitative observations about search and ChatGPT referral traffic.
  Detailed figures are private and not published in this patch. No fabricated
  charts, verified AI-citation claims, or attributable lead/revenue claims.
- The case-study video is still being made. No placeholder or fictional asset
  has been added. The existing agency program explainer remains available.
- Remove the repeated four-pillar section and ecosystem diagram from this page;
  retain the opportunity explorer, calculator, video and FAQ.
- Offer a complimentary public-presence review as a secondary conversion path.
  Required: website, name, email. Optional: preferred customers, lead sources,
  active channels and profile links/context. No client records or private
  analytics are collected. Follower counts are context rather than an outcome.
- Keep lead-source/channel detail behind an optional disclosure. Do not create a
  new scanner, portal, database or automated scoring system for this request.
- Reuse `/api/inquiry` and its email fallback. `assessmentFor` distinguishes agency
  reviews from the existing digital assessment. Both delivery and the email
  fallback carry the added fields. Analytics events contain no submitted values.
- Non-production form submissions show a demonstration confirmation and do not
  invoke delivery. Production delivery still requires the existing server-side
  notification configuration. No production credentials were downloaded.
- Local agency/carrier copy says 30 minutes to match the existing scheduler slots.
  TidyCal configuration and its conflicting agency 25-minute description have not
  been changed. The published copy uses the actual 30-minute duration.

## Verification

- `npx tsc --noEmit`: passed.
- `npm run build`: passed; reports a digital CSS filename conflict warning.
- `npx next build`: passed, matching the Vercel production build override.
- Pricing checks: annual $14,995, monthly $16,800 and quarterly $16,000 contract
  totals, $1,805 annual prepayment saving, rounded annual monthly equivalent and
  Accelerator monthly comparison. Calculator uses full contract totals and
  preserves billing in shared links. Existing package-only links still parse.
- Browser: desktop and phone-width iframe layout; no horizontal document overflow
  at the measured 373px content width inside the 390px frame. Carrier marks load.
- Browser: form required fields, optional checkbox groups and local confirmation;
  no errors/warnings captured for the direct preview at the time checked.
- Mocked API: all new fields retained in delivery, origin rejection, required
  website and email validation, honeypot, request size, provider error and absent
  configuration, plus existing project inquiry regression. No external messages.
- Live inbox delivery, real booking completion, production analytics ingestion
  and measured conversion impact are not verified by this local preview.
- Dependency installation reported existing audit findings. Dependency remediation
  was not attempted in this design/form change; do not interpret build success
  as a dependency security assessment.

## Release decision

Publish the approved insurance and Sertler changes through the existing GitHub /
Vercel production pipeline. Main was fetched and remains at the base SHA above.
Production notification configuration was checked by variable name only; the
three existing Resend variables are present. No secrets were downloaded.
Live email delivery remains untested because no test message was authorized.
No turnaround, package quantity or delivery guarantee has been invented.
The prior production deployment is retained by Vercel as a rollback option.

## Run locally

From the repository, install locked dependencies with `npm ci`, then run:

```sh
npm run dev -- --port 4317
```

Open `http://localhost:4317/solutions/insurance`. The separate delivered preview
HTML has desktop/phone controls and expects the dev server on port 4317. It is a
review utility, not part of the published site.
