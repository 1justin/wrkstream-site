import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Published estimates for switching an agency management system (AMS) run from a few weeks to a year, depending on who you ask and which system you’re moving to. Moving the data is the shortest part of that. Notes, attachments, activity history and accounting are what most often arrive incomplete, so those are what to check before you sign and again before you cancel the old system.</p>

      <h2>Published timelines</h2>
      <Table caption="Published timelines for changing an AMS">
        <thead><tr><th>Source</th><th>What it says</th></tr></thead>
        <tbody>
          <tr><th>EZLynx</th><td>“Most teams are up and running within a few weeks (depending on scope).”</td></tr>
          <tr><th>HawkSoft</th><td>Average implementation of four to six weeks, with go-live within 24 hours of the final data upload, weekends excluded.</td></tr>
          <tr><th>Vertafore</th><td>A 2023 company blog post puts the average at “about 3 months.”</td></tr>
          <tr><th>Kite Technology Group, a consultancy</th><td>A 2021 guide to Applied Epic conversions says to plan on “about 6-12 months,” and less with a dedicated internal team.</td></tr>
        </tbody>
      </Table>
      <p>Applied Systems doesn’t publish a timeline or a conversion price for Epic. Ask for both in writing.</p>

      <h2>Why the range is so wide</h2>
      <p>Those numbers count different things. A full implementation includes configuring the system, training every person, reconnecting carrier downloads, setting up accounting and running the old and new systems side by side. Each of those waits on someone’s calendar.</p>
      <p>The data move is a smaller job inside that. Someone exports your clients, policies, notes and files, maps each field to its place in the new system, loads a trial copy, checks it and loads the final copy. For a small agency, that’s days of work for a person who does it regularly. It stretches into months when it sits in a vendor’s queue or on the desk of an office manager who is doing it for the first time on top of a full job.</p>
      <Review>Justin, “days of work” is your claim from this morning and it’s a promise about our own service. Confirm it for a small agency’s data, and tell me the agency size where it stops being true so I can add the limit.</Review>

      <h2>What usually converts, and what to check</h2>
      <p>HawkSoft publishes the clearest description, so I’ll use it as the example. Its conversions brochure says every conversion includes basic client information, log notes, attachments and basic policy information such as effective date, expiration date and current premium. Higher tiers add policy details, certificates of insurance and ACORD forms, and the brochure notes that this varies by the system you’re leaving. Accounting data is an optional service. A conversion specialist prepares a worksheet listing what can’t be converted.</p>
      <p>Ask whichever vendor you choose for that same worksheet before you sign. EZLynx, Applied Epic and AMS360 don’t publish a list of what converts, so the answer has to come from your sales contact, in writing.</p>
      <p>Then check these yourself in the trial load:</p>
      <ul>
        <li><strong>Notes and activity history.</strong> Open ten long-standing accounts and compare the note count in both systems. This history is your record of who said what, and you’ll want it if a claim is ever disputed.</li>
        <li><strong>Attachments.</strong> Confirm that signed applications, dec pages and emails came across attached to the right client. HawkSoft’s own data ownership paper says attachments aren’t included in its standard export because of size and are provided on request. Expect something similar from any system you’re leaving.</li>
        <li><strong>Policy detail.</strong> Check coverages, limits and drivers or locations on a sample, beyond dates and premium.</li>
        <li><strong>Open items.</strong> Kite Technology’s guide recommends closing open activities, binders and claims and merging duplicate codes before conversion. Anything left open is something to track by hand.</li>
        <li><strong>Accounting.</strong> Decide whether you’re converting history or starting clean on a date, and tell your accountant which.</li>
      </ul>

      <h2>Read your current contract’s exit terms</h2>
      <p>The Big “I” Agents Council for Technology advises agencies to confirm the cost and process of data conversion and to review exit terms, including notice periods, fees and how you extract your data, before signing with any vendor. That advice applies in reverse to the contract you’re ending.</p>
      <p>HawkSoft’s customer agreement is a useful benchmark. It runs month to month unless your proposal says otherwise. A final backup is available after termination at no additional cost if the account is paid up. HawkSoft may delete client data 30 days after termination. So even with friendly terms, there’s a clock. Get the final backup, open it and confirm it’s complete before the window closes.</p>

      <h2>Hand it to someone who does this regularly</h2>
      <p>You’ll switch systems once or twice in a career. Running the move yourself means learning a job you won’t do again, during the months you’re also learning new software. I’d outsource it, to us or to someone like us, and keep your attention on clients.</p>
      <p>Whoever runs it should give you:</p>
      <ol>
        <li>An inventory of what’s in the old system, with counts: clients, policies, notes, attachments.</li>
        <li>A written list of what won’t convert, before you commit.</li>
        <li>A trial load you can open, and a reconciliation of those counts.</li>
        <li>A cutover date outside your heaviest renewal month, and a date the old system becomes read-only.</li>
        <li>A copy of the final backup, stored somewhere you control.</li>
      </ol>

      <Cta article="ams-migration-timeline-data" placement="article-58-mid" />

      <h2>Before you decide to move at all</h2>
      <p>A migration is worth it when the new system fixes something you’ve measured. If you haven’t run the comparison yet, start with <Link href="/insights/hawksoft-vs-ezlynx-vs-applied-epic">our test of HawkSoft, EZLynx and Applied Epic</Link>, and with <Link href="/insights/modernize-agency-technology-without-replacing">the case for connecting what you have first</Link>.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://www.ezlynx.com/why-ezlynx/onboarding-support">EZLynx, onboarding and support</Source>
        <Source href="https://www.hawksoft.com/marketing/brochures/hawksoft-conversions.pdf">HawkSoft, conversions brochure</Source>
        <Source href="https://go.hawksoft.com/hubfs/Data%20Ownership%20White%20Paper.pdf">HawkSoft, data ownership white paper</Source>
        <Source href="https://www.hawksoft.com/terms/agreement/">HawkSoft, customer agreement</Source>
        <Source href="https://www.vertafore.com/resources/blog/what-know-when-switching-your-software">Vertafore, what to know when switching your software (2023)</Source>
        <Source href="https://www.kitetechgroup.com/wp-content/uploads/2021/03/Preparing-for-your-Applied-Epic-Conversion-3.pdf">Kite Technology Group, preparing for your Applied Epic conversion (2021)</Source>
        <Source href="https://www.independentagent.com/7-steps-to-better-tech-decisions/">Big “I” Agents Council for Technology, 7 steps to better agency technology decisions</Source>
      </Sources>
    </>
  );
}
