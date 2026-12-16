import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Fix the setup first, unless the problem is one your agency management system (AMS) can’t solve at any setting. Most complaints we hear about an AMS turn out to be about how it was configured, how the team was trained or what it was never connected to. Those can be fixed in weeks. A switch takes months of attention and puts your data at risk on the way across.</p>
      <p>So the question to answer before you take a single demo is which kind of problem you have.</p>

      <h2>Sort the complaints into three piles</h2>
      <p>Ask everyone who uses the system to write down what frustrates them. Then put each complaint in one of three piles.</p>
      <Table caption="Three kinds of AMS complaint">
        <thead><tr><th>Pile</th><th>What it sounds like</th><th>What fixes it</th></tr></thead>
        <tbody>
          <tr><th>Setup and training</th><td>“I didn’t know it could do that.” “We each enter it a different way.” “The reports are wrong.”</td><td>Standard procedures, a few hours of training, cleaned-up data</td></tr>
          <tr><th>Missing connection</th><td>“I type the same client into three places.” “Leads from the website never reach it.”</td><td>An integration, an import routine or a second tool beside the AMS</td></tr>
          <tr><th>The system itself</th><td>“It can’t handle commercial lines the way we write them.” “The vendor stopped developing it.” “We can’t get our own data out.”</td><td>A switch</td></tr>
        </tbody>
      </Table>
      <p>Count the piles. If most of the list sits in the first two, you have a setup project. If the third pile holds the complaints that cost you accounts or staff, keep reading.</p>

      <h2>Five reasons that justify a switch</h2>
      <ul>
        <li><strong>Your book has changed.</strong> You started in personal lines and now write mostly commercial, or the reverse, and the system was built for the book you used to have.</li>
        <li><strong>The vendor has stopped investing.</strong> No meaningful releases, support that takes days, a product the company is steering customers away from.</li>
        <li><strong>You can’t get your data out.</strong> If a full export is slow, costly or incomplete, that gets worse every year you stay.</li>
        <li><strong>The integrations you need don’t exist.</strong> Your rater, your carriers’ downloads or your accounting system has no supported connection and none is planned.</li>
        <li><strong>The total cost has moved.</strong> Renewal pricing, per-user fees and add-on modules now cost more than a comparable system would, after you include the cost of moving.</li>
      </ul>
      <p>“It feels old” is missing from that list on purpose. An interface that looks dated and works correctly is costing you very little.</p>

      <h2>Run a 30-day fix before you decide</h2>
      <p>Give the current system one honest month. It costs almost nothing, and it produces evidence either way.</p>
      <ol>
        <li><strong>Week one.</strong> Pick the three complaints that waste the most time. Call the vendor’s support line about each and ask how the system is meant to handle it. Write down the answer and how long it took to get.</li>
        <li><strong>Week two.</strong> Agree on one way to enter a new client, a policy change and a renewal. Put it on a single page.</li>
        <li><strong>Week three.</strong> Have everyone follow that page. Fix the worst data problem you found, such as duplicate clients or missing expiration dates.</li>
        <li><strong>Week four.</strong> Ask the same people to rewrite their complaint lists.</li>
      </ol>
      <p>If the lists got shorter, keep going. If the same system-level complaints are still at the top, you now have a written record of what the next system has to do, which is the best demo script you could bring to a vendor.</p>
      <Review>Justin, the 30-day plan and the five reasons are my structure, drawn from the strategy doc’s outline for this topic (“switching threshold and a 30-day trial plan”). Change any of it that doesn’t match how you’d advise an agency.</Review>

      <Cta article="switch-ams-or-fix-current-setup" placement="article-40-mid" />

      <h2>What a switch costs beyond the invoice</h2>
      <p>Vendors quote the subscription and the conversion fee. The larger cost is your team’s time: cleaning data before it moves, checking it after, learning new screens and running two systems for a while. Notes, attachments and activity history are the items most likely to arrive incomplete. We cover the timelines vendors publish and what to check in <Link href="/insights/ams-migration-timeline-data">how long an AMS migration takes</Link>.</p>
      <p>If you do switch, you don’t have to run the project yourself. We handle the comparison, the data move and the setup for agencies so the owner can keep selling. The side-by-side of three common systems is in <Link href="/insights/hawksoft-vs-ezlynx-vs-applied-epic">HawkSoft vs. EZLynx vs. Applied Epic</Link>.</p>

      <h2>What to do this week</h2>
      <p>Send one question to everyone who touches the AMS: “What are the three things about our system that waste the most of your time?” Sort the answers into the three piles. That single exercise usually settles whether you’re shopping or fixing.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://www.independentagent.com/7-steps-to-better-tech-decisions/">Big “I” Agents Council for Technology, 7 steps to better agency technology decisions</Source>
        <Source href="https://www.vertafore.com/resources/blog/what-know-when-switching-your-software">Vertafore, what to know when switching your software (2023)</Source>
      </Sources>
    </>
  );
}
