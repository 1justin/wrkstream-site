import type { ComponentType } from 'react';
import BestCrm from './best-crm-independent-insurance-agencies';
import BuildVsBuy from './build-vs-buy-software';
import CrmVsAms from './crm-vs-ams-insurance-agency';
import AmsComparison from './hawksoft-vs-ezlynx-vs-applied-epic';
import TechAssessment from './insurance-agency-technology-assessment';
import WebsiteLeads from './insurance-agency-website-leads';
import OutsideAdvisor from './outside-ai-advisor-mid-market';
import SearchGuide from './seo-ai-search-insurance-agencies';
import AmsMigration from './ams-migration-timeline-data';
import Website2027 from './insurance-agency-website-2027';
import AiDailyWork from './ai-insurance-agency-daily-work';
import VideoTypes from './business-video-types';
import VideoEquipment from './video-equipment-small-business';
import CarrierAppetite from './carrier-appetite-tracking';
import Modernize from './modernize-agency-technology-without-replacing';
import TechStack from './insurance-agency-technology-stack';
import SwitchOrFix from './switch-ams-or-fix-current-setup';
import WasteAssessment from './waste-company-technology-assessment';
import RenewalTracking from './insurance-renewal-follow-up-tracking';
import AiPolicy from './insurance-agency-ai-policy';
import SeniorLivingSeo from './senior-living-seo';
import PipelineSpreadsheets from './insurance-pipeline-out-of-spreadsheets';
import HireOrAutomate from './hire-csr-or-automate-insurance-agency';
import InquiryToQuote from './website-inquiry-to-quoted-account';
import TechBudget from './insurance-agency-technology-budget';
import FreeCrm from './free-crm-insurance-agency';
import AiAssistants from './chatgpt-claude-copilot-insurance-agencies';
import WebsiteCost from './insurance-agency-website-cost';
import WorkflowsToAutomate from './insurance-agency-workflows-to-automate';
import LeadsWithoutBuying from './insurance-leads-without-buying-them';
import WeeklyReview from './insurance-agency-owner-weekly-review';
import HowDifferent from './how-wrkstream-is-different';

// slug -> article body. To add an article: write ./<slug>.tsx, add it here and
// add its entry (with a publish date) to ../articles.ts.
export const BODIES: Record<string, ComponentType> = {
  'insurance-agency-technology-assessment': TechAssessment,
  'crm-vs-ams-insurance-agency': CrmVsAms,
  'best-crm-independent-insurance-agencies': BestCrm,
  'hawksoft-vs-ezlynx-vs-applied-epic': AmsComparison,
  'seo-ai-search-insurance-agencies': SearchGuide,
  'insurance-agency-website-leads': WebsiteLeads,
  'build-vs-buy-software': BuildVsBuy,
  'outside-ai-advisor-mid-market': OutsideAdvisor,
  'ams-migration-timeline-data': AmsMigration,
  'insurance-agency-website-2027': Website2027,
  'ai-insurance-agency-daily-work': AiDailyWork,
  'business-video-types': VideoTypes,
  'video-equipment-small-business': VideoEquipment,
  'carrier-appetite-tracking': CarrierAppetite,
  'modernize-agency-technology-without-replacing': Modernize,
  'insurance-agency-technology-stack': TechStack,
  'switch-ams-or-fix-current-setup': SwitchOrFix,
  'waste-company-technology-assessment': WasteAssessment,
  'insurance-renewal-follow-up-tracking': RenewalTracking,
  'insurance-agency-ai-policy': AiPolicy,
  'senior-living-seo': SeniorLivingSeo,
  'insurance-pipeline-out-of-spreadsheets': PipelineSpreadsheets,
  'hire-csr-or-automate-insurance-agency': HireOrAutomate,
  'website-inquiry-to-quoted-account': InquiryToQuote,
  'insurance-agency-technology-budget': TechBudget,
  'free-crm-insurance-agency': FreeCrm,
  'chatgpt-claude-copilot-insurance-agencies': AiAssistants,
  'insurance-agency-website-cost': WebsiteCost,
  'insurance-agency-workflows-to-automate': WorkflowsToAutomate,
  'insurance-leads-without-buying-them': LeadsWithoutBuying,
  'insurance-agency-owner-weekly-review': WeeklyReview,
  'how-wrkstream-is-different': HowDifferent,
};
