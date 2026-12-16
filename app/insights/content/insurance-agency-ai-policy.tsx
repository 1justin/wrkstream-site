import Link from 'next/link';
import { Cta, Review, Source, Sources, Table } from '../components';

export default function Body() {
  return (
    <>
      <p>An insurance agency’s AI policy should fit on one page and answer five questions: which tools are approved, what information may go into them, who checks the output, what clients are told and who owns the policy. Your staff are already using AI tools. A short policy they’ll read protects you better than a long one they won’t.</p>
      <p>What follows is a working draft you can adapt. It isn’t legal advice. Have your attorney and your errors and omissions (E&amp;O) carrier read your version before you adopt it.</p>

      <h2>Why write one now</h2>
      <p>Three things have changed. General AI assistants are a browser tab away from every desk. The software you already pay for is adding AI features, sometimes switched on by default. And regulators are paying attention: by early December 2026, 30 states and territories had adopted the National Association of Insurance Commissioners (NAIC) model bulletin on AI. That bulletin is addressed to insurers and doesn’t cover agencies directly, but it shows what the people who regulate your carriers expect: written governance, human accountability and care with consumer data.</p>

      <h2>The five sections</h2>

      <h3>1. Approved tools</h3>
      <p>List the tools by name and by plan. The plan matters because data terms differ between a free personal account and a business account from the same company. OpenAI, Anthropic and Microsoft each publish how their business products handle customer data and model training. Read the current page for the plan you pay for, and write the plan name into the policy.</p>
      <p>Then state the rule plainly: tools on the list may be used for work. Anything else needs approval from the policy owner first.</p>

      <h3>2. What may go in</h3>
      <Table caption="A starting point for data rules">
        <thead><tr><th>Information</th><th>General AI assistant</th><th>Approved business tool</th></tr></thead>
        <tbody>
          <tr><th>Public information, your own marketing copy</th><td>Yes</td><td>Yes</td></tr>
          <tr><th>Carrier guides and bulletins you’re permitted to hold</th><td>Check the carrier’s terms</td><td>Yes</td></tr>
          <tr><th>Client names with policy details</th><td>No</td><td>Only if the tool’s contract covers it</td></tr>
          <tr><th>Social Security numbers, driver’s license numbers, dates of birth, health or financial details</th><td>No</td><td>No, unless the tool was approved for exactly that</td></tr>
          <tr><th>Passwords, portal logins</th><td>Never</td><td>Never</td></tr>
        </tbody>
      </Table>
      <p>Your state’s insurance data security law and your carrier agreements set the real limits. Many states have adopted a version of the NAIC’s Insurance Data Security Model Law. Ask your attorney which rules apply to you.</p>

      <h3>3. Who checks the output</h3>
      <p>AI tools produce confident text that is sometimes wrong. The policy should say that a licensed person reviews anything that touches coverage before it reaches a client: a coverage explanation, a quote comparison, a summary of policy terms, an answer about what a carrier will write. The person who sends it is responsible for it, whatever drafted it.</p>
      <p>Low-risk uses need less. Rewording an email, summarizing a meeting or drafting a social post can go out after an ordinary read-through.</p>

      <h3>4. What clients are told</h3>
      <p>Decide your position and write it down. A reasonable one: we use AI tools to help draft and summarize; a licensed person reviews coverage information; we don’t let an automated tool make coverage decisions. If a client asks whether AI was involved, staff answer honestly. If you record or transcribe calls, follow your state’s consent rules.</p>

      <h3>5. Who owns it</h3>
      <p>Name one person. They approve new tools, answer questions, keep the list current and review the policy every six months. They also receive reports when something goes wrong, such as client information pasted into the wrong tool. Make reporting easy and free of blame, because you want to hear about it the same day.</p>

      <Review>Justin, three things to check. (1) The NAIC count (30 states and territories by early December 2026) is carried over from the January 8 article; I couldn’t re-read the adoption map today because the PDF wouldn’t parse. (2) The data table is my suggested starting point and is conservative on purpose. (3) “Review every six months” is my default. This article offers a draft policy, so I’ve said twice that it needs an attorney and the E&amp;O carrier.</Review>

      <Cta article="insurance-agency-ai-policy" placement="article-26-mid" />

      <h2>A one-page draft</h2>
      <ol>
        <li><strong>Purpose.</strong> We use AI tools to save time on drafting, summarizing and research. This page says how.</li>
        <li><strong>Approved tools.</strong> [Tool and plan], [tool and plan]. Ask [owner] before using anything else for agency work.</li>
        <li><strong>Client information.</strong> Never enter Social Security numbers, driver’s license numbers, dates of birth, health or financial details, or logins into any AI tool. Client names and policy details go only into tools marked as approved for client data.</li>
        <li><strong>Review.</strong> A licensed staff member reviews any AI-assisted content about coverage, pricing or carrier eligibility before it’s sent. The sender is responsible for its accuracy.</li>
        <li><strong>Honesty.</strong> If a client asks whether AI was used, tell them.</li>
        <li><strong>Problems.</strong> If information goes somewhere it shouldn’t, tell [owner] the same day.</li>
        <li><strong>Owner and review date.</strong> [Name]. Next review: [date].</li>
      </ol>

      <h2>What to do this week</h2>
      <p>Ask your team, without judgment, which AI tools they’ve used for work in the past month. The list will be longer than you expect, and it’s the first section of your policy. For where AI is worth using once the rules are set, see <Link href="/insights/ai-insurance-agency-daily-work">how insurance agencies can use AI in daily work</Link>.</p>

      <Sources checked="December 16, 2026">
        <Source href="https://content.naic.org/sites/default/files/legal-adoption-map-ai-model-bulletin.pdf">NAIC, adoption map for the AI model bulletin</Source>
        <Source href="https://openai.com/enterprise-privacy/">OpenAI, enterprise privacy</Source>
        <Source href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training">Anthropic, is my data used for model training?</Source>
        <Source href="https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy">Microsoft, data, privacy and security for Microsoft 365 Copilot</Source>
        <Source href="https://www.iamagazine.com/?p=30984">Independent Agent magazine, E&amp;O guidance on AI from Swiss Re underwriters</Source>
      </Sources>
    </>
  );
}
