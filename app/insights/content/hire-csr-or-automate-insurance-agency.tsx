import Link from 'next/link';
import { Cta, Review, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Before your insurance agency hires another customer service representative (CSR), spend two weeks finding out what the service team’s hours go to. If a large share is repetitive work that follows the same steps every time, automate that first and hire afterward if you still need to. If the hours go to conversations, judgment calls and exceptions, hire.</p>
      <p>Most agencies need some of both. The two weeks tell you the order.</p>

      <h2>Why the order matters</h2>
      <p>A new CSR inherits the process as it is. If your team re-types every new client into three systems, the new hire will re-type them too, and you’ve added a salary without removing the waste. Fix the process first and the person you hire spends their day on clients.</p>
      <p>The opposite mistake is as common. An owner buys automation software to avoid a hire, nobody has time to set it up and the team is as buried as before with one more login.</p>

      <h2>Step 1: Log the work for two weeks</h2>
      <p>Ask each person on the service team to keep a simple tally. A sheet of paper works. Every time they finish a task, they add a mark in one of these rows.</p>
      <Table caption="A two-week task tally for a service team">
        <thead><tr><th>Task</th><th>Same steps every time?</th><th>Needs a licensed person’s judgment?</th></tr></thead>
        <tbody>
          <tr><th>Certificate of insurance requests</th><td>Mostly</td><td>Review before sending</td></tr>
          <tr><th>Policy change requests (address, vehicle, driver)</th><td>Mostly</td><td>Sometimes</td></tr>
          <tr><th>Billing and payment questions</th><td>Often</td><td>Rarely</td></tr>
          <tr><th>Renewal preparation</th><td>Partly</td><td>Yes</td></tr>
          <tr><th>Re-entering data between systems</th><td>Yes</td><td>No</td></tr>
          <tr><th>Chasing documents and signatures</th><td>Yes</td><td>No</td></tr>
          <tr><th>Coverage questions and claims help</th><td>No</td><td>Yes</td></tr>
          <tr><th>Remarketing an account</th><td>No</td><td>Yes</td></tr>
        </tbody>
      </Table>
      <p>Beside each mark, a rough number of minutes. The tally shows where the week goes. Tell the team it has nothing to do with anyone’s performance review.</p>

      <h2>Step 2: Sort the hours</h2>
      <p>Add up the minutes in three groups.</p>
      <ul>
        <li><strong>Same steps, no judgment.</strong> Re-entry, document chasing, reminders, routine status emails. This is where automation and better connections between systems pay off.</li>
        <li><strong>Same steps, with a review.</strong> Certificates, simple endorsements. Software can prepare these and a licensed person approves them.</li>
        <li><strong>Judgment and conversation.</strong> Coverage questions, claims, remarketing, an upset client. This is what you hire for.</li>
      </ul>

      <h2>Step 3: Compare the two costs with your own numbers</h2>
      <p>I won’t give you an industry figure here, because yours is the only one that matters and you already have it.</p>
      <Table caption="A worksheet to fill in">
        <thead><tr><th></th><th>Hire a CSR</th><th>Automate first</th></tr></thead>
        <tbody>
          <tr><th>One-time cost</th><td>Recruiting, licensing, equipment, weeks of training</td><td>Setup, integration work, staff time to change the process</td></tr>
          <tr><th>Ongoing cost</th><td>Salary, benefits, payroll taxes, a software seat</td><td>Subscriptions, someone to maintain it</td></tr>
          <tr><th>Hours gained per week</th><td>A full week, after ramp-up</td><td>The hours in your first group, plus part of the second</td></tr>
          <tr><th>Time until it helps</th><td>Months</td><td>Weeks for simple fixes, longer for integrations</td></tr>
          <tr><th>What it doesn’t solve</th><td>The repetitive work is still there</td><td>Conversations and judgment still need people</td></tr>
        </tbody>
      </Table>

      <h2>How to read the result</h2>
      <p><strong>Hire now</strong> if most of the hours are judgment and conversation, if clients are waiting too long for a person or if the team is working nights to keep up. Automation can follow.</p>
      <p><strong>Automate first</strong> if the first group is large. Start with the single task that repeats most. Common first projects are connecting the website form to the pipeline so nobody re-types a lead, sending renewal and document reminders on a schedule, and preparing certificates for review.</p>
      <p><strong>Do both in sequence</strong> if you’re growing. Remove the repetitive work, then hire into a job that’s mostly clients.</p>
      <Review>Justin, the task table and the “mostly / sometimes” judgments are mine. I left out every salary and productivity figure on purpose: I had no source I could verify, and the worksheet asks readers for their own. If you have real before-and-after hours from an agency you’re allowed to cite, this article is where they’d do the most good.</Review>

      <Cta article="hire-csr-or-automate-insurance-agency" placement="article-29-mid" />

      <h2>A caution about automating a bad process</h2>
      <p>If three people do the same task three different ways, software will only make the confusion faster. Agree on one way first. That step alone often gives back hours before you buy anything. The same idea runs through <Link href="/insights/modernize-agency-technology-without-replacing">modernizing without replacing everything</Link>.</p>

      <h2>What to do this week</h2>
      <p>Hand out the tally sheet on Monday. In two weeks you’ll have a better answer than any consultant could give you from the outside, including us. If you’d like help reading it, that’s what <Link href="/insights/insurance-agency-technology-assessment">a technology assessment</Link> is for.</p>
    </>
  );
}
