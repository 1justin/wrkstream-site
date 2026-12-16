import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Every Monday, an insurance agency owner should look at five things: renewals coming due, new business in progress, follow-ups that are overdue, accounts at risk and what each producer and CSR is carrying. The whole review should take about fifteen minutes. If it takes an hour, the information is spread across too many places, and fixing that is worth more than any single week’s review.</p>

      <h2>Why Monday, and why the owner</h2>
      <p>Most agencies have the data. It sits in the agency management system (AMS), in a producer’s spreadsheet and in a few inboxes. What’s often missing is one person looking at all of it on a regular day and asking who owns each item. When the owner does that every week, small problems get caught while they’re still small: a renewal nobody has called, a quote that went out and was never followed up, a producer with twice the open work of anyone else.</p>

      <h2>The five things to look at</h2>
      <Table caption="A fifteen-minute Monday review">
        <thead><tr><th>Look at</th><th>The question</th><th>What to do about it</th></tr></thead>
        <tbody>
          <tr><th>Renewals due in the next 30 to 45 days</th><td>Does each one have an owner and a next step with a date?</td><td>Assign the ones that don’t, today</td></tr>
          <tr><th>New business in progress</th><td>What moved since last Monday, and what didn’t?</td><td>Ask about anything that has sat in the same stage for two weeks</td></tr>
          <tr><th>Overdue follow-ups</th><td>Which promised calls or emails are past their date?</td><td>Have the owner do them or reassign them</td></tr>
          <tr><th>Accounts at risk</th><td>Which clients had a rate increase, a claim or a complaint this month?</td><td>Decide who calls them before they call someone else</td></tr>
          <tr><th>Workload by person</th><td>Is anyone carrying far more open items than the rest?</td><td>Move work before something gets dropped</td></tr>
        </tbody>
      </Table>

      <h2>How to read each one</h2>
      <p><strong>Renewals.</strong> Count how many are due in the window and how many have no owner or no next step. The second number is the one to drive to zero. How to set that list up is in <Link href="/insights/insurance-renewal-follow-up-tracking">how to track renewals and follow-ups</Link>.</p>
      <p><strong>New business.</strong> You’re looking for movement. A prospect that has been “quoting” for three weeks is either waiting on a carrier, waiting on the client or forgotten. Each of those needs a different action, and only the producer can tell you which it is.</p>
      <p><strong>Overdue follow-ups.</strong> This is the shortest list and the most useful one. Every item on it is a promise somebody at your agency made and hasn’t kept yet.</p>
      <p><strong>Accounts at risk.</strong> No report produces this list for you. Ask your service team each week which clients were unhappy, and write the names down. A call from the owner after a hard claim or a large increase costs ten minutes.</p>
      <p><strong>Workload.</strong> Compare open items per person. The purpose is to rebalance work, so say that out loud to the team. People stop logging honestly when they think the count is a scorecard.</p>

      <Review>Justin, the five items and the fifteen-minute target are mine, built from the strategy doc’s “owner’s weekly review” topic. The 30-to-45-day renewal window matches the two views HarborIQ’s pages show. The two-week and three-week examples are illustrations. Swap in the numbers you’d use with a client.</Review>

      <Cta article="insurance-agency-owner-weekly-review" placement="article-33-mid" />

      <h2>Where the numbers come from</h2>
      <p>You have three places to pull this from, and many agencies use a mix.</p>
      <p><strong>Your AMS.</strong> It holds the policies and expiration dates, so it can produce the renewal list. Ask your vendor which built-in report shows renewals by producer with a next activity, and save it so you can run it in one click.</p>
      <p><strong>A shared spreadsheet.</strong> It works for a small team if one person keeps it current and everyone else uses it. It will not remind anyone of anything.</p>
      <p><strong>A CRM beside the AMS.</strong> We build one, called HarborIQ. Its free CRM lists renewals with an owner and a days-out count and has views for the next 30 and the next 45 days. The pipeline has three stages, prospect, quoting and bound, and each follow-up carries a person and a due date. That covers the first three rows of the table on one screen each. The free CRM doesn’t include reports, so workload by person is something you read from the lists, and accounts at risk still come from asking your team. HarborIQ also doesn’t sync with your AMS automatically. You import a CSV export on a schedule, and the review is only as current as the last import.</p>

      <h2>What to do this week</h2>
      <p>Put fifteen minutes on your calendar for Monday at a time before the phones get busy. Run the review with whatever you have, even if that means three tabs and a legal pad. Note which of the five took longest to find. That’s the first thing to fix.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://harboriq.co/free">HarborIQ, free CRM</Source>
        <Source href="https://harboriq.co/works-with">HarborIQ, what it works with</Source>
        <Source href="https://harboriq.co/pricing">HarborIQ, pricing</Source>
      </Sources>
    </>
  );
}
