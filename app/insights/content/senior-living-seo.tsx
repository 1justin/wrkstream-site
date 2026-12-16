import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>For a senior living community, search visibility comes down to four things: a complete and accurate Google Business Profile for each location, a page on your site for each community and each level of care, plain answers to the questions families ask, and reviews you’ve responded to. A family searching at ten at night after a hard phone call will choose from the communities they can find and understand in a few minutes.</p>
      <p>I’ll go through each, in the order I’d fix them.</p>

      <h2>Who is searching, and for what</h2>
      <p>The person searching is often an adult child, searching on a phone, under time pressure and unfamiliar with the vocabulary. They don’t know the difference between assisted living and memory care yet. They type what they’re living through: “assisted living near me,” “memory care for mom in [town],” “how much does assisted living cost,” “can dad bring his dog.”</p>
      <p>Your site and your listings have to meet them in that language and get them to a tour or a phone call.</p>

      <h2>1. Your Google Business Profile, one per community</h2>
      <p>For local searches, the profile often appears before your website does. Google’s own guidelines are specific about two things operators commonly get wrong.</p>
      <ul>
        <li><strong>The name.</strong> Google says it “should reflect your business’s real-world name,” and that “including unnecessary information in your business name isn’t permitted, and could result in the suspension of your Business Profile.” So the name is the community’s name, without “assisted living and memory care in [town]” attached.</li>
        <li><strong>The categories.</strong> Google asks you to “choose the fewest number of categories it takes to describe your overall core business,” as specific as possible. Pick the category that matches the level of care that community provides.</li>
      </ul>
      <p>Then fill in everything else: address, phone number, hours for tours, photos of real rooms and common areas, and a link to that community’s own page. Each location gets its own profile. A portfolio of twelve communities is twelve profiles to keep accurate.</p>

      <h2>2. A page for each community and each level of care</h2>
      <p>A single “Our Communities” page with a list of addresses gives a search engine very little to match against a local search. Each community needs its own page, and each level of care at that community needs its own section or page.</p>
      <Table caption="What a community page should answer">
        <thead><tr><th>Question a family has</th><th>What the page shows</th></tr></thead>
        <tbody>
          <tr><th>Where is it?</th><td>Address, map, the neighborhoods and towns it serves</td></tr>
          <tr><th>What care do you offer here?</th><td>Independent living, assisted living, memory care, respite stays, in plain words</td></tr>
          <tr><th>What does it look like?</th><td>Real photos and a floor plan or two</td></tr>
          <tr><th>What does it cost?</th><td>A starting price or a range, and what’s included</td></tr>
          <tr><th>What happens next?</th><td>One clear step: schedule a tour, with a phone number that’s answered</td></tr>
        </tbody>
      </Table>
      <p>Pricing is the one operators resist. I understand why. But a family that can’t find even a range often assumes the worst and moves on to a community that shows one.</p>

      <h2>3. Answer the questions families ask</h2>
      <p>Write short, direct answers to real questions and put them on the relevant page. What’s the difference between assisted living and memory care? What does a typical day look like? Can couples live together? What happens if care needs change? Is there a waitlist?</p>
      <p>This helps in two places. Search engines match these answers to the questions people type. AI assistants, which more families now ask first, pull from pages that state a clear answer near the top. The approach is the same one we describe for another local, trust-based business in <Link href="/insights/seo-ai-search-insurance-agencies">SEO and AI search for insurance agencies</Link>.</p>

      <h2>4. Reviews, and your replies to them</h2>
      <p>Families read reviews closely, and they read how you respond. Ask residents’ families for a review at a natural moment, such as a few weeks after move-in. Reply to every review, good or bad, briefly and without disclosing anything about a resident. Never offer anything in exchange for a review.</p>

      <h2>5. The directories</h2>
      <p>Referral and listing sites rank well for senior living searches, and many communities pay them for leads. Check that your free listings on the major ones are accurate, and decide deliberately how much of your pipeline you want to depend on a source you rent. The pages and profile you own keep working whether or not you renew a contract.</p>

      <Review>Justin, this one comes from your voice memo (“SEO for senior living”). I’ve kept it to practices and Google’s published guidelines, with no statistics and no client results, because we don’t have senior living search results to cite. The two Google quotes are verbatim from the guidelines page. Your senior living work on the site is Project Move In, so the call to action points to Digital Experiences for the website work and I mention Project Move In once at the end. Say if you’d rather not publish a senior living marketing piece before you have a client example.</Review>

      <Cta article="senior-living-seo" placement="article-M-07-mid" />

      <h2>How to tell whether it’s working</h2>
      <p>Count tours scheduled and move-ins, by community and by source. Traffic and rankings are only useful as an early sign. Ask every inquiry how they found you and write it down in the same place every time.</p>

      <h2>What to do this week</h2>
      <p>Search for each of your communities by name on a phone. Check the name, the category, the hours and the phone number on each profile. Then search “[level of care] near [town]” and see who appears above you and what their page answers that yours doesn’t. Once a family says yes, the move itself is its own project, which is what <Link href="/solutions/senior-living">Project Move In</Link> is for.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://support.google.com/business/answer/3038177">Google, guidelines for representing your business on Google</Source>
      </Sources>
    </>
  );
}
