import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>A solo agency needs about six things: an agency management system, a rater, e-signature, a business phone line that can text, a website with a working form, and secure email with file storage. A CRM, reporting and automation earn their place as you add people. Buy for the size you are and the size you’ll be in eighteen months.</p>

      <h2>What agencies actually run</h2>
      <p>Catalyit’s 2023 Tech Stack Survey, run with Big “I” state associations across 469 agencies, found that 95% used an agency management system, 80% used e-signature, 63% used a personal lines rating platform, 34% used text messaging and 24% used a CRM. Agencies under $500,000 in revenue averaged about six tools. Agencies over $5 million averaged nearly twelve.</p>
      <p>Catalyit’s 2026 report says the basics are now widely adopted and that the gap has moved to execution: duplicate entry, workflows run from email and systems that are paid for and underused. In the Big “I” Agents Council for Technology’s 2026 survey, 16% of respondents named too many disconnected systems as their top technology challenge, level with lack of automation.</p>
      <p>So the question for most agencies is which of the tools they own are connected and used.</p>

      <Table caption="A minimum stack by agency size">
        <thead><tr><th>Need</th><th>Solo or two people</th><th>Three to eight</th><th>Nine or more</th></tr></thead>
        <tbody>
          <tr><th>Agency management system</th><td>Yes</td><td>Yes</td><td>Yes, with roles and permissions</td></tr>
          <tr><th>Comparative rater</th><td>Yes, for personal lines</td><td>Yes. Add commercial if you write it.</td><td>Yes, connected to the AMS</td></tr>
          <tr><th>E-signature</th><td>Yes</td><td>Yes, filing back to the client record</td><td>Yes</td></tr>
          <tr><th>Phone and text</th><td>A business line that texts</td><td>Shared lines, with texts logged to the account</td><td>Call routing and reporting</td></tr>
          <tr><th>Website and forms</th><td>A simple site with one tested form</td><td>Forms that create a lead with an owner</td><td>Tracking by source</td></tr>
          <tr><th>Pipeline or CRM</th><td>A list of prospects and expiration dates</td><td>A shared pipeline everyone can see</td><td>A CRM with reporting by producer</td></tr>
          <tr><th>Email and files</th><td>Business email with two-step sign-in</td><td>Shared storage with access by role</td><td>The same, with someone accountable for it</td></tr>
          <tr><th>Carrier information</th><td>Bookmarks and a contact list</td><td>A shared directory of contacts, portals and appetite notes</td><td>A maintained appetite record with owners</td></tr>
          <tr><th>Reporting</th><td>What the AMS gives you</td><td>A Monday review of pipeline and renewals</td><td>Dashboards by producer and line</td></tr>
          <tr><th>Automation</th><td>Skip it</td><td>Renewal reminders, lead routing</td><td>Onboarding, certificates, review requests</td></tr>
        </tbody>
      </Table>

      <h2>Solo or two people</h2>
      <p>Keep it small. Your AMS, a rater and e-signature handle the work. A spreadsheet or a free CRM holds your prospects and X-dates. The mistake at this size is buying the stack of a ten-person agency and spending your evenings configuring it.</p>
      <p>Turn on two-step sign-in for email and every carrier portal, and use a password manager. A solo agency holds the same kind of client data a large one does.</p>

      <h2>Three to eight people</h2>
      <p>Here the problem becomes shared visibility. Who’s working that prospect? Did anyone call back the web lead? Which renewals are due in 60 days? This is where a shared pipeline starts paying for itself, and where texts and calls need to be logged against the account so the next person can see them.</p>
      <p>It’s also where duplicate entry creeps in. Before adding a tool, check whether one you already own does the job. <Link href="/insights/modernize-agency-technology-without-replacing">Our guide to keep, connect or replace</Link> walks through that decision, and <Link href="/insights/crm-vs-ams-insurance-agency">this one covers whether you need a CRM beside the AMS</Link>.</p>

      <h2>Nine or more</h2>
      <p>At this size you need permissions, reporting by producer and someone who owns the technology as part of their job. Integrations stop being optional. A two-way connection between the AMS and the CRM saves more than any single new feature would, and a failed connection can cost you leads without anyone noticing.</p>
      <p>This is also the size where a written AI policy and a named list of approved tools become necessary. <Link href="/insights/ai-insurance-agency-daily-work">Start here for AI in daily agency work</Link>.</p>

      <h2>What you can leave for later</h2>
      <ul>
        <li>A second CRM, because the first one “didn’t stick.” Find out why first.</li>
        <li>A client portal or app, unless clients are asking for one.</li>
        <li>Anything sold mainly on the phrase “AI-powered” that you haven’t seen do one of your real tasks.</li>
        <li>Custom software for something three vendors already sell.</li>
      </ul>
      <Review>Justin, the size bands (two, eight, nine-plus) and what sits in each cell are my judgment from the survey data and your recording. This table will get quoted, so adjust any cell you’d argue with. The Catalyit percentages are from 2023, via an AgentSync write-up of the survey; I’ve dated them in the text.</Review>

      <Cta article="insurance-agency-technology-stack" placement="article-05-mid" />

      <h2>What to do this week</h2>
      <p>Find your column in the table and mark each row as have, missing or have-and-unused. The unused ones come first, since you’re already paying for them. <Link href="/insights/insurance-agency-technology-assessment">A technology assessment</Link> takes the same exercise further and puts the fixes in order.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://agentsync.io/blog/industry-news/how-does-your-insurance-tech-stack-stack-up">AgentSync, summary of Catalyit’s 2023 Tech Stack Survey</Source>
        <Source href="https://www.independentagent.com/?p=50719">Big “I”, Catalyit 2026 State of Tech Report summary</Source>
        <Source href="https://www.independentagent.com/?p=45535">Big “I” Agents Council for Technology, 2026 Tech Trends Report</Source>
        <Source href="https://www.independentagent.com/Act">Big “I” Agents Council for Technology, resources</Source>
      </Sources>
    </>
  );
}
