# WRKSTREAM About page preview

Branch: `codex/about-preview`, based on published main
`b3ba879c5dea956d7fa2df5c7147e33d424b98b6`.
Justin approved publication of the reviewed About page and public-email cleanup
on December 14, 2026. Release uses the existing GitHub main / Vercel production
connection. Earlier local-only notes below describe the review history.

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
- The Clarke preview uses an official company team photograph with a linked photo
  credit. It depicts community gardening, not the advisory engagement. Source:
  https://www.clarke.com/wp-content/uploads/2022/04/Home4.jpg
  The case-study page retains the detailed advisory-role context.
- The shorter founder section describes hardware engineering for Fortune 100 brands,
  responsibility for a $420M global product portfolio and multiple software platforms
  built and operated. Justin requested the broader wording and removal of the named
  Life Fitness/Honeywell references and resume-style links in this section. $420M
  refers to a product portfolio, not WRKSTREAM revenue.
- Oasis was work at a prior consultancy that was later acquired. Justin confirmed
  the story but requested its removal from About. It is now removed. Any future
  experience-page account needs accurate role and consultancy attribution.
- How we work describes design care, practical frameworks, candid communication,
  mutual respect and accountable delivery. Each engagement has an agreed scope
  and clear lead; trusted specialists join when needed.
- Claude’s pasted draft was reference material, not a specification or verified
  biography. No company-count, MBA, teaching, Encube acquisition-date or LivNow
  budget claim is introduced. No synthetic founder portrait is used.

## Search and implementation

- Title: `About WRKSTREAM | Product & Technology Studio`.
- Server-rendered `/about` with readable company identity, focus areas, evidence,
  operating model, founder identity and booking links.
- Unique description, canonical, Open Graph and Twitter metadata. Sitemap includes
  `/about`; the existing crawler policy is preserved.
- `AboutPage` has the existing Organization as main entity, author and publisher,
  and mentions the existing Person identity. The organization points back to the
  page. The founder URL targets `/about#justin-mayer` and no longer identifies this
  company page as primarily a personal profile. Stable identity IDs are retained.
- Homepage About navigation/footer link to the new page in the local branch.
- Existing 15-minute booking destination and placement tracking are reused.
- No delivery behavior changes, new packages, agent API, special AI file or ranking promise.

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
  responsibilities, absence of the Oasis narrative and relevant internal destinations.
- Browser review at desktop and 373px phone document width: no horizontal overflow.
  Company voice and working-style anchor verified. Sertler work image loads and
  Clarke proof links to the existing case. Preview controls use How we work.
- No booking, message or campaign was submitted. No production changes were made.
- Indexing, AI citations and conversion impact require publication and subsequent
  observation; they are not verified by a local preview.

## Review

Review desk: http://127.0.0.1:4320/wrkstream-preview.html?view=discussion
Direct page: http://localhost:4317/about

Use About and How we work, plus Desktop / Phone controls.
Publishing requires Justin’s approval of this company-level revision.

## December 14 discussion and public-contact cleanup

Justin is considering three engagement types: agency growth; fractional technology
leadership and implementation; product/AI advisory and workshops. Industries should
be examples rather than eligibility limits. This positioning rewrite is pending
discussion and is not implemented. The broader background should support firm
credibility, with prior career evidence distinguished from WRKSTREAM engagements.

The explicit public-email removal is implemented locally across pages, structured
data, browser code and alternate contact links. Private server-side inquiry delivery
remains configured through environment variables. Form failures retain copyable
request details, retry where already available and a booking option. ROI results now
link to a discussion booking rather than an email addressed to the founder. Generic
share-by-email links with no destination address remain. Existing Git history and the
currently published site are unchanged.

Validation for this cleanup: production build, typecheck, whitespace check and mocked
inquiry regression checks passed. A request-summary check verifies preserved fields;
304 generated public HTML/RSC/JS/CSS files contain no founder email address. Browser
review verifies About has no public address or Oasis narrative and retains booking.
No real inquiry was submitted. Cleanup changes remain uncommitted and unpublished.

## About experience refinement

Justin requested a cleaner company-oriented background and a photograph for Clarke.
About now uses “Our advisory work” and “Advisory / Clarke”. The work heading is now
“See the work in practice”, labeled “Selected work”; the founder eyebrow is simply
“Our background”. Detailed role attribution remains on the linked case study.
The proposed three-engagement structure remains unimplemented pending discussion.
No changes were published or committed in this pass.

## Release approval

Justin explicitly approved shipping the reviewed version, including the Clarke
photograph, on December 14, 2026. The release includes the About route, homepage
navigation/footer links, identity metadata and sitemap entry, public-email removal,
and recoverable inquiry fallback. The proposed three-engagement restructuring is
not part of this release. No new campaign or external message is authorized.

Release verification: existing production build and TypeScript checks passed;
About integration, mocked inquiry regression, public artifact email scan and
whitespace checks passed immediately before release. Production smoke checks and
deployment identity are recorded in the local release report after deployment.
