export interface NavDropdownItem {
  label: string;
  description: string;
  to: string;
}

export interface KpiStat {
  value: string;
  label: string;
}

export interface HotelServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  bullets: string[];
  iconKey: 'hotel' | 'asset' | 'revenue' | 'brand' | 'construction' | 'risk';
  image: string;
}

export interface OwnerPressureItem {
  title: string;
  pressure: string;
  howWeHelp: string;
}

export interface LeakControlItem {
  title: string;
  description: string;
}

export interface PropertyServiceCard {
  title: string;
  subtitle: string;
  bullets: string[];
  iconKey:
    | 'asset'
    | 'key'
    | 'maintenance'
    | 'reporting'
    | 'construction'
    | 'risk'
    | 'bed'
    | 'users'
    | 'handshake';
}

export interface WhyChooseItem {
  number?: string;
  title: string;
  description: string;
  iconKey?: 'user' | 'document' | 'gear' | 'building' | 'shield' | 'cpu';
}

export interface TransitionPhase {
  step: number;
  timing: string;
  title: string;
  description: string;
}

export interface RoleApprovalRow {
  area: string;
  owner: string;
  popli: string;
}

export interface ReportingRow {
  report: string;
  contents: string;
  when: string;
}

export interface ServiceCoverageRow {
  service: string;
  covers: string;
  chargedUnder: string;
}

export interface FeeScheduleRow {
  item: string;
  basis: string;
  amount: string;
  paidBy: string;
  when: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  shortRole: string;
  title: string;
  image: string;
  bio: string;
  linkedinUrl: string;
}

export interface BeliefPillar {
  id: 'owners' | 'guests' | 'teams';
  title: string;
  subtitle: string;
  details: string;
  image: string;
}

export interface ResourceArticle {
  slug: string;
  category: 'Guides' | 'Revenue' | 'Asset' | 'Risk' | 'Operations' | 'Technology';
  categoryLabel: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedDate: string;
  author: string;
  image: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  takeaway: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
  responsibilities: string[];
}
