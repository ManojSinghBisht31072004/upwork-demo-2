import { SITE_CONFIG } from '@/config';
import type { ProjectCaseStudy } from '@/types';

/**
 * Demonstration case studies for NEXORA GROUP.
 * Every entry is explicitly flagged as sample demonstration content so businesses
 * can swap in real, client-approved project portfolios before launch.
 */

export const PROJECTS_DATA: ProjectCaseStudy[] = [
  {
    id: 'sample-commercial-hq',
    title: 'Aurora Commercial Headquarters Fit-Out & Systems Upgrade',
    category: 'Project Management',
    serviceSlug: 'project-management',
    clientType: 'Commercial Real Estate Owner (Sample)',
    sector: 'Commercial Construction',
    location: 'Metropolitan Business District (Sample)',
    duration: '14 Months (Sample)',
    image: SITE_CONFIG.images.projectTower,
    imageAlt: 'Modern glass commercial headquarters building and steel entrance canopy',
    overview:
      'Sample case study demonstrating multi-floor commercial headquarters modernization, lobby reconfiguration, and building systems integration executed within an occupied commercial district.',
    scopeOfWork: [
      'Master program scheduling and commercial cost management across 12 trade packages',
      'Building mechanical, electrical, and access-control modernization oversight',
      'Tenant interface coordination and phased floor handover planning',
      'Final commissioning verification and operations manual compilation',
    ],
    challenge:
      'Upgrading core building systems and architectural lobby spaces while maintaining uninterrupted access for neighboring commercial tenants and strict municipal noise windows.',
    solution:
      'Implemented a phased off-hours logistics plan, weekly trade-coordination huddles, and pre-staged material deliveries to maintain steady progress without disrupting adjacent operations.',
    outcomes: [
      'Sample outcome: Delivered across all phased milestones within baseline commercial budget',
      'Sample outcome: 100% documented QA sign-off completed prior to occupancy inspection',
      'Sample outcome: Zero lost-time safety incidents recorded across contractor workforce',
    ],
    isSample: true,
  },
  {
    id: 'sample-industrial-logistics',
    title: 'Regional Logistics & Solar-Integrated Engineering Hub',
    category: 'Project Delivery',
    serviceSlug: 'project-delivery',
    clientType: 'Industrial & Logistics Operator (Sample)',
    sector: 'Energy & Industrial',
    location: 'Industrial Corridor West (Sample)',
    duration: '18 Months (Sample)',
    image: SITE_CONFIG.images.projectIndustrial,
    imageAlt: 'Modern industrial logistics complex with rooftop solar array and glass office wing',
    overview:
      'Sample case study illustrating integrated delivery of a high-bay logistics distribution hub, steel-framed administration building, and rooftop solar energy readiness package.',
    scopeOfWork: [
      'Turnkey site supervision, subcontractor coordination, and HSE management',
      'Structural steel erection oversight and heavy-load concrete apron quality testing',
      'Electrical distribution and rooftop solar integration readiness',
      'End-to-end commissioning, snag resolution, and handover documentation',
    ],
    challenge:
      'Long-lead electrical switchgear and multi-vendor civil works created schedule pressure ahead of the client’s seasonal distribution launch window.',
    solution:
      'Early procurement tracking, parallelized civil and superstructure sequencing, and staged factory acceptance checks kept critical equipment aligned with site readiness.',
    outcomes: [
      'Sample outcome: Facility commissioned ahead of operational launch window',
      'Sample outcome: Full compliance pack approved on first municipal review',
      'Sample outcome: Seamless transition to client facility maintenance team',
    ],
    isSample: true,
  },
  {
    id: 'sample-civic-corridor',
    title: 'Metropolitan Transit Viaduct & Access Corridor Upgrade',
    category: 'Technical Services',
    serviceSlug: 'technical-services',
    clientType: 'Infrastructure Authority (Sample)',
    sector: 'Civil Infrastructure',
    location: 'Central Metro Interchange (Sample)',
    duration: '22 Months (Sample)',
    image: SITE_CONFIG.images.services,
    imageAlt: 'Sculptural modern concrete viaduct and multi-level highway infrastructure',
    overview:
      'Sample case study demonstrating technical inspection, structural verification, and traffic-phasing coordination for an urban viaduct rehabilitation and access expansion program.',
    scopeOfWork: [
      'Independent technical specification reviews and inspection hold-point planning',
      'Concrete durability testing coordination and structural bearing verification',
      'Phased traffic management review to protect commuter flow',
      'Digital QA records and asset maintenance register handover',
    ],
    challenge:
      'Complex staging requirements over active arterial corridors required strict nighttime work windows and tight coordination among civil, utility, and safety teams.',
    solution:
      'Established disciplined shift readiness checklists, pre-verified traffic controls, and real-time QA inspection sign-offs so each corridor reopened safely on schedule.',
    outcomes: [
      'Sample outcome: Zero unscheduled commuter corridor closures during works',
      'Sample outcome: Complete traceability of structural QA test records',
      'Sample outcome: Extended asset service life with documented maintenance schedule',
    ],
    isSample: true,
  },
  {
    id: 'sample-healthcare-wing',
    title: 'Clinical Diagnostics & Outpatient Wing Modernization',
    category: 'Technical Services',
    serviceSlug: 'technical-services',
    clientType: 'Private Healthcare Network (Sample)',
    sector: 'Healthcare Facilities',
    location: 'Northside Medical Campus (Sample)',
    duration: '11 Months (Sample)',
    image: SITE_CONFIG.images.about,
    imageAlt: 'Project engineers reviewing facility plans at a modern commercial construction site',
    overview:
      'Sample case study showcasing technical coordination and infection-control compliant delivery oversight for a specialized diagnostic imaging and clinical support wing.',
    scopeOfWork: [
      'Technical MEP coordination for specialized HVAC, power backup, and shielding zones',
      'Clean-zone containment supervision adjacent to active clinical departments',
      'Equipment vendor interface planning and pre-commissioning checks',
      'Regulatory handover dossier and clinical engineering orientation',
    ],
    challenge:
      'Executing complex mechanical and electrical upgrades immediately adjacent to live patient-care suites demanded stringent dust, vibration, and acoustic controls.',
    solution:
      'Implemented negative-pressure work enclosures, scheduled noisy works outside clinical hours, and maintained daily coordination briefings with hospital facilities management.',
    outcomes: [
      'Sample outcome: Zero disruption to adjacent active clinical operations',
      'Sample outcome: Passed environmental and technical commissioning benchmarks',
      'Sample outcome: On-time readiness for medical equipment calibration',
    ],
    isSample: true,
  },
  {
    id: 'sample-public-modernization',
    title: 'Multi-Site Civic Facilities Capital Governance Program',
    category: 'Consulting Services',
    serviceSlug: 'consulting-services',
    clientType: 'Public Sector Asset Agency (Sample)',
    sector: 'Public Sector & Civic',
    location: 'Regional Portfolio — 8 Sites (Sample)',
    duration: '9 Months (Sample)',
    image: SITE_CONFIG.images.hero,
    imageAlt: 'Illuminated modern civic and corporate glass headquarters building at dusk',
    overview:
      'Sample case study demonstrating procurement strategy, capital prioritization, and tender documentation advisory across an eight-facility public infrastructure portfolio.',
    scopeOfWork: [
      'Condition benchmarking and multi-year capital expenditure prioritization',
      'Standardized RFP scope packages and transparent bid evaluation scorecards',
      'Commercial risk allocation review and contract administration playbook',
      'Executive governance dashboard design for leadership reporting',
    ],
    challenge:
      'Fragmented scope definitions across regional sites had previously led to inconsistent contractor bids, change orders, and prolonged tender evaluation cycles.',
    solution:
      'Standardized technical specifications, pricing schedules, and pre-qualification requirements across all eight sites, creating transparent like-for-like supplier comparisons.',
    outcomes: [
      'Sample outcome: Streamlined tender evaluation cycle across regional packages',
      'Sample outcome: Clearer bid comparability and reduced post-award scope ambiguity',
      'Sample outcome: Repeatable governance toolkit adopted by internal procurement staff',
    ],
    isSample: true,
  },
  {
    id: 'sample-supply-chain-hub',
    title: 'Portside Freight Terminal & Intermodal Expansion Advisory',
    category: 'Consulting Services',
    serviceSlug: 'consulting-services',
    clientType: 'Maritime & Freight Enterprise (Sample)',
    sector: 'Logistics & Supply Chain',
    location: 'Harbor Gateway District (Sample)',
    duration: '12 Months (Sample)',
    image: SITE_CONFIG.images.ctaSkyline,
    imageAlt: 'Metropolitan skyline and modern architectural transit infrastructure at twilight',
    overview:
      'Sample case study covering phased expansion feasibility, operational readiness planning, and commercial tender structuring for a high-throughput freight transfer terminal.',
    scopeOfWork: [
      'Throughput bottleneck analysis and phased expansion sequencing',
      'Capital cost estimation and procurement packaging strategy',
      'Stakeholder alignment across operations, safety, and civil design teams',
      'Board-level business case and delivery readiness roadmap',
    ],
    challenge:
      'Expanding yard capacity while preserving 24/7 freight gate throughput required carefully sequenced civil zones and contingency routing.',
    solution:
      'Designed a three-stage expansion plan enabling continuous container movement while isolating construction zones behind dedicated access gates.',
    outcomes: [
      'Sample outcome: Approved executive investment case for phased expansion',
      'Sample outcome: Actionable tender schedule aligned with fleet growth targets',
      'Sample outcome: Documented risk mitigation plan for live terminal operations',
    ],
    isSample: true,
  },
];

export const PROJECT_CATEGORIES = [
  'All Projects',
  'Project Management',
  'Technical Services',
  'Consulting Services',
  'Project Delivery',
] as const;
