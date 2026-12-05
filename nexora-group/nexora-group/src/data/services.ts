import { SITE_CONFIG } from '@/config';
import type { ServiceItem } from '@/types';

/**
 * Editable core services for NEXORA GROUP.
 * Each service maps to both the Services overview page and its dedicated detail route (/services/:slug).
 */

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: 'project-management',
    index: '01',
    title: 'Project Management',
    shortTitle: 'Project Management',
    tagline: 'Structured governance, schedule certainty, and commercial control across complex initiatives.',
    summary:
      'End-to-end planning, cost control, stakeholder alignment, and risk governance for capital and operational projects.',
    overview:
      'NEXORA GROUP provides dedicated project and program management for commercial organizations executing high-stakes initiatives. Our managers establish clear baselines, manage contractor interfaces, and maintain transparent executive reporting so leadership always has accurate visibility into schedule, budget, and risk.',
    iconName: 'Building2',
    heroImage: SITE_CONFIG.images.projectTower,
    heroAlt: 'Modern commercial glass office tower representing structured project management',
    deliverables: [
      'Master project schedules, critical-path tracking, and milestone governance',
      'Commercial budgeting, cost forecasting, and variation control registers',
      'Stakeholder coordination, executive status dashboards, and meeting governance',
      'Risk identification, mitigation tracking, and issue escalation frameworks',
      'Contractor interface management and handover readiness audits',
    ],
    benefits: [
      {
        title: 'Predictable Schedule Performance',
        description:
          'Early bottleneck detection and structured milestone tracking keep critical paths protected against avoidable delays.',
      },
      {
        title: 'Commercial Transparency',
        description:
          'Clear budget baselines and documented change approvals eliminate end-of-project cost surprises for finance and procurement teams.',
      },
      {
        title: 'Reduced Internal Management Load',
        description:
          'Your leadership team retains decision authority while our specialists handle daily coordination and supplier follow-through.',
      },
    ],
    approachSteps: [
      {
        step: '01',
        title: 'Baseline Alignment',
        description: 'Define scope boundaries, governance cadence, KPIs, and approval workflows.',
      },
      {
        step: '02',
        title: 'Controls Mobilization',
        description: 'Establish master schedules, risk logs, and standardized reporting templates.',
      },
      {
        step: '03',
        title: 'Active Execution Oversight',
        description: 'Monitor contractor progress, manage interfaces, and resolve variances early.',
      },
      {
        step: '04',
        title: 'Commissioning & Closeout',
        description: 'Verify deliverables, compile closeout packs, and transition smoothly to operations.',
      },
    ],
    relatedProjectIds: ['sample-commercial-hq', 'sample-civic-corridor'],
  },
  {
    slug: 'technical-services',
    index: '02',
    title: 'Technical Services',
    shortTitle: 'Technical Services',
    tagline: 'Applied technical expertise for asset assessment, systems coordination, and operational reliability.',
    summary:
      'Multidisciplinary technical reviews, specification development, quality inspections, and field engineering support.',
    overview:
      'Our technical services division bridges strategic project goals with practical field execution. Whether supporting facility upgrades, infrastructure enhancements, or complex commercial equipment packages, we deliver rigorous technical documentation, independent QA verification, and hands-on engineering coordination.',
    iconName: 'Settings',
    heroImage: SITE_CONFIG.images.services,
    heroAlt: 'Modern civil concrete viaduct and steel infrastructure illustrating technical services',
    deliverables: [
      'Technical feasibility studies, site condition audits, and specification packages',
      'Design review, constructability checks, and multidisciplinary clash resolution',
      'Quality assurance inspections, testing witness protocols, and compliance checklists',
      'Asset lifecycle assessments and preventative maintenance frameworks',
      'Commissioning procedures and technical handover documentation',
    ],
    benefits: [
      {
        title: 'Fewer Field Revisions',
        description:
          'Thorough pre-execution technical verification resolves specification gaps before materials are ordered or work begins on site.',
      },
      {
        title: 'Consistent Quality Verification',
        description:
          'Documented inspection and test plans verify that installed work satisfies contractual and regulatory requirements.',
      },
      {
        title: 'Practical Engineering Judgement',
        description:
          'Recommendations balance technical performance with maintainability, lead times, and total ownership cost.',
      },
    ],
    approachSteps: [
      {
        step: '01',
        title: 'Technical Audit & Scoping',
        description: 'Inspect existing conditions, review documentation, and identify technical constraints.',
      },
      {
        step: '02',
        title: 'Specification & QA Planning',
        description: 'Prepare clear technical requirements, inspection hold points, and acceptance criteria.',
      },
      {
        step: '03',
        title: 'Field Verification',
        description: 'Conduct site inspections, resolve technical queries, and document test outcomes.',
      },
      {
        step: '04',
        title: 'As-Built & Asset Handover',
        description: 'Deliver organized operation manuals, test records, and maintenance schedules.',
      },
    ],
    relatedProjectIds: ['sample-industrial-logistics', 'sample-healthcare-wing'],
  },
  {
    slug: 'consulting-services',
    index: '03',
    title: 'Consulting Services',
    shortTitle: 'Consulting Services',
    tagline: 'Objective commercial and operational advisory to help leadership make defensible decisions.',
    summary:
      'Strategic scoping, procurement advisory, tender documentation support, and operational improvement reviews.',
    overview:
      'Before capital is committed or tenders are issued, clarity of scope determines project success. NEXORA GROUP advises executives, asset owners, and procurement leads on delivery strategy, commercial risk allocation, vendor evaluation criteria, and operational readiness.',
    iconName: 'Users',
    heroImage: SITE_CONFIG.images.about,
    heroAlt: 'Senior project consultants reviewing structural blueprints on a commercial project site',
    deliverables: [
      'Business case validation, capital prioritization, and option analysis',
      'Procurement strategy, tender scope structuring, and bid evaluation frameworks',
      'Commercial risk audits and recovery reviews for stalled or complex programs',
      'Operational readiness planning and organizational process mapping',
      'Executive briefing materials and board-ready decision documentation',
    ],
    benefits: [
      {
        title: 'Defensible Investment Decisions',
        description:
          'Structured options analysis gives leadership clear visibility into cost, schedule, and operational trade-offs.',
      },
      {
        title: 'Stronger Tender Outcomes',
        description:
          'Well-defined scopes and evaluation criteria attract higher-quality bids and reduce post-award commercial disputes.',
      },
      {
        title: 'Independent Perspective',
        description:
          'Objective advisory grounded in real-world delivery experience rather than theoretical frameworks.',
      },
    ],
    approachSteps: [
      {
        step: '01',
        title: 'Stakeholder & Data Review',
        description: 'Interview key decision-makers and audit existing plans, contracts, and performance data.',
      },
      {
        step: '02',
        title: 'Options & Risk Modeling',
        description: 'Evaluate practical execution models across cost, schedule, compliance, and risk.',
      },
      {
        step: '03',
        title: 'Actionable Roadmap',
        description: 'Present prioritized recommendations with clear ownership and implementation milestones.',
      },
      {
        step: '04',
        title: 'Implementation Advisory',
        description: 'Support procurement release, vendor onboarding, or internal team transition.',
      },
    ],
    relatedProjectIds: ['sample-public-modernization', 'sample-supply-chain-hub'],
  },
  {
    slug: 'project-delivery',
    index: '04',
    title: 'Project Delivery',
    shortTitle: 'Project Delivery',
    tagline: 'Integrated end-to-end execution from mobilization through commissioning and handover.',
    summary:
      'Turnkey and managed delivery integrating supply partners, site governance, safety management, and quality closeout.',
    overview:
      'For clients seeking a single accountable delivery partner, NEXORA GROUP coordinates complete execution across planning, procurement, site supervision, safety management, and final commissioning. Our integrated model reduces interface friction and delivers compliant, ready-to-operate outcomes.',
    iconName: 'ClipboardCheck',
    heroImage: SITE_CONFIG.images.projectIndustrial,
    heroAlt: 'Completed commercial industrial logistics facility delivered under turnkey project management',
    deliverables: [
      'Turnkey delivery management from mobilization to operational handover',
      'Subcontractor pre-qualification, onboarding, and site performance management',
      'Site Health, Safety & Environment (HSE) planning and daily supervision',
      'Supply chain coordination, lead-time tracking, and quality inspections',
      'Defects management, commissioning sign-off, and post-handover warranty coordination',
    ],
    benefits: [
      {
        title: 'Unified Execution Accountability',
        description:
          'One contract and one leadership team coordinate every work package, reducing finger-pointing between trade partners.',
      },
      {
        title: 'Controlled Site Safety & Compliance',
        description:
          'Standardized inductions, permit systems, and routine safety audits keep active commercial environments protected.',
      },
      {
        title: 'Smooth Operational Transition',
        description:
          'Commissioning checklists and staff orientation ensure facilities perform reliably from opening day.',
      },
    ],
    approachSteps: [
      {
        step: '01',
        title: 'Pre-Construction & Mobilization',
        description: 'Finalize work packages, onboard vetted partners, and establish site governance.',
      },
      {
        step: '02',
        title: 'Coordinated Site Execution',
        description: 'Manage daily works, safety controls, material deliveries, and quality inspections.',
      },
      {
        step: '03',
        title: 'Testing & Commissioning',
        description: 'Verify system performance, close snag lists, and compile compliance records.',
      },
      {
        step: '04',
        title: 'Handover & Aftercare',
        description: 'Complete formal client sign-off with structured post-delivery support.',
      },
    ],
    relatedProjectIds: ['sample-commercial-hq', 'sample-industrial-logistics'],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
