import Link from 'next/link';
import { Cta, Review, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>The first insurance agency workflows to automate are the ones that happen every day, follow the same steps each time and need no coverage judgment: intake, reminders, document requests and status updates. Leave anything that involves advice, a coverage decision or an unhappy client with a licensed person, and use software there only to prepare the work.</p>
      <p>Below are ten, in the order I’d take them. Your order may differ, and the test in the next section tells you how.</p>

      <h2>How to tell if a workflow is ready</h2>
      <p>Ask three questions about it.</p>
      <ul>
        <li><strong>Does it happen often?</strong> A task your team does twenty times a week repays the setup. One that comes up twice a year doesn’t.</li>
        <li><strong>Are the steps the same every time?</strong> If two people on your team do it differently, agree on one way first. Software will copy whatever you give it, including the confusion.</li>
        <li><strong>What happens when it goes wrong?</strong> A reminder sent a day late is an annoyance. A certificate issued with the wrong holder is an errors and omissions (E&amp;O) problem. The higher the cost of a mistake, the more a person needs to review the result before it leaves the building.</li>
      </ul>

      <h2>The ten, in order</h2>
      <Table caption="Ten workflows, what triggers each and where a person stays involved">
        <thead><tr><th>Workflow</th><th>What starts it</th><th>What the software does</th><th>Where a person stays</th></tr></thead>
        <tbody>
          <tr><th>1. Website inquiry routing</th><td>A form is submitted</td><td>Creates the prospect, assigns an owner, alerts them</td><td>Makes the call</td></tr>
          <tr><th>2. Renewal reminders</th><td>A policy reaches a set number of days before expiration</td><td>Puts the renewal on the owner’s list with a due date</td><td>Reviews the account and talks to the client</td></tr>
          <tr><th>3. Follow-up tasks after a quote</th><td>A quote is sent</td><td>Schedules the next touch so it can’t be forgotten</td><td>Has the conversation</td></tr>
          <tr><th>4. Document requests</th><td>An application is missing something</td><td>Sends the request and a reminder, and files what comes back</td><td>Checks the document is the right one</td></tr>
          <tr><th>5. New client welcome</th><td>A policy is bound</td><td>Sends the welcome message, contact details and how to get a certificate or ID card</td><td>Writes the message once and keeps it current</td></tr>
          <tr><th>6. Status updates</th><td>A request changes stage</td><td>Tells the client where their request stands</td><td>Handles anything that isn’t routine</td></tr>
          <tr><th>7. Data entry between systems</th><td>A record is created in one system</td><td>Copies it to the others, by a connection or a scheduled import</td><td>Spot-checks a sample each week</td></tr>
          <tr><th>8. Certificates of insurance</th><td>A client asks for one</td><td>Prepares it from the policy on file</td><td>A licensed person approves it before it goes out</td></tr>
          <tr><th>9. Review and referral requests</th><td>A claim closes well or a renewal completes</td><td>Sends the ask at the right moment</td><td>Decides who should never get one</td></tr>
          <tr><th>10. The owner’s weekly numbers</th><td>Monday morning</td><td>Pulls renewals due, open follow-ups and pipeline into one view</td><td>Reads it and acts</td></tr>
        </tbody>
      </Table>

      <p>The first three come first because they protect revenue you’ve already paid to attract. An inquiry nobody answered and a renewal nobody called both cost more than any amount of typing. The steps for the first one are in <Link href="/insights/website-inquiry-to-quoted-account">how to turn a website inquiry into a quoted account</Link>, and the second in <Link href="/insights/insurance-renewal-follow-up-tracking">how to track renewals and follow-ups</Link>.</p>
      <p>Certificates sit lower than their volume would suggest. They’re frequent and repetitive, which makes them tempting, and the cost of a wrong one is high. Let software prepare them and keep the approval with a licensed person.</p>

      <Review>Justin, this ranking is my judgment, following the strategy doc’s title. There’s no study behind the order and I haven’t claimed one. Reorder it to match what you’ve seen work in agencies, and cut any row you wouldn’t recommend. I’ve named no products on purpose, since what each AMS can automate differs.</Review>

      <Cta article="insurance-agency-workflows-to-automate" placement="article-19-mid" />

      <h2>What to leave alone for now</h2>
      <ul>
        <li><strong>Coverage advice.</strong> A client asking whether they’re covered needs a licensed person, and your E&amp;O carrier will say the same.</li>
        <li><strong>Remarketing decisions.</strong> Software can gather the facts for a remarket. Choosing whether and where to move an account takes judgment.</li>
        <li><strong>Claims conversations.</strong> A client in the middle of a claim wants to hear from someone they know.</li>
        <li><strong>Anything two people on your team do two different ways.</strong> Settle the process, then automate it.</li>
      </ul>

      <h2>Check what you already own</h2>
      <p>Before you buy anything, open the settings in your agency management system (AMS), your email and your phone system and look for what’s switched off. Many agencies are paying for reminders, templates and task rules they’ve never turned on. I wrote about that in <Link href="/insights/modernize-agency-technology-without-replacing">how to modernize agency technology without replacing everything</Link>.</p>
      <p>If you aren’t sure where your team’s hours go, run the two-week tally in <Link href="/insights/hire-csr-or-automate-insurance-agency">hire another CSR or automate first</Link>. It will tell you which rows of the table matter most in your agency.</p>

      <h2>What to do this week</h2>
      <p>Pick one workflow from the top three. Write its steps on one page, with the name of the person who owns each step. Then ask your AMS vendor, in writing, whether the system can do the repetitive steps today. Their answer decides whether this is a settings change or a project.</p>
    </>
  );
}
