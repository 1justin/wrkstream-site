import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>A small insurance agency has four free CRMs worth looking at: HarborIQ, HubSpot, Zoho CRM and Zoho’s Bigin. Three are general-purpose tools that limit how many people can use them. One, HarborIQ, is built for insurance agencies and is the one we make, so weigh what follows with that in mind. The right pick depends on how many people need access and whether you want insurance terms such as renewals and carriers built in or are willing to set them up yourself.</p>

      <h2>The free plans side by side</h2>
      <p>Each figure below comes from the vendor’s own pricing page on the date at the bottom of this article. Free plans change often, so check the page before you commit.</p>
      <Table caption="Free CRM plans and their published limits">
        <thead><tr><th>Product</th><th>Users on the free plan</th><th>Record limit</th><th>Built for insurance?</th><th>What to know</th></tr></thead>
        <tbody>
          <tr><th>HarborIQ</th><td>The whole agency, with no fee per person</td><td>3,000 records</td><td>Yes</td><td>Renewals, pipeline and carrier contacts included. No reports on the free plan, and no automatic sync with your AMS.</td></tr>
          <tr><th>HubSpot</th><td>Up to 2</td><td>1,000 contacts</td><td>No</td><td>Polished and well documented. HubSpot branding appears on emails and chat.</td></tr>
          <tr><th>Zoho CRM</th><td>3</td><td>Not stated on the pricing page</td><td>No</td><td>Flexible, and you build the insurance fields yourself.</td></tr>
          <tr><th>Bigin by Zoho</th><td>1</td><td>500 records</td><td>No</td><td>A simple pipeline tool. Suits a solo agent.</td></tr>
        </tbody>
      </Table>
      <p>Three insurance-specific CRMs you may have heard of don’t offer a free plan. AgencyZoom lists a 14-day trial, and Better Agency’s pricing starts at $149 a month for one user. Freshsales, a general CRM, lists a 14-day trial and no free plan.</p>

      <h2>What a free plan usually leaves out</h2>
      <ul>
        <li><strong>People.</strong> A two- or three-user cap works until you hire. Then you’re either paying per seat or sharing a login, and a shared login means nobody knows who changed what.</li>
        <li><strong>Records.</strong> Limits range from 500 records on Bigin to 1,000 contacts on HubSpot and 3,000 records on HarborIQ. A thousand covers prospects for a small agency. It won’t hold your client list as well.</li>
        <li><strong>Insurance terms.</strong> A general CRM has “deals” and “close dates”. You add expiration dates, lines of business and carriers as custom fields, and somebody has to maintain them.</li>
        <li><strong>Reports and automation.</strong> These are the usual reasons a vendor asks you to upgrade.</li>
      </ul>

      <h2>Which fits which agency</h2>
      <p><strong>A solo agent who wants a simple list of prospects.</strong> Bigin or HubSpot will do the job. Bigin is the simpler of the two.</p>
      <p><strong>Two or three people who are comfortable setting up software.</strong> Zoho CRM’s free edition covers three users and bends to almost any process if you’re willing to configure it.</p>
      <p><strong>An agency that wants its whole team in one place, with renewals built in.</strong> This is the case we built HarborIQ for. The free CRM covers clients and prospects, a pipeline with prospect, quoting and bound stages, renewals drawn from expiration dates, follow-ups, notes and carrier contacts. You bring data in by CSV import from your agency management system (AMS) or a spreadsheet.</p>
      <p><strong>An agency that already runs its marketing on HubSpot.</strong> Stay there. Having prospects and marketing in one system is worth more than insurance-specific screens.</p>

      <h2>Where HarborIQ falls short</h2>
      <p>You should hear this from me. HarborIQ doesn’t sync with your AMS automatically, so you re-import on a schedule. The free CRM has no reporting. Gmail is connected, and Outlook is listed as coming soon. We’re a small company without a marketplace of add-ons. The paid plan, called Intelligence, adds carrier appetite answers and reporting at a standard price of $49 a month for the whole agency, covering up to 30 people.</p>

      <Review>Justin, limits and prices are from each vendor’s pricing page as fetched on December 16. Two things to check: HarborIQ’s page showed a $29 launch price for signups through December 31, 2026, which will have ended before this publishes, so I’ve printed only the $49 standard price. You asked for a 3,000-record limit on HarborIQ’s free CRM, so the table and the records bullet now say that. HarborIQ’s own pages don’t state any limit yet, so harboriq.co/free and the pricing page need the same number before February 12, or this article will disagree with the product. “The whole agency” comes from its wording “$0 for the whole agency” and “never a fee per person”. I left out AgencyZoom’s plan prices because its pricing page looked out of date.</Review>

      <Cta article="free-crm-insurance-agency" placement="article-12-mid" />

      <h2>Before you pick any of them</h2>
      <p>Ask three questions of every free plan, ours included.</p>
      <ul>
        <li><strong>Can I get my data out?</strong> Look for a full export to CSV, and try it in the first week.</li>
        <li><strong>What makes it stop being free?</strong> Find the limit you’ll hit first and the price on the other side of it.</li>
        <li><strong>Will my team open it every day?</strong> A CRM that only the owner uses is a spreadsheet with a login.</li>
      </ul>
      <p>If you’re deciding whether you need a CRM at all, start with <Link href="/insights/crm-vs-ams-insurance-agency">CRM vs. AMS</Link>. For paid options and who owns each company, see <Link href="/insights/best-crm-independent-insurance-agencies">our full CRM comparison</Link>. When you’re ready to move, <Link href="/insights/insurance-pipeline-out-of-spreadsheets">this checklist</Link> covers the import.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://harboriq.co/free">HarborIQ, free CRM</Source>
        <Source href="https://harboriq.co/pricing">HarborIQ, pricing</Source>
        <Source href="https://www.hubspot.com/pricing/crm">HubSpot, CRM pricing</Source>
        <Source href="https://www.zoho.com/crm/zohocrm-pricing.html">Zoho CRM, pricing</Source>
        <Source href="https://www.bigin.com/pricing.html">Bigin by Zoho, pricing</Source>
        <Source href="https://www.freshworks.com/crm/pricing/">Freshsales, pricing</Source>
        <Source href="https://www.agencyzoom.com/pricing/">AgencyZoom, pricing</Source>
        <Source href="https://betteragency.io/pricing">Better Agency, pricing</Source>
      </Sources>
    </>
  );
}
