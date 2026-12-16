import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Before you sign a new AMS contract, ask each vendor to demonstrate the same three jobs with a sample account. Have a producer quote a prospect, a CSR process a change and an owner pull a renewal report. Count how many times someone has to enter the same information. Then run the same test in your current system. That gives you a baseline for deciding whether a switch will pay off.</p>
      <p>I haven’t ranked these three, and I’d be wary of anyone who does without seeing your book. None of them publishes a base price, so your quote and your demo will decide it. What follows is what each vendor says about itself, what they leave out, and a scorecard to take into the room.</p>

      <h2>What each vendor says, side by side</h2>
      <Table caption="Published facts as of December 16, 2026">
        <thead><tr><th></th><th>HawkSoft</th><th>EZLynx</th><th>Applied Epic</th></tr></thead>
        <tbody>
          <tr><th>Who the vendor says it’s for</th><td>Independent agencies. No size range given.</td><td>Startup and growth-focused agencies</td><td>Established multi-line agencies, typically 10 to 500+ staff</td></tr>
          <tr><th>Owner</th><td>Independently owned since 1995</td><td>Applied Systems, since 2021</td><td>Applied Systems</td></tr>
          <tr><th>How it runs</th><td>Windows desktop app on cloud data, plus browser access for key features</td><td>Fully in the browser</td><td>In the browser</td></tr>
          <tr><th>Base price</th><td>Not published</td><td>Not published. Depends on users and products.</td><td>Not published</td></tr>
          <tr><th>Comparative rater</th><td>Through partners. Ten personal-lines raters listed.</td><td>Its own rating engine: 330+ carriers, 48 states, personal auto and home</td><td>Personal lines quoting and commercial comparative rating listed as capabilities</td></tr>
          <tr><th>Sales pipeline</th><td>Through partners such as AgencyZoom, InsuredMine and Levitate</td><td>Built in, with email campaigns and texting</td><td>Marketing campaigns listed as a capability</td></tr>
          <tr><th>Contract and data</th><td>Month to month, with 30 days’ notice. No long-term contract or early termination fee.</td><td>Not published</td><td>Not published</td></tr>
        </tbody>
      </Table>
      <p>HawkSoft is the only one of the three that puts its contract terms on its website. Applied’s own product page says smaller or single-line personal lines agencies are usually a better fit for EZLynx than for Epic, which tells you how the parent company sorts its two products.</p>

      <h2>Where I’d start, by agency</h2>
      <p>These are starting points for your shortlist. Your demo results should overrule them.</p>
      <ul>
        <li><strong>A new or small personal lines agency that lives in the rater.</strong> Put EZLynx on the list first. The rater, pipeline and client portal come from one vendor, and Applied positions it for exactly this agency.</li>
        <li><strong>A five-person agency writing personal lines and adding commercial.</strong> Demo HawkSoft and EZLynx against each other. HawkSoft’s 30-day agreement lowers the cost of being wrong. EZLynx added instant commercial quoting for GL, BOP and workers’ comp in June 2026. Ask both to show a commercial change request from start to finish.</li>
        <li><strong>An agency past ten staff with commercial and benefits.</strong> Applied Epic belongs on the list. Ask what’s in the base license and what’s licensed separately, because the product page doesn’t say.</li>
        <li><strong>A team that won’t leave Windows, or won’t use it.</strong> HawkSoft’s main application is a Windows desktop program. Mac-only offices should confirm what the browser version covers before going further.</li>
      </ul>

      <h2>The scorecard to take into each demo</h2>
      <p>Score each system, including the one you have now, from 1 to 5 on every test. Multiply by the weight and add it up for a result out of 5. Change the weights before the demos if your agency is different, and use made-up client records.</p>
      <Table caption="Six tests and what to collect">
        <thead><tr><th>Test</th><th>Evidence to collect</th><th>Weight</th></tr></thead>
        <tbody>
          <tr><th>Quote a new household with your carriers</th><td>Which of your carriers are supported, how much is retyped, where the handoffs are</td><td>25%</td></tr>
          <tr><th>Process a commercial change</th><td>Documents produced, activity history, who owns the next step</td><td>20%</td></tr>
          <tr><th>Work a renewal</th><td>How it’s assigned, how exceptions are flagged, what the report shows</td><td>15%</td></tr>
          <tr><th>Connect your CRM and website</th><td>Fields supported, direction of sync, fees, what happens when it fails</td><td>15%</td></tr>
          <tr><th>Move your existing data</th><td>A sample export with attachments and history, and how it’s reconciled</td><td>15%</td></tr>
          <tr><th>Compare total cost</th><td>A written quote including training, migration, add-ons and the months you’ll pay for two systems</td><td>10%</td></tr>
        </tbody>
      </Table>
      <p>If a vendor can’t show you something, mark it unverified and hold off on the total until they do. A missing must-have rules a system out whatever it scored elsewhere.</p>

      <Cta article="hawksoft-vs-ezlynx-vs-applied-epic" placement="article-01-mid" />

      <h2>Hand the switch to someone else</h2>
      <p>Choosing the system is your decision. Moving fifteen years of client records into it is a project, and most owners will do it once or twice in a career. Your time is better spent on the agency, so this is the part I’d outsource, to us or to someone like us.</p>
      <p>The vendors sell conversion as a service on their own calendar. EZLynx says data import support comes with a purchased data service and sells one-on-one training separately. A 2026 Applied Epic quote that an agency shared with us listed about $25,000 for onboarding, plus a setup fee for every user, and put the timeline at three to four months.</p>
      <p>For a small agency, that’s too much money and too much time. What has to move is a set of exports: clients, policies, notes, attachments and activity history. Mapping those fields, loading them and checking the counts is days of work for someone who does it regularly. Carrier downloads and staff training add calendar time on top, and nobody can skip those.</p>
      <Review>Justin, three things here need your sign-off before this goes live. The $25,000 onboarding and per-user setup figures come from the Applied Epic battle card in Notion, and I’ve left the agency unnamed. Confirm you’re free to publish numbers from that quote. The “three to four months” is from what you told me, and I couldn’t find it written down. And “days of work” is a promise about our own service, so make sure it’s one you want in print.</Review>
      <p>Here’s what we take off your plate:</p>
      <ul>
        <li><strong>Getting your data out.</strong> We pull the exports from your current system and take an inventory, including attachments, notes and activity history. Those are what you’ll need in an E&amp;O claim. HawkSoft says customers can export their data at any time and get a final backup at no additional cost. Ask your current vendor the same question in writing.</li>
        <li><strong>A trial load.</strong> We load a copy into the new system first and reconcile it against the old one: client counts, policy counts, a sample of accounts checked by hand.</li>
        <li><strong>The cutover.</strong> We schedule the final move outside your busiest renewal month and agree a date when the old system becomes read-only.</li>
        <li><strong>Reconnecting everything else.</strong> Your website forms, CRM, rater and email all pointed at the old system.</li>
        <li><strong>Training.</strong> Your team runs the same three jobs from the demo in the new system until they’re as fast as they were in the old one.</li>
        <li><strong>The overlap.</strong> You’ll pay for both systems for a while. We check your current contract’s notice period before anyone sets a go-live date.</li>
      </ul>

      <h2>Reasons to keep what you have</h2>
      <p>Run the three jobs in your current system first. If it scores within half a point of the best alternative, stay. The problem may be a feature nobody was trained on, a rater that isn’t connected, or a missing CRM, and each of those costs less to fix than a migration. We wrote about the CRM case in <Link href="/insights/crm-vs-ams-insurance-agency">Does your agency need a CRM if it already has an AMS?</Link></p>

      <h2>AI in all three</h2>
      <p>Each vendor announced AI features in 2026. Applied launched Epic Conductor in September and describes it as AI automation built into Epic. EZLynx has an assistant called EVA that drafts email, summarizes accounts and imports commission statements. HawkSoft’s AI arrives through partners, including Sonant for voice, Exdion for policy checking and Gaya for data entry. None of the three says clearly which of these cost extra. Ask to see each one working on your kind of account, and ask for the price in writing.</p>
      <Review>Justin, the strategy brief says no product winner has been established, so this draft stops at shortlist guidance. If you have firsthand demo results or client experience with any of the three, a paragraph of that would be the strongest thing on the page. The printable scorecard download named in the brief isn’t built yet.</Review>

      <Sources checked="December 16, 2026">
        <Source href="https://hawksoft.com/agency-management-system/">HawkSoft, agency management system (deployment, contract terms)</Source>
        <Source href="https://hawksoft.com/rater/">HawkSoft, rater integrations</Source>
        <Source href="https://hawksoft.com/partners/">HawkSoft, partners</Source>
        <Source href="https://hawksoft.com/why-hawksoft/conversions/">HawkSoft, conversions</Source>
        <Source href="https://go.hawksoft.com/hubfs/Data%20Ownership%20White%20Paper.pdf">HawkSoft, data ownership white paper</Source>
        <Source href="https://www.hawksoft.com/terms/agreement/">HawkSoft, customer agreement</Source>
        <Source href="https://hawksoft.com/news/">HawkSoft, 2026 news</Source>
        <Source href="https://www.ezlynx.com/">EZLynx, home page</Source>
        <Source href="https://ezlynx.com/pricing">EZLynx, pricing</Source>
        <Source href="https://www.ezlynx.com/products/rating-engine/">EZLynx, rating engine</Source>
        <Source href="https://www.ezlynx.com/why-ezlynx/onboarding-support/">EZLynx, onboarding and support</Source>
        <Source href="https://www.ezlynx.com/solutions/artificial-intelligence/">EZLynx, EVA</Source>
        <Source href="https://www1.appliedsystems.com/en-us/solutions/for-agents/agency-management-system/applied-epic">Applied Systems, Applied Epic</Source>
        <Source href="https://www1.appliedsystems.com/en-us/news/press-releases/2026/applied-launches-epic-conductor-bringing-native-ai-to-applied-epic/">Applied Systems, Epic Conductor announcement</Source>
      </Sources>
    </>
  );
}
