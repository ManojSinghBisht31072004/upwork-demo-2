export type PillarKey = 'people' | 'process' | 'technology';

export interface NavChildLink {
  label: string;
  description: string;
  path: string;
}

export interface NavItem {
  label: string;
  path: string;
  pillar?: PillarKey;
  children?: NavChildLink[];
}

export interface ServiceOffering {
  title: string;
  description: string;
}

export interface ServiceCaseStudy {
  label: string;
  title: string;
  sector: string;
  challenge: string;
  approach: string;
  outcome: string;
  image: string;
  imageAlt: string;
  insightSlug?: string;
}

export interface PartnerDistinction {
  partnerName: string;
  summary: string;
  telligentRoleTitle: string;
  telligentRolePoints: string[];
  partnerRoleTitle: string;
  partnerRolePoints: string[];
  partnerWebsiteNote?: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  path: string;
  pillar: PillarKey;
  pillarLabel: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  challengesIntro: string;
  challenges: string[];
  offerings: ServiceOffering[];
  deliverables: string[];
  caseStudy: ServiceCaseStudy;
  partnerDistinction?: PartnerDistinction;
  relatedSlugs: string[];
}

export interface PillarOverviewData {
  key: PillarKey;
  label: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  challengesHeading: string;
  challenges: {
    title: string;
    description: string;
  }[];
  approachTitle: string;
  approachSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  servicePaths: string[];
  partnerCallout?: {
    title: string;
    description: string;
  };
}

export type InsightCategory = 'All' | 'People' | 'Process' | 'Technology' | 'Case Studies';

export interface ArticleContentBlock {
  type: 'paragraph' | 'heading' | 'list';
  text?: string;
  items?: string[];
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: Exclude<InsightCategory, 'All'>;
  isSampleCaseStudy?: boolean;
  publishedAt: string;
  dateLabel: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  excerpt: string;
  image: string;
  imageAlt: string;
  content: ArticleContentBlock[];
  relatedServicePaths: string[];
  /** Optional CMS source ID for future WordPress / headless CMS mapping */
  cmsId?: string;
}

export interface LeadershipProfile {
  id: string;
  name: string;
  role: string;
  isSample: boolean;
  bio: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

export interface PartnerProfile {
  name: string;
  category: string;
  description: string;
  boundaryNote: string;
}
