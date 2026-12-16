import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>The most recent published benchmark I can find puts technology spending at high-performing insurance agencies at about 3% to 3.6% of net revenue. Treat that as a reference point. The more useful number is your own: what you pay today, what each product does for you and which of those products overlap. Most agencies can find that out in an afternoon.</p>

      <h2>What the benchmark says</h2>
      <p>The Big “I” and Reagan Consulting publish the Best Practices Study, which tracks the finances of high-performing independent agencies. In September 2026, Ohio Insurance Agents, a state agents’ association, summarized the 2026 update this way: Best Practices agencies across all revenue groups spend, on average, between 3% and 3.6% of net revenue on technology.</p>
      <p>Two cautions. I’m quoting the association’s summary, because the study itself is sold and I haven’t read its tables. And these are agencies selected for strong results, so the figure describes what the best-run agencies spend. It tells you nothing about what the average agency spends, or what yours should.</p>
      <p>For a longer view, Independent Agent magazine asked the same question in 2017. A technology consultant quoted there suggested budgeting 2% to 4% of revenue a year and said agencies had historically invested less than 1%. That’s one person’s opinion from 2017, and it lands in the same range.</p>

      <h2>Why a percentage only gets you so far</h2>
      <p>Two agencies can each spend 3% and get very different results. One runs a single connected set of tools that the team uses fully. The other pays for three products that each send email, a comparative rater nobody opens and seats for people who left last year. The percentage is the same. The value isn’t.</p>
      <p>So start with what you spend now, line by line.</p>

      <h2>Find your number</h2>
      <p>Ask whoever pays the bills for twelve months of charges and fill in this table. Include annual renewals, which are easy to miss.</p>
      <Table caption="A worksheet for an agency’s yearly technology cost">
        <thead><tr><th>Category</th><th>What belongs in it</th><th>Yearly cost</th><th>Who uses it</th></tr></thead>
        <tbody>
          <tr><th>Agency management system</th><td>Licenses, add-on modules, support plan</td><td></td><td></td></tr>
          <tr><th>Rating and quoting</th><td>Comparative rater, carrier tools you pay for</td><td></td><td></td></tr>
          <tr><th>CRM and marketing</th><td>CRM, email marketing, texting, review tools</td><td></td><td></td></tr>
          <tr><th>Website</th><td>Hosting, platform fee, domain, updates</td><td></td><td></td></tr>
          <tr><th>Phones</th><td>Phone system, call recording, e-fax</td><td></td><td></td></tr>
          <tr><th>Office software</th><td>Email, documents, e-signature, storage, AI assistants</td><td></td><td></td></tr>
          <tr><th>Security and IT support</th><td>Managed IT, backups, password manager, cyber tools</td><td></td><td></td></tr>
          <tr><th>Hardware</th><td>Computers, monitors, scanners, spread over their useful life</td><td></td><td></td></tr>
        </tbody>
      </Table>
      <p>Add the yearly cost column and divide by your net revenue. Now you have your percentage, and a list of everything behind it.</p>

      <h2>What to look for in the list</h2>
      <ul>
        <li><strong>Two products doing one job.</strong> Email marketing inside the AMS, inside the CRM and in a separate tool is common. Pick one.</li>
        <li><strong>Seats with no person.</strong> Count licenses against current staff.</li>
        <li><strong>Empty “who uses it” cells.</strong> If nobody can name a user, find out why before the next renewal.</li>
        <li><strong>Features you pay for and haven’t switched on.</strong> I covered this in <Link href="/insights/modernize-agency-technology-without-replacing">how to modernize agency technology without replacing everything</Link>.</li>
        <li><strong>Work done by hand between two systems.</strong> That cost sits in payroll, where this table can’t see it. The <Link href="/insights/hire-csr-or-automate-insurance-agency">two-week tally</Link> finds it.</li>
      </ul>

      <Review>Justin, the 3% to 3.6% figure is secondhand: it comes from an Ohio Insurance Agents blog post summarizing the 2026 Best Practices Study Update, and I couldn’t read the study itself. The article says so. If you have access to the study, check the figure and I’ll cite it directly. The 2017 figures are from Independent Agent magazine and are labeled as old. The worksheet categories are mine.</Review>

      <Cta article="insurance-agency-technology-budget" placement="article-31-mid" />

      <h2>When spending more is right</h2>
      <p>If your percentage is well under the benchmark and your team re-types data, misses follow-ups or can’t tell you what’s renewing next month, you’re probably paying for it in payroll and lost accounts. Spending more on the right connection or tool can lower your total cost.</p>
      <h2>When spending less is right</h2>
      <p>If your percentage is at or above the benchmark and the list shows overlap, cancel before you buy. Agencies that add a product to fix a problem caused by too many products end up with one more login and the same problem.</p>

      <h2>What to do this week</h2>
      <p>Fill in the yearly cost column only. Skip the analysis for now. Seeing the total on one page, next to your revenue, usually tells an owner what the next question is. The full set of tools an agency needs, and the order to add them in, is in <Link href="/insights/insurance-agency-technology-stack">the insurance agency technology stack</Link>.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://ohioinsuranceagents.com/blog/2026/how-are-the-best-agencies-approaching-growth-hiring-and-technology/">Ohio Insurance Agents, summary of the 2026 Best Practices Study Update</Source>
        <Source href="https://www.independentagent.com/bestpractices">Big “I”, Best Practices Study</Source>
        <Source href="https://www.iamagazine.com/?p=2961">Independent Agent magazine, agency technology budgets (2017)</Source>
      </Sources>
    </>
  );
}
