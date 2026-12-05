export type InquiryType = 'quote' | 'project' | 'tender';

export interface NavItem {
  label: string;
  to: string;
  hasDropdown?: boolean;
}

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  overview: string;
  iconName: 'Building2' | 'Settings' | 'Users' | 'ClipboardCheck';
  heroImage: string;
  heroAlt: string;
  deliverables: string[];
  benefits: {
    title: string;
    description: string;
  }[];
  approachSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  relatedProjectIds: string[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  serviceSlug: string;
  clientType: string;
  sector: string;
  location: string;
  duration: string;
  image: string;
  imageAlt: string;
  overview: string;
  scopeOfWork: string[];
  challenge: string;
  solution: string;
  outcomes: string[];
  isSample: boolean;
}

export interface IndustryItem {
  id: string;
  name: string;
  shortName: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName: 'Building2' | 'Factory' | 'HeartPulse' | 'Landmark' | 'Truck' | 'ShieldCheck';
  typicalEngagements: string[];
  keyPriorities: string[];
}

export interface LeadershipMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  specialty: string;
  bio: string;
  experienceNote: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  projectContext: string;
  outcomeHighlight: string;
}

export interface CertificationSlot {
  id: string;
  standardCode: string;
  title: string;
  statusNote: string;
  description: string;
}

export interface LeadFormPayload {
  inquiryType: InquiryType;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  projectTimeline: string;
  estimatedBudget?: string;
  tenderReference?: string;
  projectDetails: string;
}

export interface LeadSubmissionResult {
  success: boolean;
  referenceId: string;
  mode: 'webhook' | 'demo';
  message: string;
}
