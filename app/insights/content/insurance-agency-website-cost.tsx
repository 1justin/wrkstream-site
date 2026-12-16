import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';
import { OFFERINGS, PLANS } from '../../solutions/digital';

// Our own prices are read from the Digital Experiences price list, so this
// article stays right when that list changes.
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const launch = OFFERINGS.find((o) => o.id === 'launch')!.from;
const elevation = OFFERINGS.find((o) => o.id === 'elevation')!.from;
const hosting = PLANS.find((p) => p.id === 'essentials')!.price;

export default function Body() {
  return (
    <>
      <p>An insurance agency website costs anywhere from about $20 a month if you build it yourself on a general website builder, to $150 to $350 a month from a vendor that specializes in agency sites, to a project fee from a studio like ours, where a new site starts at {usd(launch)}. Every figure here is a published price from the company named. What separates them is who writes the pages, who keeps them current and what happens to an inquiry after someone fills in the form.</p>

      <h2>Four ways to buy a website</h2>
      <Table caption="Published prices, checked on the date at the bottom of this article">
        <thead><tr><th>Route</th><th>Example and published price</th><th>You get</th><th>You still do</th></tr></thead>
        <tbody>
          <tr><th>Build it yourself</th><td>Squarespace lists plans from $19 to $99 a month. WordPress.com lists its Business plan at $25 a month billed yearly.</td><td>Templates, hosting and an editor</td><td>All the writing, the design choices, search setup and upkeep</td></tr>
          <tr><th>Insurance website vendor</th><td>BrightFire lists agency websites at $170 a month with no setup fee. Advisor Evolved lists a Quick Launch at $1,800 plus $150 a month.</td><td>A site built on an insurance template, with stock pages for each line of business and hosting included</td><td>Local pages, anything specific to your agency and the follow-up process</td></tr>
          <tr><th>Vendor’s custom plan</th><td>Advisor Evolved lists its Custom Build plan at $5,600 to set up, then $350 a month.</td><td>A design made for your agency on the vendor’s platform</td><td>Most of the writing about your agency, and the follow-up process</td></tr>
          <tr><th>Studio build, which is what we do</th><td>Our published starting prices are {usd(launch)} for a new site and {usd(elevation)} for a redesign, with hosting at {usd(hosting)} a year. You get a written quote before work begins.</td><td>Design, writing, hosting and analytics, with forms connected to your CRM and calendar</td><td>Reviewing drafts and telling us what only you know about your clients</td></tr>
        </tbody>
      </Table>
      <p>Some well-known vendors, including Agency Revolution, don’t publish prices and ask you to book a consultation. That’s normal for this market. Ask for the setup fee, the monthly fee and the contract length in writing before the demo.</p>

      <h2>What it adds up to over three years</h2>
      <p>Monthly fees look small next to a project fee, so compare over the time you’ll keep the site. Using the published prices above:</p>
      <Table caption="Three-year cost from published prices, before any add-ons">
        <thead><tr><th>Option</th><th>Setup</th><th>36 months of fees</th><th>Three-year total</th></tr></thead>
        <tbody>
          <tr><th>BrightFire agency website</th><td>$0</td><td>$6,120</td><td>$6,120</td></tr>
          <tr><th>Advisor Evolved Quick Launch</th><td>$1,800</td><td>$5,400</td><td>$7,200</td></tr>
          <tr><th>Advisor Evolved Custom Build plan</th><td>$5,600</td><td>$12,600</td><td>$18,200</td></tr>
          <tr><th>WRKSTREAM new site with hosting</th><td>From {usd(launch)}</td><td>{usd(hosting * 3)}</td><td>From {usd(launch + hosting * 3)}</td></tr>
        </tbody>
      </Table>
      <p>I’ve used these two vendors because they publish their prices, which I respect. I haven’t tested either one, and this isn’t a ranking. The last row is ours. It uses our starting price for a new site and our yearly hosting plan, and a larger site or a redesign costs more. Our <Link href="/solutions/digital-experiences#offerings">current price list</Link> shows what each level includes.</p>

      <h2>What changes the price</h2>
      <ul>
        <li><strong>Who writes the pages.</strong> Template sites come with the same line-of-business text that other agencies on the platform have. Pages written about your town, your niches and your carriers cost more and are the ones that get found.</li>
        <li><strong>How many pages.</strong> A page per line of business and per town you serve adds up fast.</li>
        <li><strong>Connections.</strong> A form that emails you is included everywhere. A form that creates a prospect in your CRM, assigns a producer and books a call takes setup.</li>
        <li><strong>Languages.</strong> A second language roughly doubles the writing.</li>
        <li><strong>Who owns it.</strong> Ask what you keep if you leave: the domain, the text, the design, the photos.</li>
      </ul>

      <h2>What to ask before you sign</h2>
      <ul>
        <li>Is the domain registered in my agency’s name?</li>
        <li>If I cancel, can I take the content with me, and in what form?</li>
        <li>Is the text on my pages also on other agencies’ sites?</li>
        <li>Where does a form submission go, and can it go into my CRM?</li>
        <li>What’s the contract length, and what does it cost to leave early?</li>
        <li>Who makes changes, and how long does a change take?</li>
      </ul>

      <Review>Justin, competitor prices are from each vendor’s own page as fetched December 16, 2026, and the three-year totals are my arithmetic. Squarespace’s page showed two sets of prices and I’ve printed the lower set, which I believe is annual billing; check it. Our own prices are no longer typed into this article. It reads them from the Digital Experiences price list (today: Digital Launch from $2,500, Digital Elevation from $5,000, Digital Essentials hosting at $400 a year), so if you change a price there, this page changes with it. The three-year row pairs Digital Launch with Digital Essentials; say if a different pairing is the fairer comparison. Check two promises in “How we build one”: that no text is shared with other agencies’ sites, and that the domain is always registered in the client’s name.</Review>

      <Cta article="insurance-agency-website-cost" placement="article-37-mid" />

      <h2>How we build one</h2>
      <p>We build agency websites, so here is what the fourth row of the first table means in practice.</p>
      <ul>
        <li><strong>We write it with you.</strong> Every page is about your agency, your towns and the kinds of clients you want more of. No text is shared with another agency’s site.</li>
        <li><strong>We connect it.</strong> A form submission becomes a prospect in your CRM with an owner, and a visitor can book a call on your calendar from the page.</li>
        <li><strong>We host it and measure it.</strong> You see which pages bring in inquiries, and we use that to decide what to improve next.</li>
        <li><strong>We get it found.</strong> The site is set up for Google, Bing and the AI assistants your clients have started asking.</li>
        <li><strong>You own it.</strong> The domain is registered in your agency’s name, and the content is yours if you leave.</li>
      </ul>
      <p>One example is the site we built for Sertler &amp; Associates, an insurance agency: five languages, with inquiries connected to its CRM. The <Link href="/work/sertler-associates">case study</Link> shows the result, and <Link href="/solutions/digital-experiences">this page</Link> covers everything we take on. The first step is a short call. Quotes come back quickly, and the scope and price are confirmed in writing before any work starts.</p>

      <h2>What the price doesn’t tell you</h2>
      <p>A website earns its cost when it brings in inquiries and someone answers them. A $170-a-month site that produces two quoted accounts a month is cheap, and a far more expensive one that produces none is a brochure. Before you compare prices, decide how you’ll count results. What a site needs in order to produce inquiries is in <Link href="/insights/insurance-agency-website-leads">how an agency website generates leads</Link>, the features worth paying for are in <Link href="/insights/insurance-agency-website-2027">what an insurance agency website needs in 2027</Link> and the steps after the form are in <Link href="/insights/website-inquiry-to-quoted-account">how to turn an inquiry into a quoted account</Link>.</p>

      <h2>What to do this week</h2>
      <p>Find out what you pay now. Look up the monthly fee, when the contract renews and whose name the domain is registered under. Many agency owners don’t know the last one, and it’s the one that matters most if you ever want to move.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://www.brightfire.com/pricing/">BrightFire, pricing</Source>
        <Source href="https://advisorevolved.com/plans/">Advisor Evolved, plans</Source>
        <Source href="https://agencyrevolution.com/pricing">Agency Revolution, pricing</Source>
        <Source href="https://www.squarespace.com/pricing">Squarespace, pricing</Source>
        <Source href="https://wordpress.com/pricing/">WordPress.com, pricing</Source>
      </Sources>
    </>
  );
}
