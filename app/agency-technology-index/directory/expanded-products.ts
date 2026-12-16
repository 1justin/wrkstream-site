// Public-source directory expansion v1, reviewed 2026-12-16.
// Original inventory IDs and the original twelve profiles remain preserved.
import type { Product } from './data';
import type { Connectivity } from './connectivity';

export const expandedProducts: Product[] = [
  {
    "id": "ATI-174",
    "slug": "applied-epic",
    "name": "Applied Epic",
    "parent": "Applied Systems",
    "aliases": [
      "Epic AMS",
      "Applied Systems Epic"
    ],
    "category": "Agency management system",
    "need": "policies",
    "insurance": true,
    "summary": "An agency management system bringing client, policy, sales and financial work into one platform across P&C and benefits.",
    "use": "Coordinate policy administration, servicing, accounting, reporting and sales across agency teams and locations.",
    "fit": "Established agencies managing multiple lines, departments or locations. This is an editorial fit assessment, not a measured customer outcome.",
    "limits": "Migration, historical data, role configuration and staff adoption affect implementation. Verify what your proposed package includes rather than assuming every marketed capability is standard.",
    "priceSummary": "No public amount verified",
    "priceContext": "Sales-led offer. Package and implementation costs need confirmation.",
    "prices": [],
    "priceLimits": "The reviewed public product page does not establish a subscription or implementation total. Confirm named users, modules, conversion, training and the exact integration route. Applied's API article describes SDK/API licensing, while its certified-vendor program says certified connections need no additional Applied purchase; those are different routes.",
    "official": "https://www1.appliedsystems.com/en-us/platform/applied-epic/",
    "sources": [
      {
        "title": "Applied Epic product and implementation FAQ",
        "url": "https://www1.appliedsystems.com/en-us/platform/applied-epic/"
      },
      {
        "title": "Applied Epic API capabilities and licensing",
        "url": "https://prod.appliedsystems.com/en-us/blog/posts/applied-epic-api-insurance-software-integration/"
      },
      {
        "title": "Applied certified-vendor integration program",
        "url": "https://www1.appliedsystems.com/en-us/company/ecosystem/certified-vendors/"
      }
    ]
  },
  {
    "id": "ATI-111",
    "slug": "ams360",
    "name": "AMS360",
    "parent": "Vertafore",
    "aliases": [
      "Vertafore AMS360"
    ],
    "category": "Agency management system",
    "need": "policies",
    "insurance": true,
    "summary": "An agency management system covering policy servicing, agency accounting, documents and reporting.",
    "use": "Keep client and policy records, manage renewals, track commissions and run agency financial workflows.",
    "fit": "Independent agencies evaluating an operational system with policy and accounting depth.",
    "limits": "Related Vertafore products and integrations have their own eligibility and configuration. Vendor performance claims are not independently tested here.",
    "priceSummary": "Not verified",
    "priceContext": "A comparable subscription and implementation total was not established.",
    "prices": [],
    "priceLimits": "Confirm users, package, migration, training, connected products and any integration fees in the proposed order. Public API setup documentation does not establish the full cost of an integration.",
    "official": "https://www.vertafore.com/products/agency-management-software/ams360",
    "sources": [
      {
        "title": "AMS360 product and core workflows",
        "url": "https://www.vertafore.com/products/agency-management-software/ams360"
      },
      {
        "title": "AMS360 Web Service API setup",
        "url": "https://help.vertafore.com/AMS360/content/contextsensitive/download-integration/cswebserviceapisetup.htm"
      },
      {
        "title": "AMS360 APIs and outbound notifications",
        "url": "https://help.vertafore.com/AMS360/content/contextsensitive/system_admin/csons101generalhelppage.htm"
      }
    ]
  },
  {
    "id": "ATI-116",
    "slug": "qqcatalyst",
    "name": "QQCatalyst",
    "parent": "Vertafore",
    "aliases": [
      "QQ Catalyst",
      "Vertafore QQCatalyst"
    ],
    "category": "Agency management system",
    "need": "policies",
    "insurance": true,
    "summary": "A cloud agency management system for client and policy records, daily tasks, marketing and sales pipelines.",
    "use": "Organize client and policy information, track service tasks and manage prospect follow-up.",
    "fit": "Independent agencies evaluating a cloud AMS with built-in sales and servicing workflows.",
    "limits": "Do not assume the APIs, features or accounting capabilities of AMS360 apply to QQCatalyst; Vertafore documents them as separate products.",
    "priceSummary": "Not verified",
    "priceContext": "Subscription, user and implementation costs remain unestablished.",
    "prices": [],
    "priceLimits": "Confirm subscription scope, users, data conversion, training, required add-ons and partner charges. A public API reference is not a published price schedule.",
    "official": "https://www.vertafore.com/products/insurance-management-software/qqcatalyst",
    "sources": [
      {
        "title": "QQCatalyst product",
        "url": "https://www.vertafore.com/products/insurance-management-software/qqcatalyst"
      },
      {
        "title": "QQCatalyst API getting started",
        "url": "https://api.qqcatalyst.com/"
      },
      {
        "title": "QQCatalyst developer access and authentication guide",
        "url": "https://api.qqcatalyst.com/Home/ApiHelpGuide"
      }
    ]
  },
  {
    "id": "ATI-112",
    "slug": "partner-platform",
    "name": "Partner Platform",
    "parent": "Zywave",
    "aliases": [
      "SIS Partner Platform",
      "Partner XE",
      "PartnerXE"
    ],
    "category": "Agency management system",
    "need": "policies",
    "insurance": true,
    "summary": "An agency management system for commercial and mixed-line agencies, combining policy records, accounting, documents and reporting.",
    "use": "Coordinate commercial account servicing, policy information, document control and agency accounting.",
    "fit": "Commercial and mixed-line P&C agencies evaluating a central operational system.",
    "limits": "An integration into Zywave Core is a connection to the wider Zywave ecosystem, not proof that every Partner Platform field or operation is exposed.",
    "priceSummary": "Not verified",
    "priceContext": "No comparable subscription or implementation total established.",
    "prices": [],
    "priceLimits": "Confirm the order, users, implementation, data conversion, connected products and add-on licenses. Do not use the vendor's comparative savings claims as a quoted price.",
    "official": "https://www.zywave.com/products/partner-platform/",
    "sources": [
      {
        "title": "Zywave Partner Platform product",
        "url": "https://www.zywave.com/products/partner-platform/"
      },
      {
        "title": "Zywave Summer 2026 product connectivity release",
        "url": "https://www.zywave.com/blog/zywave-summer-2026-product-release-new-ai-agents-carrier-connections-and-smarter-quoting/"
      },
      {
        "title": "Zywave Fall 2026 product changes and license requirements",
        "url": "https://www.zywave.com/blog/whats-new-in-zywave-less-busywork-more-growth/"
      }
    ]
  },
  {
    "id": "ATI-115",
    "slug": "agencybloc",
    "name": "AgencyBloc AMS+",
    "parent": "AgencyBloc",
    "aliases": [
      "AgencyBloc",
      "AMS+",
      "AgencyBloc Plus Suite"
    ],
    "category": "Health and benefits agency management",
    "need": "policies",
    "insurance": true,
    "summary": "An agency management system and CRM for health, life, Medicare and group benefits agencies.",
    "use": "Manage leads, clients, policies and activities alongside supported quoting and enrollment tools.",
    "fit": "Health, life, senior and benefits agencies evaluating industry-specific management and sales workflows.",
    "limits": "The focus differs from a general P&C AMS. Commissions+, Engage+ and Quote+ are separate suite products rather than automatically included in every AMS+ plan.",
    "priceSummary": "From $109 / user / month",
    "priceContext": "AMS+ Grow starting price, not a complete agency quote.",
    "prices": [
      {
        "plan": "AMS+ Grow",
        "amount": 109,
        "unit": "user / month",
        "basis": "Starting monthly price",
        "note": "The FAQ establishes the per-user unit; actual package and organization pricing varies.",
        "source": {
          "title": "AgencyBloc pricing FAQ",
          "url": "https://www.agencybloc.com/faqs/"
        }
      }
    ],
    "priceLimits": "Confirm billed term, user count, onboarding and separate suite products. The pricing matrix includes Zapier on Accelerate and Elevate, but not Grow; do not combine the entry price with higher-package functionality.",
    "official": "https://www.agencybloc.com/",
    "sources": [
      {
        "title": "AgencyBloc product suite",
        "url": "https://www.agencybloc.com/"
      },
      {
        "title": "AgencyBloc pricing and plan matrix",
        "url": "https://www.agencybloc.com/pricing/"
      },
      {
        "title": "AgencyBloc pricing and product FAQ",
        "url": "https://www.agencybloc.com/faqs/"
      },
      {
        "title": "AMS+ integrations",
        "url": "https://www.agencybloc.com/agency-management-system/integrations/"
      }
    ]
  },
  {
    "id": "ATI-117",
    "slug": "better-agency",
    "name": "Better Agency",
    "parent": "GloveBox",
    "aliases": [
      "BetterAgency"
    ],
    "category": "Insurance CRM",
    "need": "leads",
    "insurance": true,
    "summary": "An insurance CRM for sales, service, claims and renewal follow-up alongside an existing AMS.",
    "use": "Manage sales pipelines, shared tasks, client communications and insurance-focused automation campaigns.",
    "fit": "P&C agencies looking for a relationship and follow-up layer while retaining their policy system.",
    "limits": "The current vendor site explicitly distinguishes the CRM from an AMS. An advertised connection or workflow does not establish full policy synchronization.",
    "priceSummary": "$149 / month",
    "priceContext": "Solo plan for one person; Team starts at $179 for two.",
    "prices": [
      {
        "plan": "Solo",
        "amount": 149,
        "unit": "month",
        "basis": "Monthly, one seat",
        "source": {
          "title": "Better Agency pricing",
          "url": "https://www.betteragency.io/pricing/"
        }
      },
      {
        "plan": "Team",
        "amount": 179,
        "unit": "month",
        "basis": "Monthly, two seats",
        "source": {
          "title": "Better Agency pricing",
          "url": "https://www.betteragency.io/pricing/"
        }
      },
      {
        "plan": "Additional Team seat",
        "amount": 49,
        "unit": "additional seat / month",
        "basis": "Monthly, after the first two seats",
        "source": {
          "title": "Better Agency pricing",
          "url": "https://www.betteragency.io/pricing/"
        }
      }
    ],
    "priceLimits": "Annual prepayment is advertised at a 10% discount. Confirm billing choice, messaging costs, imports and current software agreement. Website terms identify GloveBox ownership but do not replace the customer software agreement.",
    "official": "https://www.betteragency.io/",
    "sources": [
      {
        "title": "Better Agency CRM platform and AMS distinction",
        "url": "https://www.betteragency.io/"
      },
      {
        "title": "Better Agency pricing and seats",
        "url": "https://www.betteragency.io/pricing/"
      },
      {
        "title": "Better Agency ownership and website terms",
        "url": "https://www.betteragency.io/terms/"
      },
      {
        "title": "Better Agency connector and MCP route through Zapier",
        "url": "https://zapier.com/apps/better-agency/integrations"
      }
    ]
  },
  {
    "id": "ATI-113",
    "slug": "momentum-amp",
    "name": "Momentum AMP",
    "parent": "NowCerts, Inc., doing business as Momentum AMP",
    "aliases": [
      "NowCerts",
      "Momentum AMS",
      "Momentum by NowCerts"
    ],
    "category": "Agency management system",
    "need": "policies",
    "insurance": true,
    "summary": "The agency management platform formerly called NowCerts, with policy, renewal, commission and claims workflows.",
    "use": "Manage personal and commercial lines, records and servicing, with optional quoting, automation and connected tools.",
    "fit": "Independent agencies evaluating an AMS with published package pricing and documented API and MCP options.",
    "limits": "Momentum AMS, Connect, higher Stack packages and InsuranceAgency.AI have different pricing and entitlements. Rebranding does not justify counting NowCerts as a separate competing product.",
    "priceSummary": "$1,285 / year",
    "priceContext": "Core Stack, billed annually, one base user. Monthly-equivalent headline is rounded.",
    "prices": [
      {
        "plan": "Core Stack annual",
        "amount": 1285,
        "unit": "agency / year",
        "basis": "Billed annually, one base user",
        "note": "Use the explicit billed total rather than multiplying the rounded $107/month headline.",
        "source": {
          "title": "Momentum AMP pricing",
          "url": "https://momentumamp.com/pricing"
        }
      },
      {
        "plan": "Growth Stack annual",
        "amount": 4309,
        "unit": "agency / year",
        "basis": "Billed annually, two base users per product",
        "source": {
          "title": "Momentum AMP pricing",
          "url": "https://momentumamp.com/pricing"
        }
      },
      {
        "plan": "Scale Stack annual",
        "amount": 10454,
        "unit": "agency / year",
        "basis": "Billed annually, five base users per product",
        "source": {
          "title": "Momentum AMP pricing",
          "url": "https://momentumamp.com/pricing"
        }
      }
    ],
    "priceLimits": "Check user steps, Connect allowances and overages, IVANS download costs and optional products. Core lists Connect from $99/month as an add-on. InsuranceAgency.AI is separately priced and must not be assumed included in the entry Stack. Annual prepayment is a 12-month commitment without a prorated early-cancellation refund.",
    "official": "https://momentumamp.com/ams",
    "sources": [
      {
        "title": "Momentum AMS product and app connections",
        "url": "https://momentumamp.com/ams"
      },
      {
        "title": "NowCerts to Momentum AMP brand history",
        "url": "https://momentumamp.com/about"
      },
      {
        "title": "Momentum AMP pricing and terms",
        "url": "https://momentumamp.com/pricing"
      },
      {
        "title": "Momentum Connect API and webhooks",
        "url": "https://momentumamp.com/connect"
      },
      {
        "title": "Momentum MCP access guide",
        "url": "https://support.momentumamp.com/support/solutions/articles/156000384928-momentum-ams-mcp-api-ai-assistant-integration-guide"
      }
    ]
  },
  {
    "id": "ATI-041",
    "slug": "agency-revolution",
    "name": "Agency Revolution Fuse",
    "parent": "Agency Revolution",
    "aliases": [
      "Agency Revolution",
      "Fuse"
    ],
    "category": "Insurance marketing automation",
    "need": "marketing",
    "insurance": true,
    "summary": "AMS-connected marketing automation for insurance agencies, with campaigns, a sales pipeline and client engagement tools.",
    "use": "Automate client communications, follow-up and cross-sell campaigns using agency data.",
    "fit": "Independent insurance agencies seeking marketing automation alongside an existing AMS.",
    "limits": "This profile covers Fuse. Website products, managed marketing services and paid add-ons are separate offers.",
    "priceSummary": "From $249 / month",
    "priceContext": "Fuse, plus $500 setup.",
    "prices": [
      {
        "plan": "Fuse starting subscription",
        "amount": 249,
        "unit": "agency / month",
        "basis": "Published starting monthly price",
        "source": {
          "title": "Agency Revolution Fuse features, pricing and AMS connections",
          "url": "https://agencyrevolution.com/insurance-marketing-automation/"
        }
      },
      {
        "plan": "Fuse setup",
        "amount": 500,
        "unit": "agency, one time",
        "basis": "One-time setup",
        "source": {
          "title": "Agency Revolution Fuse features, pricing and AMS connections",
          "url": "https://agencyrevolution.com/insurance-marketing-automation/"
        }
      },
      {
        "plan": "Fuse + DIFM starting subscription",
        "amount": 649,
        "unit": "agency / month",
        "basis": "Published starting monthly price",
        "note": "Managed-marketing package; $500 setup also applies.",
        "source": {
          "title": "Agency Revolution Fuse features, pricing and AMS connections",
          "url": "https://agencyrevolution.com/insurance-marketing-automation/"
        }
      }
    ],
    "priceLimits": "Starting prices are not a complete agency quote. Texting and social media are listed as paid add-ons. Confirm contract term, included contacts, messaging limits, AMS connection and any additional service charges.",
    "official": "https://agencyrevolution.com/insurance-marketing-automation/",
    "sources": [
      {
        "title": "Agency Revolution Fuse features, pricing and AMS connections",
        "url": "https://agencyrevolution.com/insurance-marketing-automation/"
      },
      {
        "title": "Fuse outbound Zapier connection",
        "url": "https://help.agencyrevolution.com/en/articles/3612195-connecting-to-zapier"
      }
    ]
  },
  {
    "id": "ATI-048",
    "slug": "levitate",
    "name": "Levitate",
    "parent": "Levitate",
    "aliases": [],
    "category": "Relationship marketing",
    "need": "marketing",
    "insurance": false,
    "summary": "Relationship marketing and client-engagement software for small businesses, including insurance agencies.",
    "use": "Coordinate client outreach, campaigns, follow-up and relationship information with content and human support.",
    "fit": "Agencies seeking relationship-based marketing connected to their existing records, with a dedicated Success Specialist.",
    "limits": "The platform serves several industries. Its public plan is sales-priced; optional website, advertising and card services can change the total cost.",
    "priceSummary": "Contact sales for pricing",
    "priceContext": "Current platform plan has no verified numeric subscription amount.",
    "prices": [],
    "priceLimits": "The plans page directs buyers to sales. Handwritten cards are priced per card; website and advertising services are add-ons. Confirm total subscription, included usage and implementation. No numeric subscription amount is asserted.",
    "official": "https://www.levitate.ai/",
    "sources": [
      {
        "title": "Levitate platform plans",
        "url": "https://www.levitate.ai/plans"
      },
      {
        "title": "Levitate integrations",
        "url": "https://www.levitate.ai/integrations"
      },
      {
        "title": "Levitate Public API",
        "url": "https://help.levitate.ai/article/735-levitate-public-api"
      },
      {
        "title": "Levitate MCP server setup and limitations",
        "url": "https://help.levitate.ai/article/589-levitate-mcp-server"
      }
    ]
  },
  {
    "id": "ATI-045",
    "slug": "clientcircle",
    "name": "ClientCircle",
    "parent": "Rocket Referrals LLC d/b/a ClientCircle",
    "aliases": [
      "Rocket Referrals"
    ],
    "category": "Insurance CRM and engagement",
    "need": "marketing",
    "insurance": true,
    "summary": "Insurance-focused CRM, sales and service workflows with marketing automation, reviews and client feedback.",
    "use": "Manage relationships and pipelines, automate communications and collect client feedback alongside an AMS.",
    "fit": "Insurance agencies seeking a combined engagement and workflow platform that can use AMS data.",
    "limits": "The product suite spans several services. A selected feature set and data integration need to be confirmed for the agency’s plan.",
    "priceSummary": "Plan priced with vendor",
    "priceContext": "Monthly and annual plans are offered; amount not verified.",
    "prices": [],
    "priceLimits": "The plans page uses a feature-selection and contact process rather than a verified public price table. Confirm users, selected features, term, setup, communications and integration costs.",
    "official": "https://www.clientcircle.com/",
    "sources": [
      {
        "title": "ClientCircle products",
        "url": "https://www.clientcircle.com/"
      },
      {
        "title": "ClientCircle plan selection",
        "url": "https://www.clientcircle.com/plans"
      },
      {
        "title": "ClientCircle integration directory and API",
        "url": "https://www.clientcircle.com/integrations"
      },
      {
        "title": "ClientCircle custom API and Zapier connections",
        "url": "https://www.clientcircle.com/feature/insurance-integrations"
      },
      {
        "title": "ClientCircle operator and brand identity",
        "url": "https://www.clientcircle.com/terms"
      }
    ]
  },
  {
    "id": "ATI-081",
    "slug": "lightspeed-voice",
    "name": "Lightspeed Voice",
    "parent": "Lightspeed Voice",
    "aliases": [
      "Lightspeed",
      "NOVA",
      "NOVA Pro"
    ],
    "category": "Business phone and communications",
    "need": "communications",
    "insurance": false,
    "summary": "A business phone and texting platform with agency-software connections and optional AI call insights.",
    "use": "Handle customer calls and texts, connect call history to business records and review conversations with supported AI features.",
    "fit": "Agencies evaluating phone-system replacement or better call logging with their specific AMS or CRM.",
    "limits": "Lightspeed Voice is the communications product, not Lightspeed retail POS. AI capabilities and integration setup depend on the selected services.",
    "priceSummary": "Not verified",
    "priceContext": "The public integration page directs buyers to Get Pricing.",
    "prices": [],
    "priceLimits": "No numeric subscription, phone-seat, device, messaging or AI add-on amount was established from the reviewed public pages. Request a complete scope and term before budgeting.",
    "official": "https://www.lightspeedvoice.com/",
    "sources": [
      {
        "title": "Lightspeed Voice platform",
        "url": "https://www.lightspeedvoice.com/"
      },
      {
        "title": "Lightspeed Voice integration directory",
        "url": "https://www.lightspeedvoice.com/integrations"
      },
      {
        "title": "Lightspeed Voice HawkSoft integration setup",
        "url": "https://www.lightspeedvoice.com/knowledge-base/hawksoft-integration-setup"
      }
    ]
  },
  {
    "id": "ATI-034",
    "slug": "ringcentral",
    "name": "RingCentral RingEX",
    "parent": "RingCentral",
    "aliases": [
      "RingCentral",
      "RingEX"
    ],
    "category": "Business phone and communications",
    "need": "communications",
    "insurance": false,
    "summary": "Business calling, meetings and messaging, with app integrations, APIs and AI-assistant connections.",
    "use": "Provide team phone and messaging services and connect supported communications data to business applications.",
    "fit": "Agencies comparing a general business communications platform with their required CRM, AMS and call-handling setup.",
    "limits": "This profile covers RingEX. Contact-center, AI Receptionist and other RingCentral products or add-ons have different pricing and requirements.",
    "priceSummary": "From $20 / user / month",
    "priceContext": "RingEX Core displayed annual-payment rate; monthly option $30.",
    "prices": [
      {
        "plan": "RingEX Core monthly",
        "amount": 30,
        "unit": "user / month",
        "basis": "Paid monthly, displayed U.S. price",
        "source": {
          "title": "RingCentral RingEX plans and pricing",
          "url": "https://www.ringcentral.com/pricing/business-phone"
        }
      },
      {
        "plan": "RingEX Core annual equivalent",
        "amount": 240,
        "unit": "user / year",
        "basis": "Calculated annual base",
        "calculated": true,
        "note": "Displayed $20/user/month paid annually × 12. Actual quote depends on selected users and terms.",
        "source": {
          "title": "RingCentral RingEX plans and pricing",
          "url": "https://www.ringcentral.com/pricing/business-phone"
        }
      }
    ],
    "priceLimits": "Displayed U.S. base offer; user count, taxes, telecom fees, international usage, SMS and add-ons can change the total. Advanced-tier CRM integrations should not be assumed included with Core.",
    "official": "https://www.ringcentral.com/",
    "sources": [
      {
        "title": "RingCentral RingEX plans and pricing",
        "url": "https://www.ringcentral.com/pricing/business-phone"
      },
      {
        "title": "RingCentral API access and developer plans",
        "url": "https://developers.ringcentral.com/pricing"
      },
      {
        "title": "RingCentral MCP server registry and release status",
        "url": "https://developers.ringcentral.com/mcp/servers/"
      }
    ]
  },
  {
    "id": "ATI-031",
    "slug": "jotform",
    "name": "Jotform",
    "parent": "Jotform Inc.",
    "aliases": [
      "JotForm"
    ],
    "category": "Forms and intake",
    "need": "intake",
    "insurance": false,
    "summary": "A general form-building and intake platform with submissions, workflows and connections to other applications.",
    "use": "Collect prospect or client information through online forms and route supported submissions to other tools.",
    "fit": "Agencies designing a defined intake workflow that fits the platform’s plan limits and their data requirements.",
    "limits": "A form connection does not establish complete insurance quoting, AMS ownership mapping or suitability for every sensitive-data use case.",
    "priceSummary": "Free plan; paid plans available",
    "priceContext": "Starter: 5 forms, 100 monthly submissions, 1 user.",
    "prices": [
      {
        "plan": "Starter",
        "amount": 0,
        "unit": "individual account",
        "basis": "Free plan",
        "note": "5 forms, 100 monthly submissions, 1 user; Jotform branding and other limits apply.",
        "source": {
          "title": "Jotform plans and limits",
          "url": "https://www.jotform.com/pricing/"
        }
      },
      {
        "plan": "Bronze monthly",
        "amount": 39,
        "unit": "individual account / month",
        "basis": "Monthly list price",
        "note": "25 forms, 1,000 monthly submissions, 1 user. Temporary annual sale excluded.",
        "source": {
          "title": "Jotform plans and limits",
          "url": "https://www.jotform.com/pricing/"
        }
      },
      {
        "plan": "Bronze annual equivalent",
        "amount": 408,
        "unit": "individual account / year",
        "basis": "Calculated annual base",
        "calculated": true,
        "note": "Published $34/month billed annually × 12. Temporary sale excluded.",
        "source": {
          "title": "Jotform plans and limits",
          "url": "https://www.jotform.com/pricing/"
        }
      }
    ],
    "priceLimits": "Starter and Bronze are individual plans, not multiuser agency pricing. Storage, submissions, signed documents and AI limits vary; HIPAA features are not included on these two plans. Confirm required paid tier and any Enterprise requirements.",
    "official": "https://www.jotform.com/",
    "sources": [
      {
        "title": "Jotform plans and limits",
        "url": "https://www.jotform.com/pricing/"
      },
      {
        "title": "Jotform API and webhooks",
        "url": "https://www.jotform.com/products/smart-pdf-forms/features/forms/forms-api-webhooks/"
      },
      {
        "title": "Jotform developer MCP overview",
        "url": "https://www.jotform.com/developers/mcp/"
      }
    ]
  },
  {
    "id": "ATI-161",
    "slug": "ivans-exchange",
    "name": "Ivans Exchange",
    "parent": "Ivans / Applied Systems",
    "aliases": [
      "IVANS",
      "Ivans"
    ],
    "category": "Carrier download connectivity",
    "need": "automation",
    "insurance": true,
    "summary": "An agency dashboard for managing carrier and MGA download connections and identifying additional download opportunities.",
    "use": "Review download activity, connection availability and policy-data delivery to an agency management system.",
    "fit": "Independent agencies managing carrier downloads through the Ivans Network and a compatible AMS.",
    "limits": "This profile scopes the inventory’s IVANS brand entry to Ivans Exchange for agencies. It does not price or assess the entire Ivans product family.",
    "priceSummary": "No additional Exchange fee",
    "priceContext": "Vendor says complimentary; Citizens Florida fee exception may apply.",
    "prices": [
      {
        "plan": "Ivans Exchange for agents",
        "amount": 0,
        "unit": "agency Exchange access",
        "basis": "No additional charge stated",
        "note": "Vendor notes a fee may apply for Citizens Insurance of Florida. This does not price every Ivans service.",
        "source": {
          "title": "Ivans Exchange for agents, access and fees",
          "url": "https://www.ivans.com/for-agents/products/ivans-exchange/"
        }
      }
    ],
    "priceLimits": "The complimentary statement concerns Exchange for agents. Confirm any carrier-specific exception, underlying AMS charges and other Ivans products separately.",
    "official": "https://www.ivans.com/for-agents/products/ivans-exchange/",
    "sources": [
      {
        "title": "Ivans Exchange for agents, access and fees",
        "url": "https://www.ivans.com/for-agents/products/ivans-exchange/"
      },
      {
        "title": "Ivans File Transfer API and Transfer Manager",
        "url": "https://www.ivans.com/transfer-manager/"
      },
      {
        "title": "About Ivans",
        "url": "https://www.ivans.com/about-us/about-ivans/"
      }
    ]
  }
];

export const expandedConnectivity: Record<string, Connectivity> = {
  "ATI-174": {
    "summary": "Epic supports Applied and third-party connections. Public material describes APIs, SDK licensing and a separate certified-vendor integration program.",
    "connections": [
      {
        "name": "Ivans carrier connectivity",
        "route": "Carrier data exchange",
        "detail": "Applied describes Ivans as the carrier download and data-exchange route connected with Epic.",
        "source": {
          "title": "Applied Epic carrier-connectivity FAQ",
          "url": "https://www1.appliedsystems.com/en-us/platform/applied-epic/"
        }
      },
      {
        "name": "Client, contact and attachment workflows",
        "route": "Licensed API / SDK",
        "detail": "Applied documents client and contact lookups and attachment workflows, including links to accounts and activities.",
        "source": {
          "title": "Applied Epic API examples",
          "url": "https://prod.appliedsystems.com/en-us/blog/posts/applied-epic-api-insurance-software-integration/"
        }
      },
      {
        "name": "Certified third-party vendors",
        "route": "Certified integration program",
        "detail": "Applied says certified connections need no additional Applied purchase. Partner subscription and implementation costs still need confirmation.",
        "source": {
          "title": "Applied certified-vendor program",
          "url": "https://www1.appliedsystems.com/en-us/company/ecosystem/certified-vendors/"
        }
      }
    ],
    "api": {
      "status": "Licensed API / SDK documented",
      "detail": "Applied describes APIs for client, contact and attachment workflows. Its API article specifies SDK/API and utility licensing; confirm the requirements for your chosen connection.",
      "sources": [
        {
          "title": "Epic API access and examples",
          "url": "https://prod.appliedsystems.com/en-us/blog/posts/applied-epic-api-insurance-software-integration/"
        }
      ]
    },
    "mcp": {
      "status": "Official server not established",
      "detail": "The reviewed Applied product, API and partner pages do not establish an Applied-operated Epic MCP server. An individual partner's AI connector would be a separate route.",
      "sources": [
        {
          "title": "Applied Epic product and API overview",
          "url": "https://www1.appliedsystems.com/en-us/platform/applied-epic/"
        },
        {
          "title": "Applied integration program",
          "url": "https://www1.appliedsystems.com/en-us/company/ecosystem/certified-vendors/"
        }
      ]
    },
    "setup": "Confirm the licensed connection route, accessible records and methods, write-back behavior, user permissions and third-party costs. Public API support is not a successful test of an incoming lead, producer assignment or end-to-end agency workflow."
  },
  "ATI-111": {
    "summary": "AMS360 documents several API families and outbound change notifications, alongside Vertafore and third-party connections.",
    "connections": [
      {
        "name": "WorkSmart, Proposal Builder, RiskMatch and InsurLink",
        "route": "Vertafore product ecosystem",
        "detail": "These products appear as connections on the AMS360 page; confirm the separate licenses and records involved.",
        "source": {
          "title": "AMS360 product connections",
          "url": "https://www.vertafore.com/products/agency-management-software/ams360"
        }
      },
      {
        "name": "Custom and vendor applications",
        "route": "WSAPI, EMS, OData and notifications",
        "detail": "Authorized applications can use the documented API families; outbound notifications report supported record changes.",
        "source": {
          "title": "AMS360 API families and outbound notifications",
          "url": "https://help.vertafore.com/AMS360/content/contextsensitive/system_admin/csons101generalhelppage.htm"
        }
      }
    ],
    "api": {
      "status": "Public documentation; agency authorization",
      "detail": "WSAPI, EMS and OData are documented. Operations and entity permissions vary by API; the agency authorizes application access.",
      "sources": [
        {
          "title": "AMS360 Web Service API setup",
          "url": "https://help.vertafore.com/AMS360/content/contextsensitive/download-integration/cswebserviceapisetup.htm"
        },
        {
          "title": "AgencyOne API management and permissions",
          "url": "https://help.vertafore.com/AMS360/content/gettingstarted/agencyone_experience/aoadministrationcenter.htm"
        }
      ]
    },
    "mcp": {
      "status": "Official server not established",
      "detail": "The reviewed Vertafore product and API sources did not establish an AMS360-operated MCP server. An API connection or a third party's MCP wrapper is a different route.",
      "sources": [
        {
          "title": "AMS360 product",
          "url": "https://www.vertafore.com/products/agency-management-software/ams360"
        },
        {
          "title": "AMS360 API families",
          "url": "https://help.vertafore.com/AMS360/content/contextsensitive/system_admin/csons101generalhelppage.htm"
        }
      ]
    },
    "setup": "Confirm API family and version, entity permissions, business-unit access, secure-customer rules, vendor entitlements and fees. Test the exact record and write-back behavior in an authorized account."
  },
  "ATI-116": {
    "summary": "QQCatalyst publishes an API reference with access through Vertafore's Orange Partner Program and agency authorization.",
    "connections": [
      {
        "name": "AgencyZoom",
        "route": "Direct integration listed by AgencyZoom",
        "detail": "The connector provider describes syncing leads, tasks and notes with QQCatalyst. Record scope and setup must be confirmed for the pairing.",
        "source": {
          "title": "AgencyZoom integration directory",
          "url": "https://www.agencyzoom.com/info/integrations"
        }
      },
      {
        "name": "Custom developer applications",
        "route": "Partner API",
        "detail": "Registered API partners receive credentials; each agency authorizes the application to access its account.",
        "source": {
          "title": "QQCatalyst API getting started",
          "url": "https://api.qqcatalyst.com/"
        }
      }
    ],
    "api": {
      "status": "Public reference; partner registration",
      "detail": "The developer guide documents partner access and OAuth Authorization Code authentication. Credentials and agency consent are required.",
      "sources": [
        {
          "title": "QQCatalyst API access guide",
          "url": "https://api.qqcatalyst.com/Home/ApiHelpGuide"
        }
      ]
    },
    "mcp": {
      "status": "Official server not established",
      "detail": "The reviewed QQCatalyst product and developer material did not establish a vendor-operated MCP server. Public API access does not itself prove MCP support.",
      "sources": [
        {
          "title": "QQCatalyst product",
          "url": "https://www.vertafore.com/products/insurance-management-software/qqcatalyst"
        },
        {
          "title": "QQCatalyst API",
          "url": "https://api.qqcatalyst.com/"
        }
      ]
    },
    "setup": "Confirm Orange Partner Program registration, callback configuration, agency authorization, allowed endpoints and connector fees. No authenticated integration was tested."
  },
  "ATI-112": {
    "summary": "Partner Platform has a direct TurboRater connection and links into Zywave Core. Broader Zywave AI and MCP access requires its own scope and license checks.",
    "connections": [
      {
        "name": "TurboRater",
        "route": "Direct two-way integration",
        "detail": "Zywave documents policy and quote data moving between TurboRater and Partner Platform.",
        "source": {
          "title": "Partner Platform and TurboRater",
          "url": "https://www.zywave.com/products/partner-platform/"
        }
      },
      {
        "name": "Zywave Core",
        "route": "Suite data connection",
        "detail": "The Fall 2026 release describes a nightly policy and contact sync requiring Partner Platform and Marketing Lead Generation AI licenses.",
        "source": {
          "title": "Zywave Fall 2026 connectivity requirements",
          "url": "https://www.zywave.com/blog/whats-new-in-zywave-less-busywork-more-growth/"
        }
      }
    ],
    "api": {
      "status": "Customer API access unconfirmed",
      "detail": "The reviewed Partner Platform product material documents integrations but does not establish a public self-service Partner Platform API. Other Zywave products' APIs should not be substituted.",
      "sources": [
        {
          "title": "Partner Platform product",
          "url": "https://www.zywave.com/products/partner-platform/"
        }
      ]
    },
    "mcp": {
      "status": "Via Zywave ecosystem; scope unconfirmed",
      "detail": "Zywave says Partner Platform data connected to Core can unlock MCP tools. The reviewed sources do not establish a standalone Partner Platform MCP endpoint or complete field/action coverage.",
      "sources": [
        {
          "title": "Zywave Summer 2026 Core and MCP connections",
          "url": "https://www.zywave.com/blog/zywave-summer-2026-product-release-new-ai-agents-carrier-connections-and-smarter-quoting/"
        },
        {
          "title": "Zywave Fall 2026 license requirements",
          "url": "https://www.zywave.com/blog/whats-new-in-zywave-less-busywork-more-growth/"
        }
      ]
    },
    "setup": "Confirm both product licenses, sync timing, field coverage and the precise MCP tools available through the Zywave connection. Do not treat a Core sync as direct access to every AMS operation."
  },
  "ATI-115": {
    "summary": "AMS+ connects to health and benefits quoting and enrollment tools, email/calendar services and automation routes including an open API.",
    "connections": [
      {
        "name": "SunFire, ConnectureDRX, HealthSherpa and Employee Navigator",
        "route": "Quoting and enrollment integrations",
        "detail": "These tools are named in the AMS+ integration directory; available data flows vary by pairing.",
        "source": {
          "title": "AgencyBloc AMS+ integrations",
          "url": "https://www.agencybloc.com/agency-management-system/integrations/"
        }
      },
      {
        "name": "Outlook and Zapier",
        "route": "Productivity and middleware",
        "detail": "The published package matrix includes Outlook sync. Zapier is listed on Accelerate and Elevate, not Grow.",
        "source": {
          "title": "AgencyBloc package matrix",
          "url": "https://www.agencybloc.com/pricing/"
        }
      }
    ],
    "api": {
      "status": "Open API documented",
      "detail": "AgencyBloc describes an open API for lead intake and custom integrations. Confirm access, available fields and documentation for your package.",
      "sources": [
        {
          "title": "AMS+ API and automation routes",
          "url": "https://www.agencybloc.com/agency-management-system/integrations/"
        }
      ]
    },
    "mcp": {
      "status": "Official server not established",
      "detail": "The reviewed AgencyBloc product, FAQ and integration sources did not establish an AgencyBloc-operated MCP server. Middleware automation is not proof of a native MCP server.",
      "sources": [
        {
          "title": "AgencyBloc FAQ",
          "url": "https://www.agencybloc.com/faqs/"
        },
        {
          "title": "AMS+ integrations",
          "url": "https://www.agencybloc.com/agency-management-system/integrations/"
        }
      ]
    },
    "setup": "Verify product package, API eligibility, each quoting platform subscription and the fields returned after enrollment. Separate suite products may require additional subscriptions."
  },
  "ATI-117": {
    "summary": "Better Agency's CRM is designed to work alongside an AMS. A Zapier connector provides a documented middleware path, including access through Zapier MCP.",
    "connections": [
      {
        "name": "Your agency's existing AMS",
        "route": "Relationship layer; exact handoff unconfirmed",
        "detail": "The vendor states the policy record remains in the AMS. Its public overview alone does not establish any particular live sync or field mapping.",
        "source": {
          "title": "Better Agency CRM versus AMS",
          "url": "https://www.betteragency.io/"
        }
      },
      {
        "name": "Zapier-connected workflows",
        "route": "Middleware connector",
        "detail": "Zapier lists Better Agency triggers and actions, with a route from compatible AI clients through Zapier MCP.",
        "source": {
          "title": "Better Agency on Zapier",
          "url": "https://zapier.com/apps/better-agency/integrations"
        }
      }
    ],
    "api": {
      "status": "Public customer API not established",
      "detail": "The reviewed Better Agency public pages did not establish a self-service customer API reference or access terms. The Zapier connector is separately documented.",
      "sources": [
        {
          "title": "Better Agency product",
          "url": "https://www.betteragency.io/"
        },
        {
          "title": "Better Agency Zapier connector",
          "url": "https://zapier.com/apps/better-agency/integrations"
        }
      ]
    },
    "mcp": {
      "status": "Via Zapier; native server unconfirmed",
      "detail": "Zapier documents exposing Better Agency actions to compatible AI clients through Zapier MCP. This is a middleware route, not evidence of a Better Agency-operated MCP server.",
      "sources": [
        {
          "title": "Better Agency connector and Zapier MCP",
          "url": "https://zapier.com/apps/better-agency/integrations"
        }
      ]
    },
    "setup": "Confirm account access, connector actions and ownership fields, Zapier plan/task costs, messaging charges and the AMS handoff. No end-to-end workflow has been executed here."
  },
  "ATI-113": {
    "summary": "Momentum Connect documents APIs and webhooks, while the official help center separately documents MCP access for AI assistants.",
    "connections": [
      {
        "name": "QuickBooks, Outlook, Google Workspace and Zapier",
        "route": "App connections listed by Momentum",
        "detail": "The AMS product page names these connections; confirm the exact records and permissions for the selected app.",
        "source": {
          "title": "Momentum AMS app connections",
          "url": "https://momentumamp.com/ams"
        }
      },
      {
        "name": "Custom applications and reporting",
        "route": "Momentum Connect API and webhooks",
        "detail": "Connect provides programmatic access to agency data, with package-specific request allowances.",
        "source": {
          "title": "Momentum Connect",
          "url": "https://momentumamp.com/connect"
        }
      },
      {
        "name": "Claude and compatible AI assistants",
        "route": "Official Momentum MCP access",
        "detail": "The help guide describes supported record and task tools. MCP access is separate from the standard AMS login and may need provisioning.",
        "source": {
          "title": "Momentum AMS MCP guide",
          "url": "https://support.momentumamp.com/support/solutions/articles/156000384928-momentum-ams-mcp-api-ai-assistant-integration-guide"
        }
      }
    ],
    "api": {
      "status": "Public API + webhooks documented",
      "detail": "Momentum Connect has public developer documentation and webhooks. Request allowances, extra requests and access vary by Stack package.",
      "sources": [
        {
          "title": "Momentum Connect API",
          "url": "https://momentumamp.com/connect"
        },
        {
          "title": "Momentum AMP public API reference",
          "url": "https://api.momentumamp.com/"
        }
      ]
    },
    "mcp": {
      "status": "Official MCP documented; provisioned access",
      "detail": "The vendor documents MCP tools for agency records and workflows, with access distinct from the normal AMS login. Confirm the supported client, credentials, permissions and provisioned tools.",
      "sources": [
        {
          "title": "Momentum AMS MCP access guide",
          "url": "https://support.momentumamp.com/support/solutions/articles/156000384928-momentum-ams-mcp-api-ai-assistant-integration-guide"
        }
      ]
    },
    "setup": "Confirm Stack entitlements, API request allowance, webhook configuration and separate MCP provisioning. API and MCP are distinct interfaces; successful documentation review is not a completed live workflow test."
  },
  "ATI-041": {
    "summary": "Fuse combines AMS data connections with a documented outbound Zapier route.",
    "connections": [
      {
        "name": "AMS360, Applied Epic and HawkSoft",
        "route": "Vendor AMS integrations",
        "detail": "Listed AMS connections use agency data for communications; supported records and direction require pairing-specific confirmation.",
        "source": {
          "title": "Agency Revolution Fuse features, pricing and AMS connections",
          "url": "https://agencyrevolution.com/insurance-marketing-automation/"
        }
      },
      {
        "name": "Other applications through Zapier",
        "route": "Outbound middleware",
        "detail": "The help guide describes pushing data out of Fuse into Zapier. This does not establish inbound updates or full bidirectional sync.",
        "source": {
          "title": "Fuse outbound Zapier connection",
          "url": "https://help.agencyrevolution.com/en/articles/3612195-connecting-to-zapier"
        }
      }
    ],
    "api": {
      "status": "Open customer API not established",
      "detail": "The reviewed public guide documents an outbound Zapier integration. It does not establish a self-service Fuse REST API with unrestricted customer access.",
      "sources": [
        {
          "title": "Fuse outbound Zapier connection",
          "url": "https://help.agencyrevolution.com/en/articles/3612195-connecting-to-zapier"
        }
      ]
    },
    "mcp": {
      "status": "Official server not established",
      "detail": "A vendor-operated MCP server was not established from the public sources reviewed here. This is an unanswered question, not a finding that MCP support is absent.",
      "sources": [
        {
          "title": "Agency Revolution Fuse features, pricing and AMS connections",
          "url": "https://agencyrevolution.com/insurance-marketing-automation/"
        },
        {
          "title": "Fuse outbound Zapier connection",
          "url": "https://help.agencyrevolution.com/en/articles/3612195-connecting-to-zapier"
        }
      ]
    },
    "setup": "Confirm AMS edition, data fields, refresh timing, outbound triggers, consent and the cost of connected tools. Keep website services and managed marketing scope separate."
  },
  "ATI-048": {
    "summary": "Levitate documents AMS and business-system integrations, Zapier, a Public API and an official MCP server.",
    "connections": [
      {
        "name": "Applied Epic, AMS360, HawkSoft and QQCatalyst",
        "route": "Listed AMS integrations",
        "detail": "The integration directory lists these platforms. Confirm the exact pairing and data available; do not assume all listed systems have identical behavior.",
        "source": {
          "title": "Levitate integrations",
          "url": "https://www.levitate.ai/integrations"
        }
      },
      {
        "name": "Custom tools and Zapier",
        "route": "API and middleware",
        "detail": "The vendor offers a REST API for custom work and a separate Zapier connection.",
        "source": {
          "title": "Levitate Public API",
          "url": "https://help.levitate.ai/article/735-levitate-public-api"
        }
      },
      {
        "name": "ChatGPT, Claude and compatible assistants",
        "route": "Official MCP server",
        "detail": "Connected assistants can work with supported Levitate data and tools after account enablement and authorization.",
        "source": {
          "title": "Levitate MCP server setup and limitations",
          "url": "https://help.levitate.ai/article/589-levitate-mcp-server"
        }
      }
    ],
    "api": {
      "status": "Public API documented",
      "detail": "REST endpoints support personal API keys and OAuth applications. The API guide states there are no webhook/event-subscription endpoints; polling may be required.",
      "sources": [
        {
          "title": "Levitate Public API",
          "url": "https://help.levitate.ai/article/735-levitate-public-api"
        }
      ]
    },
    "mcp": {
      "status": "Official server documented",
      "detail": "The hosted server uses OAuth. The setup guide requires account enablement through the Success Specialist; tools and permissions still limit access. Admin event logs do not capture individual MCP calls.",
      "sources": [
        {
          "title": "Levitate MCP server setup and limitations",
          "url": "https://help.levitate.ai/article/589-levitate-mcp-server"
        }
      ]
    },
    "setup": "Confirm account enablement, user permissions, available integration data and the required tools. Public API, Zapier and MCP credentials have different scopes and are not interchangeable."
  },
  "ATI-045": {
    "summary": "ClientCircle lists AMS integrations, a public-facing API offering, Zapier and file-import options.",
    "connections": [
      {
        "name": "AMS360, HawkSoft and Salesforce",
        "route": "Listed integrations",
        "detail": "The vendor describes automated customer updates for supported connections; HawkSoft is described as updating nightly.",
        "source": {
          "title": "ClientCircle integration directory and API",
          "url": "https://www.clientcircle.com/integrations"
        }
      },
      {
        "name": "Zapier and custom integrations",
        "route": "Middleware or ClientCircle API",
        "detail": "The vendor explicitly offers Zapier and its API as ways to build custom connections.",
        "source": {
          "title": "ClientCircle custom API and Zapier connections",
          "url": "https://www.clientcircle.com/feature/insurance-integrations"
        }
      },
      {
        "name": "Data without a direct integration",
        "route": "List or custom file import",
        "detail": "The product can use uploaded lists; the directory separately identifies some systems under integrations and custom file imports.",
        "source": {
          "title": "ClientCircle integration directory and API",
          "url": "https://www.clientcircle.com/integrations"
        }
      }
    ],
    "api": {
      "status": "API offering documented",
      "detail": "The vendor offers its API for custom integrations. Full endpoint coverage, credential access and current customer terms were not established from these public pages.",
      "sources": [
        {
          "title": "ClientCircle custom API and Zapier connections",
          "url": "https://www.clientcircle.com/feature/insurance-integrations"
        },
        {
          "title": "ClientCircle integration directory and API",
          "url": "https://www.clientcircle.com/integrations"
        }
      ]
    },
    "mcp": {
      "status": "Official server not established",
      "detail": "A vendor-operated MCP server was not established from the public sources reviewed here. This is an unanswered question, not a finding that MCP support is absent.",
      "sources": [
        {
          "title": "ClientCircle integration directory and API",
          "url": "https://www.clientcircle.com/integrations"
        },
        {
          "title": "ClientCircle custom API and Zapier connections",
          "url": "https://www.clientcircle.com/feature/insurance-integrations"
        }
      ]
    },
    "setup": "Distinguish a direct connection from a custom file import. Confirm direction, schedule, duplicate handling, supported fields and plan access before relying on a workflow."
  },
  "ATI-081": {
    "summary": "Lightspeed Voice documents AMS/CRM connections for call activity, with a detailed HawkSoft setup guide.",
    "connections": [
      {
        "name": "HawkSoft",
        "route": "Partner API and desktop integration",
        "detail": "The guide requires HawkSoft Data Sharing, user assignment and Orbit setup for call pops, call logging and supported AI summaries.",
        "source": {
          "title": "Lightspeed Voice HawkSoft integration setup",
          "url": "https://www.lightspeedvoice.com/knowledge-base/hawksoft-integration-setup"
        }
      },
      {
        "name": "Applied Epic, EZLynx, AMS360 and Momentum",
        "route": "Listed AMS connections",
        "detail": "The integration directory lists these agency platforms; exact activity, recording, summary and task coverage depends on the pairing.",
        "source": {
          "title": "Lightspeed Voice integration directory",
          "url": "https://www.lightspeedvoice.com/integrations"
        }
      },
      {
        "name": "AgencyZoom and other sales tools",
        "route": "Listed CRM/workflow connections",
        "detail": "The directory identifies sales and service connections alongside AMS connections.",
        "source": {
          "title": "Lightspeed Voice integration directory",
          "url": "https://www.lightspeedvoice.com/integrations"
        }
      }
    ],
    "api": {
      "status": "Integration API use documented",
      "detail": "The HawkSoft guide explicitly describes two-way API access between the systems. A general self-service Lightspeed Voice developer API was not established by the reviewed sources.",
      "sources": [
        {
          "title": "Lightspeed Voice HawkSoft integration setup",
          "url": "https://www.lightspeedvoice.com/knowledge-base/hawksoft-integration-setup"
        },
        {
          "title": "Lightspeed Voice integration directory",
          "url": "https://www.lightspeedvoice.com/integrations"
        }
      ]
    },
    "mcp": {
      "status": "Official server not established",
      "detail": "A vendor-operated MCP server was not established from the public sources reviewed here. This is an unanswered question, not a finding that MCP support is absent.",
      "sources": [
        {
          "title": "Lightspeed Voice integration directory",
          "url": "https://www.lightspeedvoice.com/integrations"
        },
        {
          "title": "Lightspeed Voice platform",
          "url": "https://www.lightspeedvoice.com/"
        }
      ]
    },
    "setup": "Confirm the phone platform, AMS version, per-user assignment, desktop dependencies and enabled NOVA services. Documented two-way access does not establish every record or owner mapping."
  },
  "ATI-034": {
    "summary": "RingCentral offers app integrations and communications APIs, plus official MCP servers with different release stages.",
    "connections": [
      {
        "name": "Salesforce, HubSpot and Zendesk",
        "route": "App integrations",
        "detail": "The vendor lists CRM/service integrations. The pricing table places CRM integrations on Advanced; do not assume them in Core.",
        "source": {
          "title": "RingCentral RingEX plans and pricing",
          "url": "https://www.ringcentral.com/pricing/business-phone"
        }
      },
      {
        "name": "Custom communications workflows",
        "route": "API integration",
        "detail": "The developer offering exposes communications APIs, with production access tied to an eligible RingEX account and permissions.",
        "source": {
          "title": "RingCentral API access and developer plans",
          "url": "https://developers.ringcentral.com/pricing"
        }
      },
      {
        "name": "AI assistants",
        "route": "Official MCP servers",
        "detail": "The registry separates Phone, Chat, Meetings, Admin, ACE and App Connect. Release stages include Preview, Beta and Experimental.",
        "source": {
          "title": "RingCentral MCP server registry and release status",
          "url": "https://developers.ringcentral.com/mcp/servers/"
        }
      }
    ],
    "api": {
      "status": "Public developer platform",
      "detail": "Production API access is included with RingEX plans, subject to the operations, services, permissions and usage charges involved. A separate developer environment has its own price.",
      "sources": [
        {
          "title": "RingCentral API access and developer plans",
          "url": "https://developers.ringcentral.com/pricing"
        }
      ]
    },
    "mcp": {
      "status": "Official servers; staged releases",
      "detail": "RingCentral publishes multiple MCP servers. Check the current server-specific release stage, authentication, client transport and supported tools rather than treating all servers as generally available.",
      "sources": [
        {
          "title": "RingCentral MCP server registry and release status",
          "url": "https://developers.ringcentral.com/mcp/servers/"
        }
      ]
    },
    "setup": "Choose RingEX tier, then verify the precise integration and MCP server. Experimental endpoints can change; CRM connection, admin permissions and usage limits vary by tool."
  },
  "ATI-031": {
    "summary": "Jotform supports app integrations, REST API access, submission webhooks and official MCP experiences.",
    "connections": [
      {
        "name": "Google Sheets, Microsoft Excel and HubSpot",
        "route": "Listed app integrations",
        "detail": "The vendor lists submission-to-spreadsheet and CRM connections; precise fields and permissions depend on the app.",
        "source": {
          "title": "Jotform plans and limits",
          "url": "https://www.jotform.com/pricing/"
        }
      },
      {
        "name": "Custom applications",
        "route": "API and webhooks",
        "detail": "Read form data through the API or send submission notifications to an external URL.",
        "source": {
          "title": "Jotform API and webhooks",
          "url": "https://www.jotform.com/products/smart-pdf-forms/features/forms/forms-api-webhooks/"
        }
      },
      {
        "name": "ChatGPT, Claude and other AI clients",
        "route": "Official MCP and MCP Apps",
        "detail": "The developer docs distinguish text-based form/submission tools from interactive MCP Apps.",
        "source": {
          "title": "Jotform developer MCP overview",
          "url": "https://www.jotform.com/developers/mcp/"
        }
      }
    ],
    "api": {
      "status": "Public API and webhooks",
      "detail": "The vendor documents API-key access to form data and HTTP notifications for form submissions. Plan limits apply.",
      "sources": [
        {
          "title": "Jotform API and webhooks",
          "url": "https://www.jotform.com/products/smart-pdf-forms/features/forms/forms-api-webhooks/"
        }
      ]
    },
    "mcp": {
      "status": "Official servers documented",
      "detail": "Jotform offers remote MCP endpoints using OAuth. Standard text tools and interactive MCP Apps serve different workflows; existing plan limits remain in effect.",
      "sources": [
        {
          "title": "Jotform developer MCP overview",
          "url": "https://www.jotform.com/developers/mcp/"
        }
      ]
    },
    "setup": "Confirm submission volume, users, storage, authorization and required data protections. A generic CRM integration does not establish AMS field mapping, policy ownership or a complete insurance intake workflow."
  },
  "ATI-161": {
    "summary": "Ivans Exchange manages carrier/MGA download connectivity; transfer software and a partner API deliver data to agency systems.",
    "connections": [
      {
        "name": "Carrier and MGA download connections",
        "route": "Ivans Network",
        "detail": "Agencies can view current and available downloads and ask carriers to activate supported connections.",
        "source": {
          "title": "Ivans Exchange for agents, access and fees",
          "url": "https://www.ivans.com/for-agents/products/ivans-exchange/"
        }
      },
      {
        "name": "Agency management systems",
        "route": "Transfer Manager or partner API",
        "detail": "AMS partners can retrieve carrier data through Transfer Manager or the File Transfer API.",
        "source": {
          "title": "Ivans File Transfer API and Transfer Manager",
          "url": "https://www.ivans.com/transfer-manager/"
        }
      }
    ],
    "api": {
      "status": "Partner File Transfer API",
      "detail": "Ivans documents a REST File Transfer API for carriers and AMS partners. Access is obtained through Ivans, not established as an unrestricted agency self-service API.",
      "sources": [
        {
          "title": "Ivans File Transfer API and Transfer Manager",
          "url": "https://www.ivans.com/transfer-manager/"
        }
      ]
    },
    "mcp": {
      "status": "Official server not established",
      "detail": "A vendor-operated MCP server was not established from the public sources reviewed here. This is an unanswered question, not a finding that MCP support is absent.",
      "sources": [
        {
          "title": "Ivans Exchange for agents, access and fees",
          "url": "https://www.ivans.com/for-agents/products/ivans-exchange/"
        },
        {
          "title": "Ivans File Transfer API and Transfer Manager",
          "url": "https://www.ivans.com/transfer-manager/"
        }
      ]
    },
    "setup": "Verify the carrier connection, supported lines of business, agency mailbox identifiers and AMS download configuration. Exchange visibility is not proof of a live, correctly mapped download."
  }
};
