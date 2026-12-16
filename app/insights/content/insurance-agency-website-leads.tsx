import Link from 'next/link';
import { Cta, Review, Source, Sources } from '../components';

export default function Body() {
  return (
    <>
      <p>Open your agency’s website on your phone and request a quote using a personal email address your staff won’t recognize. Start a timer. Stop it when a producer calls or emails you back.</p>
      <p>A site can look fine and still lose every request, because the form goes to a shared inbox nobody checks on Fridays, or to someone who left the agency two years ago.</p>

      <h2>Five things to check, in order</h2>

      <h3>1. Where does the form go?</h3>
      <p>Find out which address receives it, who reads that inbox and what they do next. The request should create a record with an owner and a due time, in your CRM or your AMS. When we rebuilt the Sertler &amp; Associates site, we connected the inquiry form to HarborIQ so each request is routed and assigned to a person. If yours lands as a plain email, set a rule that someone replies within one business hour and check it weekly until it sticks.</p>

      <h3>2. Can a person on a phone reach you in one tap?</h3>
      <p>Your phone number should be a button at the top of every page on mobile. Count the fields on your quote form too. Name, phone, email and what they need is enough for a first contact. A producer can collect the VIN on the call.</p>

      <h3>3. Does the site say what you sell, specifically?</h3>
      <p>A visitor looking for restaurant insurance should land on a page about restaurant insurance, with your town’s name on it. One page listing every line you write helps nobody find you. We cover how to plan those pages in <Link href="/insights/seo-ai-search-insurance-agencies">SEO and AI search for insurance agencies</Link>.</p>

      <h3>4. Can you see what’s happening?</h3>
      <p>Install Google Analytics and connect Google Search Console. They’re free, and without them you’re guessing. At Sertler the old site wasn’t really being tracked, so there was little to go on. Once tracking was in place, the agency could see what people were searching for and decide where to put its effort.</p>

      <h3>5. Is there a person on it?</h3>
      <p>People choose an independent agent because they want an agent. Put names and faces on the site. Better, put a short video on it.</p>

      <h2>What a 2027 agency website needs</h2>
      <p>The template site with a stock photo of a family and a paragraph about “protecting what matters most” was fine in 2015. A prospect now compares you with a carrier’s app and a comparison site in the same five minutes. Here’s what I’d build into an agency site this year.</p>
      <ul>
        <li><strong>Video, including the low-budget kind.</strong> A 60-second clip of a producer explaining who they help, shot on a phone, beats having none. I should admit I don’t post nearly enough video myself, mostly because I overthink it.</li>
        <li><strong>Forms that feed your systems.</strong> A quote request should arrive in your CRM as a record, with the source attached, so you can tell in six months which pages produced bound policies.</li>
        <li><strong>Reviews on the site.</strong> Pull your Google reviews onto the pages where people decide.</li>
        <li><strong>Your languages.</strong> If your team speaks Spanish, Polish or Russian, publish pages in those languages. Sertler’s site runs in five.</li>
        <li><strong>Pages built to be quoted.</strong> Short, direct answers to real questions are what search engines and AI assistants pull from.</li>
        <li><strong>Analytics from day one.</strong> Set it up before launch so you have a baseline.</li>
      </ul>

      <Cta kind="agency" placement="article-06-mid" title="Want us to trace it with you?" body="We’ll follow a test request through your site and systems, show you where it stalls and tell you what we’d fix first." />

      <h2>When the website isn’t the problem</h2>
      <p>If the form works, the phone button works and a producer calls back within the hour, the site may be doing its job and just has too few visitors. That’s a search and referral problem, and a redesign won’t solve it. Check your Search Console numbers before paying for a new design. If the visits are there and the requests aren’t, look at the pages people leave from. If the requests arrive and never become quotes, the fix is in follow-up, which is a CRM question we take up in <Link href="/insights/crm-vs-ams-insurance-agency">Does your agency need a CRM if it already has an AMS?</Link></p>
      <Review>Justin, two things to confirm. First, the Friday inbox and the departed employee are illustrations I wrote, so swap in a real example from an agency review if you have one. Second, your recording mentions a follow-up article on making video. That’s a good candidate for batch two.</Review>

      <Sources checked="December 16, 2026">
        <Source href="https://www.wrkstream.com/work/sertler-associates">WRKSTREAM, Sertler &amp; Associates case study</Source>
      </Sources>
    </>
  );
}
