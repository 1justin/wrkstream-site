# WRKSTREAM About page preview

Branch: `codex/about-preview`, based on published main
`b3ba879c5dea956d7fa2df5c7147e33d424b98b6`.
Local review only. No push, pull request, merge or deployment is authorized.

## Purpose and positioning

Justin clarified that this is a company credibility page, not a founder profile.
Lead with WRKSTREAM’s purpose, clients’ operating problems and the way the firm
works. Use “we” without inventing headcount, offices or delivery capacity.

The two current priorities are agency growth and applied AI workshops/advisory.
Keep product/technology advisory, fractional leadership and implementation open
to clients across industries. Environmental/waste work remains linked as another
industry example. Do not broaden the task into campaigns or more service pages.

The company-level copy reflects customer patterns Justin supplied: agencies seek
business growth, are frustrated with systems and reluctant to switch; leadership
teams want useful AI applications, adoption support, workflows and governance.
No AI adoption percentage, tool-count statistic, guaranteed lead volume or
promised AI citation is published. Scope the research, digital work and system
improvements; producers retain outreach and closing.

## Evidence and voice

- Featured proof: the WRKSTREAM Sertler project and the founder’s Clarke advisory
  contribution. Their labels distinguish firm work from earlier individual work.
- The Clarke visual summarizes the original multi-year horizon and the recommended
  focused MVP. It is an editorial summary, not a fabricated client document or a
  claim that an MVP was deployed or produced measured results.
- The shorter founder section describes hardware engineering, Honeywell experience,
  Life Fitness product leadership and HarborIQ. $420M refers to a product portfolio,
  not WRKSTREAM revenue. Further product and patent evidence remains one link away.
- Justin explicitly confirmed the Oasis roadmap/customer-research story. Present it
  in third person as founder experience that informs the firm’s approach.
- How we work describes design care, practical frameworks, candid communication,
  mutual respect and accountable delivery. Each engagement has an agreed scope
  and clear lead; trusted specialists join when needed.
- Claude’s pasted draft was reference material, not a specification or verified
  biography. No company-count, MBA, teaching, Encube acquisition-date or LivNow
  budget claim is introduced. No synthetic founder portrait is used.

## Search and implementation

- Title: `About WRKSTREAM | Product & Technology Studio`.
- Server-rendered `/about` with readable company identity, focus areas, evidence,
  operating model, founder identity and contact details.
- Unique description, canonical, Open Graph and Twitter metadata. Sitemap includes
  `/about`; the existing crawler policy is preserved.
- `AboutPage` has the existing Organization as main entity, author and publisher,
  and mentions the existing Person identity. The organization points back to the
  page. The founder URL targets `/about#justin-mayer` and no longer identifies this
  company page as primarily a personal profile. Stable identity IDs are retained.
- Homepage About navigation/footer link to the new page in the local branch.
- Existing 15-minute booking destination and placement tracking are reused.
- No backend changes, new packages, agent API, special AI file or ranking promise.

Implementation references:
https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
https://schema.org/AboutPage
https://schema.org/Organization

## Verification

- Production `npx next build`: passed with a static `/about` route.
- Type generation, TypeScript and whitespace checks passed.
- Temporary integration check `work/verify-about.mjs` verifies production metadata,
  canonical, absence of noindex, organization/person/page identity references,
  sitemap inclusion, company voice, broad advisory availability, scoped agency
  responsibilities, Oasis narrative and relevant internal destinations.
- Browser review at desktop and 373px phone document width: no horizontal overflow.
  Company voice and working-style anchor verified. Sertler work image loads and
  Clarke proof links to the existing case. Preview controls use How we work.
- No booking, message or campaign was submitted. No production changes were made.
- Indexing, AI citations and conversion impact require publication and subsequent
  observation; they are not verified by a local preview.

## Review

Review desk: http://127.0.0.1:4320/wrkstream-preview.html?view=company
Direct page: http://localhost:4317/about

Use About, How we work and Oasis story, plus Desktop / Phone controls.
Publishing requires Justin’s approval of this company-level revision.
