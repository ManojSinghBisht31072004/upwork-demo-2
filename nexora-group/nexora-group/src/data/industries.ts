import { SITE_CONFIG } from '@/config';
import type { IndustryItem } from '@/types';

/**
 * Editable industries served by NEXORA GROUP.
 * Customize sectors, priorities, and typical engagements to match the actual client business.
 */

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'construction',
    name: 'Commercial Construction & Real Estate',
    shortName: 'Construction',
    summary: 'Corporate headquarters, commercial campuses, and multi-phase fit-out delivery.',
    description:
      'We support developers, institutional owners, and corporate occupiers with structured project management, commercial controls, and turnkey execution for new builds and major asset upgrades.',
    image: SITE_CONFIG.images.projectTower,
    imageAlt: 'Commercial high-rise office tower and landscaped urban plaza',
    iconName: 'Building2',
    typicalEngagements: [
      'Base-build oversight and commercial tenant fit-out delivery',
      'Capital refurbishment and building systems modernization',
      'Pre-construction scoping, cost control, and contractor management',
    ],
    keyPriorities: ['Schedule certainty', 'Occupied-building safety', 'Cost discipline'],
  },
  {
    id: 'energy-industrial',
    name: 'Energy, Oil & Industrial Operations',
    shortName: 'Energy & Industrial',
    summary: 'Industrial facilities, utilities support, and compliance-critical plant upgrades.',
    description:
      'Industrial operators require disciplined HSE governance, reliable technical specifications, and minimal operational downtime. Our teams bring structured execution to complex plant and energy-transition projects.',
    image: SITE_CONFIG.images.projectIndustrial,
    imageAlt: 'Industrial engineering and solar-equipped logistics facility',
    iconName: 'Factory',
    typicalEngagements: [
      'Facility expansion, utility upgrades, and solar integration readiness',
      'Technical inspections, quality documentation, and commissioning support',
      'Turnaround planning and multi-contractor interface management',
    ],
    keyPriorities: ['Strict HSE compliance', 'Zero unplanned downtime', 'Asset reliability'],
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences Facilities',
    shortName: 'Healthcare',
    summary: 'Clinical wings, laboratories, and sensitive technical building environments.',
    description:
      'Modernizing healthcare environments demands careful phasing, acoustic and dust containment, and exact technical commissioning for HVAC, medical power, and compliance documentation.',
    image: SITE_CONFIG.images.about,
    imageAlt: 'Engineering specialists coordinating commercial facility plans',
    iconName: 'HeartPulse',
    typicalEngagements: [
      'Outpatient clinics, diagnostic suites, and technical facility upgrades',
      'MEP verification, backup power readiness, and commissioning dossiers',
      'Phased execution adjacent to live clinical departments',
    ],
    keyPriorities: ['Patient safety & containment', 'Regulatory readiness', 'Clean commissioning'],
  },
  {
    id: 'infrastructure',
    name: 'Civil & Public Infrastructure',
    shortName: 'Infrastructure',
    summary: 'Transport corridors, civic hubs, utilities, and public-realm assets.',
    description:
      'From technical advisory to on-site quality assurance, we help infrastructure authorities and prime contractors manage complex interfaces, public safety requirements, and multi-year capital programs.',
    image: SITE_CONFIG.images.services,
    imageAlt: 'Concrete viaduct and multi-level highway civil infrastructure',
    iconName: 'Landmark',
    typicalEngagements: [
      'Corridor upgrades, civic facilities, and utility coordination',
      'Independent quality assurance and inspection hold-point verification',
      'Procurement packaging and multi-stakeholder program controls',
    ],
    keyPriorities: ['Public safety', 'Audit-ready QA records', 'Lifecycle durability'],
  },
  {
    id: 'logistics',
    name: 'Logistics, Warehousing & Supply Chain',
    shortName: 'Logistics',
    summary: 'High-throughput distribution hubs, cold-chain facilities, and freight gateways.',
    description:
      'We partner with logistics operators to deliver scalable, resilient distribution infrastructure aligned with fleet schedules, automation readiness, and energy efficiency targets.',
    image: SITE_CONFIG.images.ctaSkyline,
    imageAlt: 'Metropolitan transit canopy and commercial business skyline at twilight',
    iconName: 'Truck',
    typicalEngagements: [
      'Distribution center delivery and intermodal yard upgrades',
      'Operational readiness planning and automation infrastructure prep',
      'Multi-site facility maintenance and capital upgrade programs',
    ],
    keyPriorities: ['Fast-track launch windows', '24/7 operational continuity', 'Scalable design'],
  },
  {
    id: 'public-sector',
    name: 'Public Sector & Institutional Assets',
    shortName: 'Public Sector',
    summary: 'Transparent procurement, governance alignment, and compliant project delivery.',
    description:
      'Public institutions and regulated enterprises rely on accountable partners who understand formal tender processes, transparent commercial reporting, and rigorous compliance documentation.',
    image: SITE_CONFIG.images.hero,
    imageAlt: 'Modern illuminated glass corporate and civic headquarters at dusk',
    iconName: 'ShieldCheck',
    typicalEngagements: [
      'Multi-site civic modernization and accessibility upgrades',
      'RFP scoping support, governance frameworks, and audit documentation',
      'Scheduled capital works under public procurement standards',
    ],
    keyPriorities: ['Procurement transparency', 'Governance compliance', 'Value for taxpayers'],
  },
];
