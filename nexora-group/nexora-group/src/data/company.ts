import type { LeadershipMember, TestimonialItem } from '@/types';

/**
 * Editable company data for NEXORA GROUP.
 * All figures, team bios, and testimonials are clearly marked sample content
 * ready to be replaced with verified company credentials before launch.
 */

export const HERO_TRUST_PILLARS = [
  {
    title: 'Commitment to Quality',
    subtitle: 'Structured QA checks at every project gate',
    icon: 'ShieldCheck' as const,
  },
  {
    title: 'On-Time Delivery',
    subtitle: 'Milestone scheduling with transparent reporting',
    icon: 'Handshake' as const,
  },
  {
    title: 'Expert Team',
    subtitle: 'Multidisciplinary project and technical specialists',
    icon: 'Settings' as const,
  },
  {
    title: 'Sustainable Solutions',
    subtitle: 'Practical lifecycle efficiency and safety focus',
    icon: 'TrendingUp' as const,
  },
];

export const SAMPLE_COMPANY_METRICS = [
  {
    value: '15+',
    label: 'Years Experience',
    sampleNote: 'Sample benchmark',
  },
  {
    value: '100+',
    label: 'Projects Delivered',
    sampleNote: 'Sample figure',
  },
  {
    value: '50+',
    label: 'Commercial Clients',
    sampleNote: 'Sample figure',
  },
];

export const WHY_CHOOSE_US = [
  {
    index: '01',
    title: 'Single-Point Commercial Accountability',
    description:
      'Every engagement is led by a dedicated project director responsible for schedule discipline, commercial clarity, and direct stakeholder communication from mobilization to handover.',
  },
  {
    index: '02',
    title: 'Procurement & Governance Readiness',
    description:
      'Our documentation workflows, risk registers, and quality assurance procedures are designed to integrate cleanly with institutional procurement, compliance, and audit requirements.',
  },
  {
    index: '03',
    title: 'Risk-Controlled Technical Execution',
    description:
      'Early technical scoping, constructability reviews, and staged verification minimize scope drift, rework, and unplanned operational downtime for commercial facilities.',
  },
  {
    index: '04',
    title: 'Long-Term Operational Value',
    description:
      'We evaluate solutions across full lifecycle cost, maintainability, and safety performance rather than short-term shortcuts, protecting client assets well after commissioning.',
  },
];

export const DELIVERY_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Commercial Scoping',
    description:
      'Align on operational goals, technical constraints, compliance requirements, budget parameters, and key performance milestones.',
  },
  {
    step: '02',
    title: 'Execution Planning & Risk Control',
    description:
      'Develop work breakdown structures, procurement schedules, QA inspection plans, and site health and safety protocols prior to mobilization.',
  },
  {
    step: '03',
    title: 'Disciplined Delivery & Reporting',
    description:
      'Coordinate multidisciplinary teams and supply partners with structured weekly progress dashboards, cost tracking, and milestone sign-offs.',
  },
  {
    step: '04',
    title: 'Verification, Handover & Support',
    description:
      'Complete final quality verification, compile as-built and compliance documentation, train client teams, and provide structured post-handover support.',
  },
];

export const COMPANY_VALUES = [
  {
    title: 'Integrity in Every Commitment',
    description:
      'Transparent pricing, realistic schedules, and direct communication form the foundation of every commercial relationship.',
  },
  {
    title: 'Disciplined Execution',
    description:
      'We rely on documented processes, measurable quality gates, and proactive risk management rather than improvisation.',
  },
  {
    title: 'Safety Without Compromise',
    description:
      'Every site, facility, and field operation is governed by structured hazard identification, clear responsibility, and zero-shortcut standards.',
  },
  {
    title: 'Measurable Client Outcomes',
    description:
      'Success is defined by on-schedule handover, compliant documentation, and dependable asset performance in live operations.',
  },
];

export const SAMPLE_LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: 'leader-1',
    name: 'David Halvorsen',
    initials: 'DH',
    role: 'Managing Director (Sample Profile)',
    specialty: 'Corporate Strategy & Capital Delivery',
    bio: 'Replace this sample profile with your Managing Director or Founder biography highlighting industry leadership, commercial governance, and major client delivery track record.',
    experienceNote: '20+ years sample industry experience',
  },
  {
    id: 'leader-2',
    name: 'Priya Nambiar',
    initials: 'PN',
    role: 'Director of Project Delivery (Sample Profile)',
    specialty: 'Program Controls & Multi-Site Execution',
    bio: 'Replace this sample profile with your Delivery or Operations Director credentials covering schedule control, multidisciplinary coordination, and commercial handover.',
    experienceNote: '16+ years sample operations leadership',
  },
  {
    id: 'leader-3',
    name: 'Marcus Bell',
    initials: 'MB',
    role: 'Head of Technical Services & QA (Sample Profile)',
    specialty: 'Technical Advisory & Quality Assurance',
    bio: 'Replace this sample profile with your Technical Lead or Chief Engineer background detailing technical standards, QA frameworks, and field compliance.',
    experienceNote: '14+ years sample engineering oversight',
  },
  {
    id: 'leader-4',
    name: 'Claire Lindqvist',
    initials: 'CL',
    role: 'Commercial & Procurement Lead (Sample Profile)',
    specialty: 'Tenders, Contracts & Vendor Governance',
    bio: 'Replace this sample profile with your Commercial or Bid Director summary focused on RFP response, contract administration, and procurement partnerships.',
    experienceNote: '12+ years sample commercial management',
  },
];

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    quote:
      'Sample client feedback: NEXORA GROUP brought clear weekly governance and practical technical coordination to our multi-phase facility upgrade. Every milestone and compliance dossier was delivered ahead of internal review.',
    author: 'Martin Okafor',
    role: 'VP of Capital Projects (Sample Client)',
    organization: 'Meridian Commercial Properties (Demonstration Account)',
    projectContext: 'Commercial Asset Modernization',
    outcomeHighlight: 'Handover completed within baseline schedule',
  },
  {
    id: 'testimonial-2',
    quote:
      'Sample client feedback: Their tender submission was thorough, transparent on risk, and backed by disciplined site execution. Our procurement team valued the consistency of their reporting from day one.',
    author: 'Hannah Lindstrom',
    role: 'Head of Procurement & Facilities (Sample Client)',
    organization: 'Northstar Logistics Group (Demonstration Account)',
    projectContext: 'Regional Distribution Facility Delivery',
    outcomeHighlight: 'Zero unresolved QA punch-list items at closeout',
  },
  {
    id: 'testimonial-3',
    quote:
      'Sample client feedback: Working with a single accountable delivery partner removed the friction between our advisory consultants and field contractors. Documentation and safety compliance remained exemplary throughout.',
    author: 'Rajesh Patel',
    role: 'Operations Director (Sample Client)',
    organization: 'Crestline Industrial Partners (Demonstration Account)',
    projectContext: 'Technical Systems & Infrastructure Upgrade',
    outcomeHighlight: 'Phased cutover with zero unplanned downtime',
  },
];
