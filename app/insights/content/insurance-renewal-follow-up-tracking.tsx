import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Track insurance renewals in one shared list built from policy expiration dates, where every renewal has a named owner and a next step with a due date. Follow-ups work the same way: each one belongs to a person, has a date and sits on the client’s record where the rest of the team can see it.</p>
      <p>That sounds obvious. The trouble is that in most agencies the dates are in the agency management system (AMS), the owner is in someone’s head and the next step is on a sticky note.</p>

      <h2>How a renewal gets missed</h2>
      <p>Here is a made-up example of how it usually goes. A producer writes a commercial account in March. In January the customer service representative (CSR) who handled it moves to a different desk. The AMS still shows the expiration date, but nobody is assigned to look at it. The carrier’s renewal offer arrives by email to the CSR’s old folder. The client hears nothing until two weeks before expiration, calls another agent to check and moves.</p>
      <p>The software did its job in that story, because the date was recorded. The renewal had no owner and nothing prompted anyone to look.</p>

      <h2>What every renewal needs</h2>
      <Table caption="The five fields that keep a renewal from being missed">
        <thead><tr><th>Field</th><th>Why it matters</th></tr></thead>
        <tbody>
          <tr><th>Expiration date</th><td>The clock everything else counts back from</td></tr>
          <tr><th>Owner</th><td>One named person. When someone changes desks, their renewals are reassigned that day.</td></tr>
          <tr><th>Days out</th><td>A count that sorts the list, so the nearest dates are always on top</td></tr>
          <tr><th>Next step and due date</th><td>“Request loss runs by the 5th” is a step. “Work on renewal” is a hope.</td></tr>
          <tr><th>Last contact</th><td>When someone last spoke with the client, and about what</td></tr>
        </tbody>
      </Table>

      <h2>A simple calendar to work from</h2>
      <p>Lead times vary by line and by account size, so treat this as a starting point and adjust it to your book.</p>
      <ul>
        <li><strong>About 90 days out, commercial accounts.</strong> Confirm the owner, review the account and ask the client what’s changed in the business.</li>
        <li><strong>About 60 days out.</strong> Gather updated information and decide whether to remarket.</li>
        <li><strong>About 30 days out.</strong> Present the renewal or the alternatives and get a decision.</li>
        <li><strong>The week of.</strong> Confirm it’s bound and tell the client so.</li>
        <li><strong>The week after.</strong> Log what happened and set next year’s owner.</li>
      </ul>
      <Review>Justin, the 90/60/30 calendar is a common convention I’ve offered as a starting point, with no source behind it. HarborIQ’s own pages show “Next 30 days” and “Next 45 days” views and don’t describe 90/60/30 reminders, so I’ve kept the calendar separate from what the product does. Change the windows to match what you recommend.</Review>

      <h2>Follow-ups are the same problem at a smaller size</h2>
      <p>A follow-up is a promise with a date. “I’ll get back to you Thursday” has to live somewhere other than memory. Three rules cover most of it:</p>
      <ol>
        <li>Every follow-up has one owner and one due date.</li>
        <li>It’s recorded on the client or prospect, where a colleague covering the desk can find it.</li>
        <li>Someone looks at the overdue list every morning.</li>
      </ol>

      <Cta article="insurance-renewal-follow-up-tracking" placement="article-16-mid" />

      <h2>Where to keep the list</h2>
      <p><strong>Your AMS.</strong> If it has renewal reports and task assignment and your team uses them, start there. It already holds the dates.</p>
      <p><strong>A spreadsheet.</strong> Workable for a small book if one person maintains it. It breaks when two people edit different copies.</p>
      <p><strong>A CRM beside the AMS.</strong> This is where we built HarborIQ. Its CRM is free for the whole agency, and it turns every policy with a date into a renewal with an owner and a days-out count. Follow-ups carry a person and a due date and sit on the client record. You bring clients and expiration dates in from a CSV export out of Applied Epic, EZLynx, HawkSoft, NowCerts, AMS360 or a spreadsheet. It doesn’t sync with your AMS automatically, so you re-import on a schedule, and the free CRM doesn’t include reports.</p>
      <p>Whether you need that second tool at all is the subject of <Link href="/insights/crm-vs-ams-insurance-agency">CRM vs. AMS</Link>.</p>

      <h2>What to do this week</h2>
      <p>Run a report of every policy expiring in the next 60 days. Beside each one, write a name. If you can’t fill in the name for more than a few, you’ve found the gap, and it takes an afternoon to close.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://harboriq.co/free">HarborIQ, free CRM</Source>
        <Source href="https://harboriq.co/works-with">HarborIQ, what it works with</Source>
        <Source href="https://harboriq.co/pricing">HarborIQ, pricing</Source>
      </Sources>
    </>
  );
}
