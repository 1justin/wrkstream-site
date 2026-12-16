import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>For an insurance agency, the choice among ChatGPT, Claude and Microsoft Copilot comes down to two questions: which plan keeps client information out of model training, and where your team already works. On a business plan, all three say they don’t train on your content by default. If your agency runs on Outlook, Word and Excel, Copilot sits inside those programs. If it doesn’t, ChatGPT and Claude are close enough that the better test is to give both the same three tasks from your own week.</p>
      <p>The plan matters more than the brand. A free personal account is where agencies get into trouble.</p>

      <h2>The plan matters more than the product</h2>
      <p>Each vendor sells personal plans and business plans, and the data terms differ between them.</p>
      <ul>
        <li><strong>ChatGPT.</strong> OpenAI’s pricing page says content on its Free, Go, Plus and Pro plans is used to train its models, with an opt-out in settings. For ChatGPT Business and Enterprise, OpenAI says: “By default, we do not use your business data for training our models.”</li>
        <li><strong>Claude.</strong> Anthropic’s pricing page lists training as “opt-out” for its personal plans and “none by default” for Team and Enterprise. Its privacy page says that by default it won’t use inputs or outputs from its commercial products to train its models.</li>
        <li><strong>Copilot.</strong> Microsoft says prompts, responses and the data Copilot reaches through your Microsoft 365 account “aren’t used to train foundation LLMs.” I didn’t check the terms for the consumer version of Copilot that people use with a personal Microsoft account.</li>
      </ul>
      <p>The practical rule for an agency: put staff on a business plan, sign in with work accounts and say in writing that client information doesn’t go into personal accounts. That rule belongs in your <Link href="/insights/insurance-agency-ai-policy">AI policy</Link>.</p>

      <h2>Side by side</h2>
      <p>Prices are list prices from each vendor’s page on the date at the bottom of this article. They change often.</p>
      <Table caption="Business plans for a small team">
        <thead><tr><th></th><th>ChatGPT Business</th><th>Claude Team</th><th>Microsoft 365 Copilot Business</th></tr></thead>
        <tbody>
          <tr><th>Made by</th><td>OpenAI</td><td>Anthropic</td><td>Microsoft</td></tr>
          <tr><th>List price per person, per month</th><td>$20 billed annually, $25 monthly</td><td>$20 billed annually, $25 monthly</td><td>$21 paid yearly, shown at a promotional $18 when I checked</td></tr>
          <tr><th>Smallest team</th><td>1 paid seat</td><td>2 people</td><td>Needs a Microsoft 365 business subscription, which is not included</td></tr>
          <tr><th>Trains on your content by default?</th><td>No</td><td>No</td><td>No</td></tr>
          <tr><th>Works inside</th><td>Its own app, with extensions for Excel, Word, PowerPoint and Google Sheets that vary by plan</td><td>Its own app, with connections to Microsoft 365, Outlook and Google Workspace on paid plans</td><td>Outlook, Word, Excel, PowerPoint and Teams</td></tr>
        </tbody>
      </Table>
      <p>Microsoft also includes a basic chat assistant, Copilot Chat, at no added cost for people signed in with an eligible Microsoft 365 work account. If your agency already pays for Microsoft 365, your staff may have it today.</p>

      <h2>How to choose</h2>
      <p><strong>Your agency lives in Outlook and Word.</strong> Start with Copilot. It can draft a reply in the email you have open and summarize the thread above it, and your staff don’t have to copy anything into another window. Check first what Copilot Chat already gives you for free.</p>
      <p><strong>Your agency uses Google Workspace, or a mix.</strong> Try ChatGPT and Claude side by side. Both have a business plan at the same list price.</p>
      <p><strong>You have one or two people.</strong> ChatGPT Business can start with a single seat. Claude’s Team plan starts at two.</p>
      <p>I’m not going to tell you which one writes better. That changes with every release, and it depends on the task. Run the test below and trust what you see.</p>

      <h2>A one-hour test with your own work</h2>
      <p>Take three real tasks from last week and remove the client’s name and policy number from each.</p>
      <ul>
        <li>Turn a messy set of call notes into a clear email to the client.</li>
        <li>Explain a coverage term, such as coinsurance, in plain language for a business owner.</li>
        <li>Summarize a long underwriting guideline and list what it excludes.</li>
      </ul>
      <p>Give the same three to each assistant. Have the person who does that work every day judge the results, and check the third task against the source document line by line. All of these tools can state something wrong with complete confidence, which is why a licensed person reviews anything that reaches a client. More examples of daily use are in <Link href="/insights/ai-insurance-agency-daily-work">how insurance agencies use AI in daily work</Link>.</p>

      <Review>Justin, three things. First, I drafted this with Claude, so read the comparison for balance; I kept every claim to what each vendor’s own page says and declined to rank writing quality. Second, the prices are list prices fetched December 16, 2026. Microsoft’s page showed Copilot Business at a promotional $18 a month, down from $21, and I couldn’t tell when the promotion ends. Third, I didn’t verify consumer Copilot’s training terms or whether ChatGPT connects to Outlook and Gmail, so the article says nothing on the second point and admits the first.</Review>

      <Cta article="chatgpt-claude-copilot-insurance-agencies" placement="article-27-mid" />

      <h2>What none of them fixes</h2>
      <p>An assistant can draft, summarize and explain. It doesn’t know your clients, your carriers’ current appetite or what’s in your agency management system unless someone connects those or pastes the information in. For carrier questions in particular, an answer is only useful if it points to the document it came from. That problem is covered in <Link href="/insights/carrier-appetite-tracking">how agencies track carrier appetite</Link>.</p>

      <h2>What to do this week</h2>
      <p>Find out which AI tools your staff already use, and on which kind of account. Ask without blame. If anyone is using a free personal account for client work, move them to a business plan before you do anything else.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://chatgpt.com/pricing">OpenAI, ChatGPT pricing</Source>
        <Source href="https://help.openai.com/en/articles/8792828-what-is-chatgpt-team">OpenAI Help, ChatGPT Business</Source>
        <Source href="https://openai.com/enterprise-privacy/">OpenAI, enterprise privacy</Source>
        <Source href="https://claude.com/pricing">Anthropic, Claude pricing</Source>
        <Source href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training">Anthropic, is my data used for model training?</Source>
        <Source href="https://www.microsoft.com/en-us/microsoft-365-copilot/pricing">Microsoft, Microsoft 365 Copilot pricing</Source>
        <Source href="https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy">Microsoft, data, privacy and security for Microsoft 365 Copilot</Source>
        <Source href="https://learn.microsoft.com/en-us/copilot/privacy-and-protections">Microsoft, Copilot Chat privacy and protections</Source>
      </Sources>
    </>
  );
}
