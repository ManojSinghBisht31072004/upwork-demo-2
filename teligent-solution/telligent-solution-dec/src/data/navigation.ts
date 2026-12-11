import type { NavItem } from '@/src/types';

export const PRIMARY_NAVIGATION: NavItem[] = [
  {
    label: 'People',
    path: '/people',
    pillar: 'people',
    children: [
      {
        label: 'People Overview',
        description: 'Leadership, culture and organisational development.',
        path: '/people',
      },
      {
        label: 'Strategy, Culture & Organisational Alignment',
        description: 'Facilitated workshops, readiness reviews and leadership alignment.',
        path: '/people/strategy-culture-alignment',
      },
      {
        label: 'Management & Leadership Development',
        description: 'Capability reviews, masterclasses and development roadmaps.',
        path: '/people/management-leadership-development',
      },
      {
        label: 'Strategic People Advisory & Organisational Development',
        description: 'Workforce planning, structure, role clarity and succession.',
        path: '/people/strategic-people-advisory',
      },
    ],
  },
  {
    label: 'Process',
    path: '/process',
    pillar: 'process',
    children: [
      {
        label: 'Process Overview',
        description: 'Practical operational improvement and workplace compliance.',
        path: '/process',
      },
      {
        label: 'Operational Excellence & Process Improvement',
        description: 'Process reviews, workflow mapping, SOPs and work instructions.',
        path: '/process/operational-excellence',
      },
      {
        label: 'Workforce & Compliance Operations',
        description: 'Competency assessments, training matrices and mobilisation.',
        path: '/process/workforce-compliance-operations',
      },
      {
        label: 'Health, Safety & Risk Management',
        description: 'Workforce safety workflows alongside independent partner MELA Safety.',
        path: '/process/health-safety-risk',
      },
    ],
  },
  {
    label: 'Technology',
    path: '/technology',
    pillar: 'technology',
    children: [
      {
        label: 'Technology Overview',
        description: 'Technology advisory, learning platforms and system integration.',
        path: '/technology',
      },
      {
        label: 'Digital Transformation & Technology Advisory',
        description: 'Technology assessments, requirements and system selection.',
        path: '/technology/digital-transformation-advisory',
      },
      {
        label: 'Digital Learning & Workforce Technology',
        description: 'Digital content, TalentLMS, Moodle/IOMAD and HiBob partner links.',
        path: '/technology/digital-learning-workforce',
      },
      {
        label: 'Automation, Integration & Managed Technology',
        description: 'System integrations, workflow automation and ongoing support.',
        path: '/technology/automation-integration',
      },
    ],
  },
  {
    label: 'About',
    path: '/about',
  },
  {
    label: 'Insights',
    path: '/insights',
  },
  {
    label: 'Contact',
    path: '/contact',
  },
];

export const FOOTER_LINKS = [
  { label: 'People', path: '/people' },
  { label: 'Process', path: '/process' },
  { label: 'Technology', path: '/technology' },
  { label: 'About', path: '/about' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact', path: '/contact' },
];
