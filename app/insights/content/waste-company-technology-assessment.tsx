import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>A technology assessment for a waste or environmental services company is a short, structured review of every system the operation runs on, how information moves between them and where people are filling the gaps by hand. It ends with a ranked list of what to fix, in what order, and what each fix is worth.</p>
      <p>I’ll describe how we run one, because the waste business has a few features that make a generic IT review miss the point.</p>

      <h2>Why waste operations are different</h2>
      <p>A hauler, a transfer station, a landfill or a treatment facility is a physical operation that produces a regulated paper trail. A load crosses a scale, a ticket prints, a driver signs, a manifest travels with the shipment, an invoice goes out and a report goes to a regulator. Each step often lives in a different system, bought in a different decade.</p>
      <p>The people who run these operations know the work cold. What slows them down is usually the handoffs around the work: the same load typed into three places, an approval waiting in someone’s inbox, a report assembled from spreadsheets the night before it’s due.</p>

      <h2>What we look at</h2>
      <Table caption="The areas a waste technology assessment covers">
        <thead><tr><th>Area</th><th>Typical systems</th><th>What we ask</th></tr></thead>
        <tbody>
          <tr><th>Scale and ticketing</th><td>Scale house software, kiosks, cameras</td><td>Where does a ticket go after it prints, and who re-enters it?</td></tr>
          <tr><th>Dispatch and routing</th><td>Routing software, in-cab tablets, GPS</td><td>How does a change in the office reach the driver?</td></tr>
          <tr><th>Customers and billing</th><td>CRM, billing system, accounting</td><td>How many steps sit between a completed job and an invoice?</td></tr>
          <tr><th>Approvals and profiles</th><td>Email, shared drives, spreadsheets</td><td>Who decides what waste is accepted, and where is that decision recorded?</td></tr>
          <tr><th>Compliance and reporting</th><td>Manifests, permits, environmental monitoring data</td><td>How long does each recurring report take to assemble, and from how many sources?</td></tr>
          <tr><th>Fleet and equipment</th><td>Maintenance software, telematics</td><td>Does maintenance know what dispatch knows?</td></tr>
        </tbody>
      </Table>
      <p>Hazardous waste shipments are a good example of how regulation and software meet. The U.S. Environmental Protection Agency runs a national system called e-Manifest, which it describes as facilitating “the electronic transmission of the uniform manifest form, which accompanies shipments of hazardous waste.” Whether your own systems feed it or someone keys the data in again is exactly the kind of question an assessment answers.</p>

      <h2>How the three weeks run</h2>
      <ol>
        <li><strong>Week one: inventory and interviews.</strong> We list every system and what you pay for it, then sit with the people who use them: the scale operator, a dispatcher, the billing clerk, the compliance lead, the general manager.</li>
        <li><strong>Week two: follow the work.</strong> We trace two or three real workflows end to end. One load from gate to invoice. One new customer from first call to first pickup. One regulatory report from raw data to submission. We count the handoffs and the re-entry.</li>
        <li><strong>Week three: the plan.</strong> You get a ranked list. Each item says what it fixes, roughly what it costs, who would own it and what it depends on.</li>
      </ol>

      <h2>What you get at the end</h2>
      <ul>
        <li>A one-page map of your systems and how data moves between them today.</li>
        <li>A list of software you pay for and don’t use, or pay for twice.</li>
        <li>The handful of connections or automations that would remove the most manual work.</li>
        <li>A plain statement of where artificial intelligence would help and where it wouldn’t yet.</li>
        <li>An order to do things in, so the first project pays for the second.</li>
      </ul>
      <p>Most of what we recommend is connecting systems you already own. Replacing a scale system or a billing platform is expensive and disruptive, so it has to earn its place on the list.</p>
      <Review>Justin, this describes the assessment the way the Business Assessment and Environmental + Waste pages describe it (three weeks, fixed fee, works alongside IT). I’ve named no clients and no results. The systems table is my summary of a typical operation; correct anything that doesn’t match what you’ve seen in the field. Trellis is not mentioned because it’s still unpublished on the site.</Review>

      <Cta article="waste-company-technology-assessment" placement="article-M-06-mid" />

      <h2>What an assessment won’t do</h2>
      <p>It won’t replace your IT provider. They keep the network, the devices and the security running, and we work alongside them. It also won’t hand you a 60-page binder. If a recommendation can’t be explained to the person who’ll live with it, it doesn’t belong in the plan.</p>

      <h2>Before you call anyone</h2>
      <p>You can do the first step yourself this week. Pick one load from yesterday and write down every place its information was entered, by whom and into what. If the answer is more than twice, you’ve found your first project. Our work with operators is described on the <Link href="/solutions/environmental-waste">environmental and waste page</Link>.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://www.epa.gov/e-manifest">U.S. Environmental Protection Agency, e-Manifest</Source>
      </Sources>
    </>
  );
}
