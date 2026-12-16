import type { Source } from './data';
import { expandedConnectivity } from './expanded-products';

// Public-source coverage added after the v0.3 workbook pilot. This is an
// ecosystem overview, separate from the three preserved workflow checks.
export const CONNECTIVITY_REVIEWED = '2026-12-16';
type Capability = { status: string; detail: string; sources: Source[] };
export type Connectivity = {
  summary: string;
  connections: { name: string; route: string; detail: string; source: Source }[];
  api: Capability;
  mcp: Capability;
  setup: string;
};
const src = (title: string, url: string): Source => ({ title, url });
const az = src('AgencyZoom integrations', 'https://www.agencyzoom.com/info/integrations');
const azApi = src('AgencyZoom public API reference', 'https://api.agencyzoom.com/openapi/');
const canvaApi = src('Canva REST APIs', 'https://www.canva.dev/docs/apps/rest-apis/');
const canvaMcp = src('Canva MCP', 'https://www.canva.dev/solutions/mcp/');
const elApi = src('ElevenLabs developer overview', 'https://elevenlabs.io/docs/overview/intro');
const elMcp = src('ElevenLabs hosted MCP server', 'https://elevenlabs.io/docs/eleven-api/resources/mcp-server');
const elTools = src('External MCP tools for ElevenAgents', 'https://elevenlabs.io/docs/eleven-agents/customization/tools/mcp/');
const elAgents = src('ElevenAgents integrations and deployment', 'https://elevenlabs.io/agents/ai-agent-builder');
const ezPartners = src('EZLynx technology partners', 'https://www.ezlynx.com/partners/');
const ezApi = src('EZLynx Connect API and partner model, 2020 article', 'https://www.ezlynx.com/blog/posts/our-strategy-with-ezlynx-connect');
const ezApps = src('EZLynx Connect examples, 2021 article', 'https://prod.ezlynx.com/blog/posts/how-to-put-ezlynx-connect-to-work-for-your-agency/');
const harbor = src('HarborIQ import workflow', 'https://harboriq.co/');
const hawk = src('HawkSoft API and strategic partners', 'https://www.hawksoft.com/about/partners/');
const hawkApi = src('HawkSoft Partner API access model, 2022 article', 'https://blog.hawksoft.com/partner-api-update-2022');
const higgsApi = src('Higgsfield API and billing model', 'https://higgsfield.ai/creator-hub/help-center/integrations/what-is-the-higgsfield-api');
const higgsMcp = src('Higgsfield MCP connections', 'https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent');
const higgsCredits = src('Higgsfield MCP credit usage', 'https://higgsfield.ai/creator-hub/help-center/integrations/what-is-higgsfield-mcp');
const highApi = src('HighLevel API and webhooks', 'https://marketplace.gohighlevel.com/docs/');
const highMcp = src('HighLevel MCP server', 'https://help.gohighlevel.com/support/solutions/articles/155000005741-how-to-use-the-highlevel-mcp-server');
const highTools = src('External MCP connections in HighLevel workflows', 'https://help.gohighlevel.com/support/solutions/articles/155000008197-connect-external-mcp-servers-to-ai-agents-in-workflows');
const hubApi = src('HubSpot developer platform', 'https://developers.hubspot.com/developer-platform-basics');
const hubMcp = src('HubSpot remote MCP server', 'https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server');
const im = src('InsuredMine integration directory', 'https://www.insuredmine.com/integrations/');
const imApi = src('InsuredMine API and API-key definitions', 'https://www.insuredmine.com/knowledge-base/glossary/');
const imMcp = src('InsuredMine MCP connector setup', 'https://www.insuredmine.com/knowledge-base/set-up-and-use-the-insuredmine-connector-with-chatgpt/');
const imActions = src('InsuredMine connector actions and limits', 'https://www.insuredmine.com/knowledge-base/insuredmine-connector-for-chatgpt-claude-phase-2-record-creation-updates-and-expanded-read-capabilities/');
const out = src('Outmarket AMS integrations', 'https://outmarket.ai/platform/integrations');
const outPrice = src('Outmarket plan restrictions', 'https://outmarket.ai/pricing');
const zapApi = src('API requests in Zapier', 'https://help.zapier.com/hc/en-us/articles/44391646192397-Ways-to-make-API-requests-in-Zapier');
const zapMcp = src('Zapier MCP overview and limits', 'https://help.zapier.com/hc/en-us/articles/48308034391821-What-is-Zapier-MCP');
const zapClient = src('Zapier MCP Client beta', 'https://help.zapier.com/hc/en-us/articles/38777069364109-Connect-remote-MCP-servers-to-Zapier-using-MCP-Client');

export const connectivity: Record<string, Connectivity> = {
  ...expandedConnectivity,
  'ATI-118': {
    summary: 'Direct AMS and communication connections, Zapier workflows and a publicly documented API.',
    connections: [
      { name: 'AMS360, QQCatalyst and HawkSoft', route: 'Direct integrations', detail: 'Listed AMS connections. Supported records and sync direction depend on the pairing.', source: az },
      { name: 'Gmail, Outlook and Twilio', route: 'Direct integrations', detail: 'Email and texting connections listed by AgencyZoom.', source: az },
      { name: 'Facebook Leads and Gravity Forms', route: 'Through Zapier', detail: 'Listed lead and form-data routes use middleware rather than a direct connection.', source: az },
    ],
    api: { status: 'Public reference available', detail: 'Documents lead, customer, policy and task operations. JWT authentication uses an AgencyZoom user’s permissions.', sources: [azApi] },
    mcp: { status: 'Official server not established', detail: 'The reviewed vendor sources do not establish an AgencyZoom-operated MCP server. A middleware route would need its own tool and field checks.', sources: [az, azApi] },
    setup: 'Confirm the required plan, authenticated user permissions and record ownership. API support does not establish which fields the separate Zapier action exposes.',
  },
  'ATI-051': {
    summary: 'Canva supports custom design workflows through REST APIs and an official MCP server for AI assistants.',
    connections: [
      { name: 'Your content or asset system', route: 'Custom API integration', detail: 'Upload assets, create designs and export finished work back to another platform.', source: canvaApi },
      { name: 'AI assistants and agents', route: 'Official MCP server', detail: 'Expose Canva design capabilities to compatible AI applications.', source: canvaMcp },
    ],
    api: { status: 'Public reference available', detail: 'REST APIs cover assets, designs, comments and related workflows. Canva also provides an Apps SDK for experiences inside Canva.', sources: [canvaApi, src('Canva Developers SDK', 'https://www.canva.dev/docs/apps/')] },
    mcp: { status: 'Official server documented', detail: 'Canva’s hosted MCP connects AI assistants to design capabilities. This is separate from the developer MCP used to help build Canva apps.', sources: [canvaMcp, src('Canva MCP and developer tooling compared', 'https://www.canva.dev/blog/developers/canva-and-coding-agents-platforms/')] },
    setup: 'Check authorization, design and asset permissions, subscription eligibility for the requested function, and any preview-API limits.',
  },
  'ATI-007': {
    summary: 'ElevenLabs has a developer API, a hosted MCP server and an agent platform that can call external tools. Connections span creative production, CRM and telephony.',
    connections: [
      { name: 'Claude and compatible AI assistants', route: 'Official MCP server', detail: 'Generate media and manage agents through the connected ElevenLabs workspace.', source: elMcp },
      { name: 'Twilio and SIP phone systems', route: 'ElevenAgents telephony', detail: 'Connect voice agents to phone calls through documented telephony options.', source: elAgents },
      { name: 'HubSpot, Salesforce and Zendesk', route: 'ElevenAgents integrations', detail: 'The vendor lists CRM and service-system connections. The exact tools, permissions and field behavior depend on the setup.', source: elAgents },
      { name: 'External MCP tools and data', route: 'MCP client in ElevenAgents', detail: 'Give an ElevenLabs agent access to tools exposed by a separate MCP server.', source: elTools },
    ],
    api: { status: 'Public reference available', detail: 'REST APIs and SDKs support embedding voice and agent capabilities into other applications.', sources: [elApi] },
    mcp: { status: 'Official server + external tools', detail: 'The hosted ElevenLabs MCP server exposes ElevenLabs to assistants. In the other direction, ElevenAgents can connect to external MCP servers.', sources: [elMcp, elTools] },
    setup: 'Choose the product family first: Creative, Agents and API usage have different requirements. The Creative Starter price above does not price a CRM-connected phone agent. Confirm workspace permissions, tool access, telephony and usage costs.',
  },
  'ATI-001': {
    summary: 'EZLynx Connect provides a partner marketplace, with direct connections and middleware routes for agency workflows.',
    connections: [
      { name: 'EZLynx Connect marketplace', route: 'Partner integrations', detail: 'A curated ecosystem covering communications, payments, engagement, leads and data prefill.', source: ezPartners },
      { name: 'Calendly and Zapier', route: 'Marketplace and middleware', detail: 'A vendor guide describes scheduling and Zapier connections. The guide is from 2021; current availability needs confirmation in the account.', source: ezApps },
      { name: 'SALT', route: 'Direct rater connection', detail: 'The dedicated workflow check below describes applicant-data transfer to EZLynx Rater.', source: src('SALT EZLynx guide', 'https://support.saltinsure.com/knowledge-base/ezlynx-guide') },
    ],
    api: { status: 'Partner API model documented', detail: 'EZLynx describes Connect APIs for third-party vendors. The reviewed public material does not establish unrestricted self-service API access for every agency.', sources: [ezApi] },
    mcp: { status: 'Official server not established', detail: 'No EZLynx-operated MCP server was established from the reviewed public partner sources. This is an open research question, not a finding that MCP is impossible.', sources: [ezPartners, ezApi] },
    setup: 'Check the installed EZLynx product, marketplace availability, vendor fees, data direction and activation requirements. Rater routing and AMS lead ownership are separate questions.',
  },
  'ATI-004': {
    summary: 'The public workflow brings an agency’s book into HarborIQ through exports and spreadsheet import. It does not establish a live AMS sync.',
    connections: [
      { name: 'Epic, EZLynx, HawkSoft and NowCerts exports', route: 'File import', detail: 'The public site describes importing an AMS export or spreadsheet. This is a file-based route, with column mapping.', source: harbor },
      { name: 'Carrier guides and PDFs', route: 'Document input', detail: 'Agency-provided guides supply cited carrier-appetite answers.', source: harbor },
    ],
    api: { status: 'Public access not established', detail: 'The reviewed public site does not establish a customer-facing API or its access terms.', sources: [harbor] },
    mcp: { status: 'Official server not established', detail: 'An official customer MCP server was not established from the reviewed public site.', sources: [harbor] },
    setup: 'Confirm the export format, required fields, import mapping and refresh process. Imported records should not be described as an automatically synchronized AMS connection.',
  },
  'ATI-003': {
    summary: 'HawkSoft has an established partner ecosystem with one-way and two-way connections. The mechanism varies by vendor.',
    connections: [
      { name: 'AgencyZoom and Agency Revolution', route: 'Partner API integrations', detail: 'The partner directory lists both as two-way API integrations.', source: hawk },
      { name: 'Lightspeed Voice and Bridge', route: 'Partner API integrations', detail: 'Listed communication partners support combinations of screen pop, call logging and related records.', source: hawk },
      { name: 'InsuredMine', route: 'Pair-specific workflow', detail: 'The check below separates contact file import from reverse data flow and unresolved ownership behavior.', source: src('InsuredMine form mapping to HawkSoft', 'https://www.insuredmine.com/knowledge-base/create-contact-through-form-mapping-to-hawksoft/') },
    ],
    api: { status: 'Vetted partner access', detail: 'HawkSoft documents a Partner API for approved technology vendors and agencies, rather than unrestricted public API access.', sources: [hawkApi, hawk] },
    mcp: { status: 'Official server not established', detail: 'The reviewed partner material does not establish a HawkSoft-operated MCP server. A partner’s AI connector would be a separate route.', sources: [hawk, hawkApi] },
    setup: 'Verify the exact partner, HawkSoft version, approval requirements and records that can be written back. “Two-way” does not establish that every field can be updated.',
  },
  'ATI-008': {
    summary: 'Higgsfield connects to AI agents through MCP and CLI, and offers a separate API product for generation inside other applications.',
    connections: [
      { name: 'Claude, ChatGPT and Cursor', route: 'Official agent connections', detail: 'The vendor documents MCP or an official client integration, depending on the AI tool.', source: higgsMcp },
      { name: 'Your application', route: 'Generation API', detail: 'Generate images and video programmatically using a separate API account and prepaid dollar balance.', source: higgsApi },
    ],
    api: { status: 'Public developer product', detail: 'The Higgsfield API uses API keys and separate per-generation billing. Web subscription credits do not fund these requests.', sources: [higgsApi] },
    mcp: { status: 'Official server documented', detail: 'MCP connects an AI agent to the existing Higgsfield account. Automated generations consume plan credits; web unlimited offers do not carry over.', sources: [higgsMcp, higgsCredits] },
    setup: 'Separate API billing from MCP subscription credits. Check model availability, active subscription, connected workspace and the credit cost of automated generations.',
  },
  'ATI-005': {
    summary: 'HighLevel offers a REST API, webhooks and an official MCP server. Its workflow agents can also connect to external MCP tools.',
    connections: [
      { name: 'Custom CRM, messaging and calendar workflows', route: 'API + webhooks', detail: 'Public developer docs cover contacts, conversations, calendars, opportunities and event notifications.', source: highApi },
      { name: 'Claude, Codex and compatible assistants', route: 'Official MCP server', detail: 'Authorized assistants can discover and run supported operations within selected sub-accounts.', source: highMcp },
      { name: 'External tools in HighLevel workflows', route: 'MCP client', detail: 'Workflow AI agents can discover and use tools from separately connected MCP servers.', source: highTools },
    ],
    api: { status: 'Public reference available', detail: 'REST APIs and webhooks are documented. Authentication supports OAuth or private integration tokens, with access appropriate to the integration.', sources: [highApi] },
    mcp: { status: 'Official server + external tools', detail: 'The LeadConnector MCP server exposes HighLevel operations. Workflow MCP connections let HighLevel agents use other providers’ tools.', sources: [highMcp, highTools] },
    setup: 'Confirm sub-account boundaries, granted scopes, plan requirements and third-party subscriptions. The tools available in a specific connection depend on its permissions.',
  },
  'ATI-006': {
    summary: 'HubSpot supports Marketplace apps, custom APIs and webhooks, plus a remote MCP server for authorized CRM access.',
    connections: [
      { name: 'HubSpot Marketplace apps', route: 'App ecosystem', detail: 'The developer platform supports private integrations and Marketplace-distributed apps.', source: hubApi },
      { name: 'Custom CRM workflows', route: 'API + webhooks', detail: 'Build integrations using documented REST APIs, webhooks and OAuth.', source: hubApi },
      { name: 'AI assistants', route: 'Official remote MCP', detail: 'Query or update supported CRM records subject to the connected user’s permissions.', source: hubMcp },
    ],
    api: { status: 'Public reference available', detail: 'HubSpot documents REST APIs, webhooks and authentication for custom and distributed integrations.', sources: [hubApi] },
    mcp: { status: 'Official server documented', detail: 'The remote HubSpot MCP server accesses account data. Its separate developer MCP helps build apps and CMS assets; those are different use cases.', sources: [hubMcp] },
    setup: 'Confirm account tier, OAuth permissions, supported objects and Sensitive Data restrictions. A HubSpot app listing does not establish compatibility with your AMS.',
  },
  'ATI-066': {
    summary: 'InsuredMine lists AMS, communication and Zapier integrations, and documents an MCP connector for ChatGPT and Claude.',
    connections: [
      { name: 'Applied Epic, AMS360, HawkSoft and NowCerts', route: 'AMS integrations', detail: 'These appear in the vendor’s integration directory. Fields and sync behavior vary by AMS.', source: im },
      { name: 'Zapier and communication tools', route: 'Middleware + app connections', detail: 'The directory lists Zapier, RingCentral and Lightspeed Voice among its connections.', source: im },
      { name: 'ChatGPT and Claude', route: 'Vendor MCP connector', detail: 'Documented actions include reading CRM data and creating or updating supported records. Updates are limited to AMS non-synced data.', source: imActions },
    ],
    api: { status: 'Mentioned; access unconfirmed', detail: 'Vendor documentation defines an InsuredMine API and API keys. A complete self-service endpoint reference and customer access terms were not established here.', sources: [imApi] },
    mcp: { status: 'Vendor connector documented', detail: 'The vendor provides OAuth connector setup and a Phase 2 action guide. Admin setup, user permissions and the non-synced-data update restriction apply.', sources: [imMcp, imActions] },
    setup: 'Confirm your AMS-specific sync direction and field coverage. MCP updates to non-synced records must not be treated as permission to write changes through to the AMS.',
  },
  'ATI-002': {
    summary: 'Outmarket documents AMS integrations, while its Lite plan explicitly excludes AMS connections.',
    connections: [
      { name: 'Applied Epic and AMS360', route: 'Vendor AMS integrations', detail: 'Outmarket states it can read documents and records and write supported outputs back. These are vendor claims, without an account-level test here.', source: out },
      { name: 'HawkSoft and Nexsure', route: 'Vendor AMS integrations', detail: 'Both are named in the integration FAQ. Confirm exact records, direction and plan availability.', source: out },
    ],
    api: { status: 'Customer API access unconfirmed', detail: 'The site describes SDK/API-based AMS connections. That does not establish a public Outmarket API for customers to build against.', sources: [out] },
    mcp: { status: 'Official server not established', detail: 'An Outmarket-operated MCP server was not established from the reviewed integration and plan pages.', sources: [out, outPrice] },
    setup: 'Do not combine the Lite price with Enterprise integration claims. Confirm the contracted plan, AMS permissions, supported write-back and implementation costs.',
  },
  'ATI-158': {
    summary: 'Zapier connects applications through triggers and actions, can call external APIs, and provides both an MCP server and an MCP Client integration.',
    connections: [
      { name: 'Application triggers and actions', route: 'Middleware', detail: 'Zapier runs supported actions using connected app accounts. Available fields depend on each connector.', source: zapMcp },
      { name: 'Services without a dedicated connector', route: 'API requests + webhooks', detail: 'API by Zapier and Webhooks by Zapier can call external endpoints with supported authentication.', source: zapApi },
      { name: 'AI assistants and external MCP servers', route: 'MCP server + client', detail: 'Expose connected actions to an assistant, or use the beta MCP Client to call another server from Zapier.', source: zapClient },
    ],
    api: { status: 'API request tools documented', detail: 'API by Zapier supports OAuth and API-key connections; Webhooks by Zapier handles supported HTTP requests and incoming hooks. This is access to other services’ APIs.', sources: [zapApi] },
    mcp: { status: 'Official server + client', detail: 'Zapier MCP exposes connected-app actions to compatible assistants. The separate MCP Client integration can connect Zapier workflows to remote servers and is marked beta.', sources: [zapMcp, zapClient] },
    setup: 'Check the precise app action, field mappings, permissions, failure handling and current task accounting. MCP server access does not fill gaps in the underlying app connector.',
  },
};

export function connectivitySources(profile: Connectivity): Source[] {
  return [...new Map([
    ...profile.connections.map(c => c.source), ...profile.api.sources, ...profile.mcp.sources,
  ].map(s => [s.url, s])).values()];
}
