import type { ComponentType } from 'react';
import BestCrm from './best-crm-independent-insurance-agencies';
import BuildVsBuy from './build-vs-buy-software';
import CrmVsAms from './crm-vs-ams-insurance-agency';
import AmsComparison from './hawksoft-vs-ezlynx-vs-applied-epic';
import TechAssessment from './insurance-agency-technology-assessment';
import WebsiteLeads from './insurance-agency-website-leads';
import OutsideAdvisor from './outside-ai-advisor-mid-market';
import SearchGuide from './seo-ai-search-insurance-agencies';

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
};
