import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>Use AI for first drafts, summaries and lookups, and keep a licensed person responsible for anything that describes coverage or goes to a client. That one rule covers most of what an agency needs to decide. The ten tasks below are where agencies get time back, each with the check a person still has to make.</p>

      <h2>Where agencies are today</h2>
      <p>The 2026 Agency Universe Study, run for the Big “I” and partner companies with 1,376 respondents, found that 46% of independent agencies use AI, up from 15% in 2024. The most common uses were marketing content (49% of those agencies), coverage form analysis (43%) and contract reviews (35%). The biggest barrier was not knowing what the tools can do, named by 60%.</p>
      <p>Liberty Mutual’s 2026 survey of nearly 1,200 agency principals and staff found that those who use AI estimate it saves them about four hours a week.</p>
      <p>Policy hasn’t kept up. In the Big “I” Agents Council for Technology’s 2026 survey, more than half of respondents said their agency had no written guidance on staff use of AI, and the report notes that some agencies copy client information into public AI tools.</p>

      <Table caption="Ten tasks, and what a person still checks">
        <thead><tr><th>Task</th><th>What AI does</th><th>What a person checks</th></tr></thead>
        <tbody>
          <tr><th>Client emails</th><td>Drafts a reply from your notes</td><td>Every statement about coverage, price or dates</td></tr>
          <tr><th>Renewal summaries</th><td>Turns last year’s and this year’s dec pages into a plain-language comparison</td><td>The numbers against the source documents, line by line</td></tr>
          <tr><th>Coverage form comparison</th><td>Lists differences between two forms</td><td>Exclusions and endorsements, read in the original</td></tr>
          <tr><th>Call and meeting notes</th><td>Summarizes a recording into notes and follow-ups</td><td>That the summary matches what was said before it’s filed</td></tr>
          <tr><th>Marketing content</th><td>Drafts posts, newsletters and web pages</td><td>That nothing promises coverage or savings</td></tr>
          <tr><th>Carrier appetite</th><td>Searches underwriting guides for a class of business</td><td>The cited page, and its date</td></tr>
          <tr><th>Submission prep</th><td>Pulls details from applications and loss runs into a summary for the underwriter</td><td>Every figure against the document it came from</td></tr>
          <tr><th>Certificate requests</th><td>Reads the request and fills a draft for review</td><td>Holder, limits and wording before it’s issued</td></tr>
          <tr><th>Training</th><td>Answers a new hire’s questions from your procedures manual</td><td>That the manual is current</td></tr>
          <tr><th>Reports</th><td>Explains a spreadsheet export in plain language</td><td>Totals against the system of record</td></tr>
        </tbody>
      </Table>

      <h2>Three rules before anyone starts</h2>
      <h3>1. Use a business plan, and name the approved tools</h3>
      <p>The business versions of the main assistants state that they don’t train their models on your data by default. OpenAI says so for ChatGPT Business and Enterprise, Anthropic for its commercial Claude products, and Microsoft for Microsoft 365 Copilot. The free consumer versions come with different terms. Pay for a business plan, write down which tools are approved and tell staff not to paste client information anywhere else.</p>

      <h3>2. Keep a person in the loop on coverage</h3>
      <p>Swiss Re underwriters, quoted in the Big “I” magazine, recommend that agencies adopt a governance policy naming approved AI software, run the old method and the AI method side by side for the first few months, and keep people checking coverage comparisons. They also suggest having counsel review vendor contracts, because many cap the vendor’s liability at six to twelve months of fees.</p>

      <h3>3. Write a one-page policy</h3>
      <p>It should say which tools are approved, what data may go into them, which outputs need review before they reach a client, and who to ask. One page that people read is worth more than a binder. Have your attorney and your E&amp;O carrier look at it.</p>
      <p>On regulation: the NAIC’s model bulletin on AI, which 30 states and territories had adopted by early December 2026, is addressed to insurers and doesn’t cover agencies directly. The Agents Council for Technology notes that states could eventually require agencies to disclose AI use in consumer-facing interactions, so write the policy now.</p>

      <h2>Bolted-on AI and built-in AI</h2>
      <p>Your vendors will all tell you their product has AI. Ask each one to show the feature doing one of the ten tasks above with a sample account, and to show where the answer came from. A feature that cites its source is one your staff can check. A chat box that answers without one puts the checking back on you.</p>
      <p>This is the reason we built HarborIQ’s appetite answers to cite the underwriting guide, page and date. I’d hold any vendor to the same standard, including us.</p>

      <Cta article="ai-insurance-agency-daily-work" placement="article-24-mid" />

      <h2>Start with one task for 30 days</h2>
      <ol>
        <li>Pick the task from the table your team does most often.</li>
        <li>Choose one approved tool on a business plan.</li>
        <li>Have two people use it for 30 days, doing the check in the third column every time.</li>
        <li>Count the errors the check caught and the time saved.</li>
        <li>Keep it, change it or drop it, and move to the next task.</li>
      </ol>
      <p>If the errors are frequent, you’ve learned that cheaply. If they’re rare and the time saved is real, you have the evidence to roll it out. <Link href="/insights/insurance-agency-technology-assessment">A technology assessment</Link> will show you which tasks to try next.</p>
      <Review>Justin, the ten tasks come from the survey data and from HarborIQ’s feature set. None comes from a client engagement. If you have a real example of an agency saving time on one of these (with permission), it should replace the generic opening of that section.</Review>

      <Sources checked="December 16, 2026">
        <Source href="https://www.insurancejournal.com/news/national/2026/09/24/886639.htm">Insurance Journal, 2026 Agency Universe Study findings</Source>
        <Source href="https://www.iamagazine.com/?p=34215">Independent Agent magazine, Liberty Mutual 2026 Independent Agency Growth Study</Source>
        <Source href="https://www.independentagent.com/wp-content/uploads/2026/02/26_ACT_TechTrendsReport.pdf">Big “I” Agents Council for Technology, 2026 Tech Trends Report</Source>
        <Source href="https://www.iamagazine.com/?p=30984">Independent Agent magazine, E&amp;O guidance on AI from Swiss Re underwriters</Source>
        <Source href="https://openai.com/enterprise-privacy/">OpenAI, enterprise privacy</Source>
        <Source href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training">Anthropic, is my data used for model training?</Source>
        <Source href="https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy">Microsoft, data, privacy and security for Microsoft 365 Copilot</Source>
        <Source href="https://content.naic.org/sites/default/files/legal-adoption-map-ai-model-bulletin.pdf">NAIC, adoption map for the AI model bulletin</Source>
        <Source href="https://harboriq.co/intelligence">HarborIQ Intelligence</Source>
      </Sources>
    </>
  );
}
