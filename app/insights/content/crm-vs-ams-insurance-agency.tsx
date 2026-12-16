import Link from 'next/link';
import { Cta, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Your agency management system keeps the record of business you’ve already written: policies, endorsements, commissions, carrier downloads. A CRM keeps track of business you haven’t won yet and the follow-ups that get you there. Some AMS products do both. Many agencies need a second tool.</p>

      <h2>Three questions that settle it</h2>
      <p>Ask each producer these on a Monday morning.</p>
      <ol>
        <li>Which prospects did you quote in the last 30 days that haven’t given you an answer?</li>
        <li>Which commercial accounts renew in the next 90 days, and who has started on each?</li>
        <li>Who are you supposed to call today?</li>
      </ol>
      <p>If they can answer all three from one screen in under a minute, you have a working CRM, whatever it’s called. If they open a spreadsheet, scroll through sent email or say “let me think,” you have the gap a CRM fills.</p>

      <h2>Who owns what</h2>
      <p>Most of the confusion comes from both systems holding the same customer. This is the split we recommend.</p>
      <Table caption="Where each piece of information should live">
        <thead><tr><th>Information</th><th>Lives in</th><th>Why</th></tr></thead>
        <tbody>
          <tr><th>A prospect you haven’t quoted</th><td>CRM</td><td>Your AMS shouldn’t fill up with people who never became clients.</td></tr>
          <tr><th>A quote in progress</th><td>CRM for the stage, rater or AMS for the numbers</td><td>The producer needs to see what’s stalled. The quote itself belongs with the carrier data.</td></tr>
          <tr><th>A bound policy</th><td>AMS</td><td>It’s your system of record for E&amp;O, downloads and commissions.</td></tr>
          <tr><th>Renewal dates</th><td>AMS, copied to the CRM</td><td>The AMS knows the expiration date. The CRM assigns someone and reminds them.</td></tr>
          <tr><th>Follow-up tasks and call notes</th><td>CRM</td><td>One list per person, visible to the owner.</td></tr>
          <tr><th>Carrier contacts and portal links</th><td>Either, but only one</td><td>Pick one and delete the other copy, or both go stale.</td></tr>
        </tbody>
      </Table>

      <h2>When your AMS is enough</h2>
      <p>Check what you already own before buying anything. EZLynx includes a card-based sales funnel with email campaigns and texting. Applied Epic lists marketing campaigns among its capabilities. HawkSoft takes the other approach and connects to outside CRMs such as AgencyZoom, InsuredMine and Levitate through its partner program.</p>
      <p>If your AMS has a pipeline and your producers find it tolerable, use it for 60 days before you add a tool. One system your team opens every morning will do more for you than a better CRM they ignore.</p>

      <h2>When to add a CRM</h2>
      <ul>
        <li>Your AMS has no pipeline view, or it takes more clicks than your producers will put up with.</li>
        <li>You’re buying leads or running marketing, and you can’t say which source produced which bound policy.</li>
        <li>You have more than one producer and no shared view of who is working which account.</li>
        <li>Renewals get started when the client calls you.</li>
      </ul>

      <h2>The cost of running two systems</h2>
      <p>Someone has to move information between them. A few CRMs sync with certain AMS products. Many, ours included, work from an export. HarborIQ runs alongside your AMS and imports clients and expiration dates from a CSV file out of Applied Epic, EZLynx, HawkSoft, NowCerts or AMS360. It doesn’t sync automatically, and the AMS stays your system of record. For a five-person agency, a monthly export is usually manageable. A forty-person agency that wants live two-way data should make integration the first question it asks each CRM vendor, and get the answer in writing.</p>

      <Cta article="crm-vs-ams-insurance-agency" placement="article-03-mid" />

      <h2>What to do next</h2>
      <p>Run the three questions with your producers this week. If you come out needing a CRM, <Link href="/insights/best-crm-independent-insurance-agencies">our comparison of six options</Link> lists published prices and where each one fits. If the questions turn up a bigger mess than a missing tool, start with <Link href="/insights/insurance-agency-technology-assessment">an afternoon technology assessment</Link>.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://www.ezlynx.com/solutions/sales-marketing/">EZLynx, sales and marketing features</Source>
        <Source href="https://www1.appliedsystems.com/en-us/solutions/for-agents/agency-management-system/applied-epic">Applied Systems, Applied Epic capabilities</Source>
        <Source href="https://hawksoft.com/partners/">HawkSoft, partner integrations</Source>
        <Source href="https://harboriq.co/works-with">HarborIQ, what it works with</Source>
      </Sources>
    </>
  );
}
