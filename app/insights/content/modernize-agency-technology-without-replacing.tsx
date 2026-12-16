import Link from 'next/link';
import { Cta, Review, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Before you buy a new system, get the ones you have talking to each other and cancel the two nobody opens. Sort every piece of software into keep, connect or replace, and replace the fewest you can.</p>
      <p>Replacing a system is the most expensive change you can make. It costs money, and it costs your team months of being slower than they were. So make it the last option you consider.</p>

      <h2>Start with a list and a week of watching</h2>
      <p>Write down everything the agency pays for, what it costs each month and who uses it. <Link href="/insights/insurance-agency-technology-assessment">Our guide to a technology assessment</Link> has the inventory table.</p>
      <p>Then follow three pieces of work from start to finish: a new lead, a renewal and a certificate request. Count how many times someone types the same information into a second system. Those retyping points are where your money is going.</p>

      <h2>Sort each system</h2>
      <Table caption="Keep, connect or replace">
        <thead><tr><th>Question</th><th>Keep</th><th>Connect</th><th>Replace</th></tr></thead>
        <tbody>
          <tr><th>Does the team open it every day?</th><td>Yes</td><td>Yes, and they retype from it into something else</td><td>No, or only because they’re told to</td></tr>
          <tr><th>Can you get your data out?</th><td>Yes, in a format you can use</td><td>Yes</td><td>No, or only for a fee</td></tr>
          <tr><th>Does it connect to your other systems?</th><td>It doesn’t need to</td><td>It could, and nobody has set it up</td><td>It can’t, and the vendor has no plan to</td></tr>
          <tr><th>Is the vendor still improving it?</th><td>Yes</td><td>Yes</td><td>The last real update was years ago</td></tr>
          <tr><th>Do two systems do the same job?</th><td>No</td><td>No</td><td>Yes. Keep the one people use.</td></tr>
        </tbody>
      </Table>

      <h2>Keep more than you expect to</h2>
      <p>A system your staff know well is worth a lot, even if it looks dated. Speed comes from habit. If the AMS does its job, the data comes out cleanly and the team is fast in it, leave it alone and spend your effort around it.</p>
      <p>Before you decide a system is the problem, check whether it’s a training problem. Ask the vendor for an hour with someone who knows the product, and bring your three slowest tasks. A feature you’re already paying for sometimes fixes it.</p>

      <h2>Connect before you replace</h2>
      <p>Most of the gain is here. Typical connections for an agency:</p>
      <ul>
        <li>Website forms that create a lead in the CRM or AMS, with an owner and a due time, so nothing waits in a shared inbox.</li>
        <li>Renewal dates from the AMS feeding a follow-up list 90, 60 and 30 days out.</li>
        <li>E-signature that files the signed document back to the client record.</li>
        <li>Phone and text logs attached to the account, so the next person can see what was said.</li>
      </ul>
      <p>Some of these are a setting the vendor already offers. Some need a tool like Zapier or a small custom integration. Each connection should have a named owner and a way to tell when it stops working, because a silent failure is worse than no automation.</p>

      <h2>Replace when the answer is clearly yes</h2>
      <p>Replace a system when it can’t give you your data, can’t connect to anything, or the people who have to use it have stopped. Then run the replacement the way you’d run any big purchase: the same test jobs in each candidate, references from agencies your size and a migration plan before you sign. <Link href="/insights/hawksoft-vs-ezlynx-vs-applied-epic">Our AMS comparison</Link> shows how to run those tests.</p>
      <p>Be careful with “AI-powered” as a reason to switch. Ask the vendor to show the feature doing one of your real tasks. A chat box added to a fifteen-year-old system is still the fifteen-year-old system.</p>

      <h2>Put it on a calendar</h2>
      <ol>
        <li><strong>First month.</strong> Cancel what nobody uses. Fix the worst retyping point.</li>
        <li><strong>Months two and three.</strong> Build the two connections that save the most time. Check them weekly.</li>
        <li><strong>Months four to six.</strong> Decide on any replacement, with the test results in hand.</li>
        <li><strong>After that.</strong> Review the list twice a year.</li>
      </ol>
      <Review>Justin, the month-by-month plan is my suggestion for pacing. Adjust it to how you actually run these for clients, or replace it with a real (anonymized) example.</Review>

      <Cta article="modernize-agency-technology-without-replacing" placement="article-10-mid" />

      <h2>What to do this week</h2>
      <p>Print the list of what you pay for. Put a K, C or R next to each line with the person who uses it most. You’ll agree on most of them in twenty minutes, and the two or three you argue about are where an outside opinion helps.</p>
    </>
  );
}
