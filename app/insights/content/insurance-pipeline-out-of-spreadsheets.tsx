import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>To move an insurance pipeline out of spreadsheets, clean one master sheet first, decide what each column means, import it into a shared system and stop editing the spreadsheet the same day. The import takes an hour. The cleanup before it takes most of the effort, and skipping it is how agencies end up with a new tool full of the old mess.</p>

      <h2>When a spreadsheet stops working</h2>
      <p>A spreadsheet is a fine place to start. It stops working when any of these becomes true:</p>
      <ul>
        <li>More than one person edits it, and there are now two versions.</li>
        <li>Each producer keeps a private sheet, so the owner can’t see the whole pipeline.</li>
        <li>Follow-up dates are in the sheet, and nothing reminds anyone when they arrive.</li>
        <li>A producer leaves and their prospects leave with the file.</li>
      </ul>

      <h2>Step 1: Gather every list</h2>
      <p>Ask each producer and CSR for every list they work from: the prospect spreadsheet, the X-date list, the export from an old system, the contacts in a phone. Put them in one folder. You’re looking for how many sources there are before you decide what the truth is.</p>

      <h2>Step 2: Agree on the columns</h2>
      <p>Pick one layout and move every list into it. Keep it short. Each extra column is one more thing nobody fills in.</p>
      <Table caption="A workable column set for an insurance pipeline">
        <thead><tr><th>Column</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><th>Client or business name</th><td>One spelling. Decide whether “LLC” and “Inc.” are included and stick to it.</td></tr>
          <tr><th>Contact name, phone, email</th><td>Separate columns</td></tr>
          <tr><th>Line of business</th><td>From a fixed list: personal auto, home, BOP, workers’ comp and so on</td></tr>
          <tr><th>Stage</th><td>From a fixed list, such as prospect, quoting, bound</td></tr>
          <tr><th>Expiration date</th><td>One date format in every row</td></tr>
          <tr><th>Current carrier</th><td>Spelled the same way every time</td></tr>
          <tr><th>Premium</th><td>Numbers only, no dollar signs or notes</td></tr>
          <tr><th>Owner</th><td>The producer responsible</td></tr>
          <tr><th>Next step and date</th><td>What happens next, and when</td></tr>
        </tbody>
      </Table>

      <h2>Step 3: Remove the duplicates</h2>
      <p>Sort by business name, then by phone number, then by email. The same prospect will appear under two producers, or twice with different spellings. For each pair, keep one row, keep the most recent notes and settle who the owner is. That last part is a conversation, and it’s better had now than after a client gets two calls.</p>
      <p>Check with your new system how it treats duplicates on import before you rely on it. If it doesn’t say, assume it won’t catch them and do the work in the sheet.</p>

      <h2>Step 4: Import a small sample first</h2>
      <p>Take 20 rows that include your messiest cases and import only those. Open several records and compare them with the sheet. Did the dates land in the right field and the right format? Did premium come through as a number? Is the owner correct? Fix the sheet, then bring in the rest.</p>

      <h2>Step 5: Retire the spreadsheet</h2>
      <p>Set a date. On that day the spreadsheet becomes read-only and gets renamed with “ARCHIVE” and the date. Tell the team where new prospects go from now on. If people can still edit the old file, some of them will, and you’ll have two pipelines again within a month.</p>

      <Review>Justin, the checklist is mine, following the strategy doc’s outline (“sample import and deduplication checklist”). HarborIQ’s pages don’t say how imports treat duplicates, so the article tells readers to check and to dedupe in the sheet. If HarborIQ does handle duplicates, tell me how and I’ll say so. The 20-row sample is my suggested size.</Review>

      <Cta article="insurance-pipeline-out-of-spreadsheets" placement="article-15-mid" />

      <h2>Where to move it</h2>
      <p>Your agency management system (AMS) may have a prospect module. If it does and your producers will use it, that’s the simplest home. Many agencies add a CRM beside the AMS for prospects and pipeline; the trade-offs are in <Link href="/insights/crm-vs-ams-insurance-agency">CRM vs. AMS</Link> and the options in <Link href="/insights/best-crm-independent-insurance-agencies">our CRM comparison</Link>.</p>
      <p>We build one of those options. HarborIQ’s CRM is free for the whole agency and imports a CSV from a spreadsheet or from Applied Epic, EZLynx, HawkSoft, NowCerts or AMS360. During import you match your columns to its fields and can change any match before you confirm. Its pipeline uses three stages: prospect, quoting and bound. It has no automatic sync with your AMS, and the free CRM doesn’t include reports.</p>

      <h2>What to do this week</h2>
      <p>Do step 1 only. Count how many separate lists your agency is running its pipeline from. The number tells you how urgent the rest is.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://harboriq.co/free">HarborIQ, free CRM</Source>
        <Source href="https://harboriq.co/works-with">HarborIQ, what it works with</Source>
        <Source href="https://harboriq.co/pricing">HarborIQ, pricing</Source>
      </Sources>
    </>
  );
}
