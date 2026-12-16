import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Keep one shared record of what each insurance carrier wants to write, with the source and the date next to every entry, and give each carrier a named owner in the agency who updates it when a bulletin arrives. Appetite changes faster than anyone can remember it. A dated record tells your producers what was true and when someone last checked.</p>

      <h2>Why this is hard</h2>
      <p>Appetite lives in a dozen places: underwriting guides, emailed bulletins, a marketing rep’s phone call, the carrier portal and the memory of whoever placed the last account. The 2026 Agency Universe Study named dealing with multiple carrier interfaces as agencies’ top technology challenge. When that information stays in one producer’s head, every other producer loses time on submissions that were never going to be written.</p>

      <h2>Where appetite information comes from</h2>
      <ul>
        <li><strong>Carrier guides.</strong> Many carriers publish them. Nationwide, for example, has a small commercial appetite page listing target classes and classes to avoid, with the caution that appetite “is not intended to replace company eligibility criteria, which may vary by state.” Read that caution as applying to every guide.</li>
        <li><strong>Bulletins and emails.</strong> These carry the changes: a class closed in one state, a new minimum premium, a moratorium. They’re the easiest to lose.</li>
        <li><strong>Your marketing rep.</strong> Often the most current source, and nothing is written down unless you write it.</li>
        <li><strong>Your own results.</strong> What got quoted, declined and bound last quarter is evidence too.</li>
      </ul>

      <h2>Tools that search appetite</h2>
      <Table caption="Appetite tools and what each says about itself">
        <thead><tr><th>Tool</th><th>What it does</th><th>Worth knowing</th></tr></thead>
        <tbody>
          <tr><th>Ask Kodiak (Ivans)</th><td>Commercial lines appetite and eligibility search by class, state and risk size</td><td>Ivans belongs to Applied Systems. A 2024 Ivans post called it free for agents and counted more than 60 carriers and markets. Confirm both today.</td></tr>
          <tr><th>Semsee Appetite Checker</th><td>Enter a business type and state to see which carriers are in appetite</td><td>Launched in 2022 as free to all agents, covering business owners policies at launch</td></tr>
          <tr><th>Bold Penguin</th><td>Market intelligence it describes as built on real quote and bind outcomes</td><td>Results reflect activity on its own platform</td></tr>
          <tr><th>CoverForce</th><td>One application sent to more than 40 carriers, showing who declines</td><td>A quoting platform first. Appetite comes from the responses.</td></tr>
          <tr><th>HarborIQ Intelligence</th><td>Answers a plain-language question from the guides and bulletins your agency has loaded, citing document, page and date</td><td>We build it. It only knows the documents you give it.</td></tr>
        </tbody>
      </Table>
      <p>These tools answer different questions. The first four tell you what carriers have told the platform or what happened on it. HarborIQ tells you what your own carriers’ documents say. None of them replaces a call to the underwriter on an unusual risk.</p>

      <h2>Build a simple matrix</h2>
      <p>If you’re not ready for a tool, a spreadsheet works. The columns matter more than the software.</p>
      <Table caption="Columns for a carrier appetite matrix">
        <thead><tr><th>Column</th><th>Example</th></tr></thead>
        <tbody>
          <tr><th>Carrier</th><td>Carrier A</td></tr>
          <tr><th>Line and class</th><td>BOP, restaurants without a bar</td></tr>
          <tr><th>States</th><td>IL, IN, WI</td></tr>
          <tr><th>Position</th><td>Target, acceptable, restricted or closed</td></tr>
          <tr><th>Conditions</th><td>Minimum premium, years in business, loss history limits</td></tr>
          <tr><th>Source</th><td>2027 small commercial guide, page 14</td></tr>
          <tr><th>Date checked</th><td>January 12, 2027</td></tr>
          <tr><th>Owner</th><td>The person in your agency responsible for this carrier</td></tr>
        </tbody>
      </Table>
      <p>The last three columns do the work. An entry without a source and a date is a rumor.</p>

      <h2>A routine that keeps it current</h2>
      <ol>
        <li><strong>Assign each carrier to one person.</strong> They receive the bulletins and update the record the same day.</li>
        <li><strong>Forward every appetite email to one shared address.</strong> Nothing stays in a personal inbox.</li>
        <li><strong>Log every decline with the reason.</strong> Three declines for the same reason is an appetite change nobody announced.</li>
        <li><strong>Review dates monthly.</strong> Any entry older than 90 days gets re-checked or marked as unverified.</li>
        <li><strong>Verify before you quote.</strong> Open the cited source, and call the underwriter when the risk is unusual.</li>
      </ol>
      <Review>Justin, the 90-day re-check is my suggested default. I found no industry standard. Change it to whatever you tell HarborIQ customers. The matrix example is fictional on purpose.</Review>

      <Cta article="carrier-appetite-tracking" placement="article-18-mid" />

      <h2>What to do this week</h2>
      <p>Pick your five most-used carriers. Find the current guide for each and write down its date. If you can’t find one, or the newest is more than a year old, email your marketing rep today. Then decide who in the agency owns each of the five. To keep the carrier contacts and the pipeline they feed in one place, see <Link href="/insights/best-crm-independent-insurance-agencies">our CRM comparison</Link>.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://www.insurancejournal.com/news/national/2026/09/24/886639.htm">Insurance Journal, 2026 Agency Universe Study findings</Source>
        <Source href="https://www.nationwide.com/agents/business/small-commercial-appetite/">Nationwide, small commercial appetite</Source>
        <Source href="https://www.ivans.com/for-agents/solutions/appetite-eligibility/">Ivans, appetite and eligibility</Source>
        <Source href="https://ivans.com/blog/posts/ask-kodiak-free-tool-agents/">Ivans, Ask Kodiak as a free tool for agents (2024)</Source>
        <Source href="https://semsee.com/press-releases/semsee-launches-real-time-insurance-market-appetite-resource-for-all-agents-to-use-for-free">Semsee, Appetite Checker launch (2022)</Source>
        <Source href="https://www.boldpenguin.com/">Bold Penguin</Source>
        <Source href="https://www.coverforce.com/">CoverForce</Source>
        <Source href="https://harboriq.co/intelligence">HarborIQ Intelligence</Source>
      </Sources>
    </>
  );
}
