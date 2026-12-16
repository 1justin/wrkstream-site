import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Building your own software has never been more fun. You describe what you want to an AI coding tool, and an hour later there’s a working screen with your logo on it. I get the same dopamine hit from it that you do, and I build software for a living.</p>
      <p>That first version is the easy part now. The hard part is everything after it, and my advice to most owners is short. If the software you need already exists and your revenue depends on it, buy it. Build when the tool sits beside your core business and you could live without it for a week.</p>

      <h2>Think a few moves ahead</h2>
      <p>Prompting a first version is like opening a chess game. The opening moves are well known and they go quickly. The game gets decided later, by whether you saw what each move would affect. With software, those later moves look like this.</p>
      <ul>
        <li><strong>Maintenance.</strong> Software depends on other software: a database, a login service, a payment provider, the AI model itself. Those change on their own schedule. Think of it like a car. Skip the oil changes and the engine will fail eventually, and it won’t pick a convenient day.</li>
        <li><strong>Integrations.</strong> The tool has to pass data to your accounting system, your CRM or your customers’ systems. Each connection is something that can break when the other side updates.</li>
        <li><strong>Security.</strong> If it holds customer data, you’re responsible for who can see it, how it’s backed up and what happens after a breach.</li>
        <li><strong>Data and records.</strong> Some industries require you to keep records for years after you stop using them. Ask whether your homemade system can still produce a 2027 record in 2034, and who’ll know how.</li>
      </ul>
      <p>Large organizations know what this costs. The U.S. Government Accountability Office reported in 2025 that federal agencies typically spend about 80% of their IT budgets operating and maintaining systems they already have. Your ratio will differ, but the direction holds: you pay to build once, and you pay to keep it running every year after.</p>

      <h2>The question that decides it</h2>
      <p>Things will break, so ask yourself whether you can stop the work that brings in revenue to fix your own product when that happens.</p>
      <p>A 200-person company with an engineering team can say yes. A 12-person agency or contractor where the builder is also the top salesperson can’t. If the tool is how you invoice, schedule crews or quote customers, a bad week costs you real money.</p>

      <Table caption="A quick way to sort a project">
        <thead><tr><th></th><th>Buy it</th><th>Build it</th></tr></thead>
        <tbody>
          <tr><th>Does it exist already?</th><td>Yes, and it does 80% of what you need</td><td>No, or the existing tools miss the thing that makes you different</td></tr>
          <tr><th>What happens if it’s down for a week?</th><td>You lose revenue or break a promise to a customer</td><td>It’s annoying</td></tr>
          <tr><th>Who fixes it?</th><td>The vendor’s support team</td><td>A named person with time set aside</td></tr>
          <tr><th>What data does it hold?</th><td>Customer, financial or regulated records</td><td>Internal notes, drafts, reports</td></tr>
          <tr><th>How many systems does it connect to?</th><td>Three or more</td><td>One, or none</td></tr>
        </tbody>
      </Table>

      <h2>When building is the right call</h2>
      <p>I don’t want to talk anyone out of building. Go ahead when:</p>
      <ul>
        <li>It’s complementary to your business and not the core of it. A dashboard that pulls three reports into one view, a calculator for your sales team or an internal checklist are all good first projects.</li>
        <li>Nothing on the market does it, and it’s part of why customers choose you.</li>
        <li>You’re testing an idea and you’re prepared to throw the first version away.</li>
      </ul>
      <p>That last one is how we built HarborIQ. We couldn’t find a tool that answered carrier appetite questions from an agency’s own documents, so we built one, and we now carry the maintenance, security and support work that comes with it. I wouldn’t wish that on an agency owner as a side project.</p>

      <h2>A middle path: you prototype, a partner builds</h2>
      <p>You don’t have to choose between doing all of it and none of it. The cool thing is that you can be part of the process. Prototype a feature or the look and feel yourself with an AI coding tool. That prototype tells us more than a requirements document would, because we can see what you meant.</p>
      <p>Then hand us the baton. We rebuild it on a foundation that handles logins, backups, integrations and updates, and you stay involved in how it looks and what it does next.</p>

      <Cta article="build-vs-buy-software" placement="article-M01-mid" />

      <h2>What to do this week</h2>
      <p>Write down the tool you’re tempted to build. Search for three existing products that do it and book a demo of each. If one covers most of what you need, buy it and spend your building energy on something that’s yours alone. If none do, sketch the first version and send it to us. Either way, <Link href="/insights/insurance-agency-technology-assessment">an inventory of what you already pay for</Link> is a good place to begin, because the thing you want to build is sometimes a feature you already own.</p>
      <Review>Justin, the HarborIQ paragraph is my reading of why you built it, based on harboriq.co. Rewrite it in your own words. If you have a real story of a client’s homemade tool breaking at a bad moment, it belongs under “The question that decides it.”</Review>

      <Sources checked="December 16, 2026">
        <Source href="https://www.gao.gov/products/gao-25-107795">U.S. Government Accountability Office, GAO-25-107795 (federal IT operations and maintenance spending)</Source>
        <Source href="https://harboriq.co/intelligence">HarborIQ Intelligence</Source>
      </Sources>
    </>
  );
}
