import type { PillarOverviewData, ServiceDetail } from '@/src/types';

export const PILLAR_OVERVIEWS: Record<'people' | 'process' | 'technology', PillarOverviewData> = {
  people: {
    key: 'people',
    label: 'People',
    path: '/people',
    seoTitle: 'People Advisory, Leadership & Organisational Development',
    seoDescription:
      'Build leadership capability, strengthen workplace culture and align your organisation around clear priorities across Ireland.',
    headline: 'Develop capable leaders, aligned teams and clear structures.',
    intro:
      'Operational improvements only hold when managers and teams know what is expected of them and have the capability to deliver. Telligent Solutions works alongside senior leaders, HR teams and operational managers to strengthen leadership, clarify roles and build practical readiness for growth.',
    heroImage: '/images/leadership-meeting.png',
    heroImageAlt: 'Leadership workshop in an Irish corporate meeting room',
    challengesHeading: 'Common people and leadership challenges we address',
    challenges: [
      {
        title: 'Technical specialists promoted without management support',
        description:
          'High-performing engineers, supervisors and team leads often step into people management without structured coaching or clear expectations.',
      },
      {
        title: 'Growth outpacing structure and role clarity',
        description:
          'As sites, shifts or project teams expand, overlapping responsibilities and informal decision-making slow execution and frustrate staff.',
      },
      {
        title: 'Disconnected priorities across leadership and operations',
        description:
          'Senior plans fail to translate into daily operational habits when departmental goals and communication rhythms are misaligned.',
      },
      {
        title: 'Succession and retention pressure in skilled sectors',
        description:
          'Losing experienced site managers or technical leads creates immediate operational risk when critical knowledge is not shared.',
      },
    ],
    approachTitle: 'How our People practice works with your business',
    approachSteps: [
      {
        step: '01',
        title: 'Listen & Assess Readiness',
        detail: 'Structured conversations with leadership, HR and frontline managers to understand real workplace pressures.',
      },
      {
        step: '02',
        title: 'Clarify Priorities & Roles',
        detail: 'Translate business direction into practical leadership behaviours, clear accountabilities and realistic plans.',
      },
      {
        step: '03',
        title: 'Build Practical Capability',
        detail: 'Targeted workshops, management programmes and HR advisory grounded in your actual operational environment.',
      },
      {
        step: '04',
        title: 'Embed & Review',
        detail: 'Follow-up coaching and capability checkpoints so new habits stick beyond the workshop room.',
      },
    ],
    servicePaths: [
      '/people/strategy-culture-alignment',
      '/people/management-leadership-development',
      '/people/strategic-people-advisory',
    ],
  },
  process: {
    key: 'process',
    label: 'Process',
    path: '/process',
    seoTitle: 'Process Improvement, Compliance & Operational Excellence',
    seoDescription:
      'Solve practical workplace operational problems, streamline workflows, standardise SOPs and build robust workforce compliance operations.',
    headline: 'Fix everyday operational friction and build dependable compliance.',
    intro:
      'Most operational bottlenecks are not caused by a lack of effort — they come from unclear handovers, inconsistent procedures and disconnected training records. We help Irish industrial, construction and service organisations simplify how work gets done safely and consistently.',
    heroImage: '/images/manufacturing-engineer.png',
    heroImageAlt: 'Operations engineer reviewing production equipment on a digital tablet',
    challengesHeading: 'Practical workplace problems we help solve',
    challenges: [
      {
        title: 'Inconsistent ways of working across shifts or sites',
        description:
          'When each supervisor runs tasks differently, quality varies, rework increases and onboarding new hires takes far longer than necessary.',
      },
      {
        title: 'Outdated SOPs that sit in folders unused',
        description:
          'Long, hard-to-read documents do not help operators on the floor. Teams need clear, visual work instructions tied to real tasks.',
      },
      {
        title: 'Spreadsheet-heavy training and mobilisation tracking',
        description:
          'Preparing teams for client sites or audits becomes stressful when certificates, sign-offs and competency records are scattered.',
      },
      {
        title: 'Gaps between operational workflows and safety compliance',
        description:
          'Without joined-up operational sign-off and specialist health and safety governance, compliance feels reactive rather than built in.',
      },
    ],
    approachTitle: 'Practical process improvement, built on the floor',
    approachSteps: [
      {
        step: '01',
        title: 'Walk the Process',
        detail: 'Map how work actually happens today with supervisors and operators — not just how it looks on paper.',
      },
      {
        step: '02',
        title: 'Remove Friction & Duplication',
        detail: 'Identify delays, rework, unclear handovers and compliance blind spots across teams.',
      },
      {
        step: '03',
        title: 'Standardise Clearly',
        detail: 'Create concise SOPs, visual work instructions, training matrices and role sign-off workflows.',
      },
      {
        step: '04',
        title: 'Support Rollout',
        detail: 'Coach supervisors and compliance leads through implementation until the process runs reliably.',
      },
    ],
    servicePaths: [
      '/process/operational-excellence',
      '/process/workforce-compliance-operations',
      '/process/health-safety-risk',
    ],
    partnerCallout: {
      title: 'Working alongside MELA Safety',
      description:
        'For specialist statutory health and safety advisory, risk assessments and safety audits, Telligent Solutions partners with MELA Safety as an independent health and safety specialist — ensuring clear accountability between operational workforce systems and statutory safety expertise.',
    },
  },
  technology: {
    key: 'technology',
    label: 'Technology',
    path: '/technology',
    seoTitle: 'Technology Advisory, Digital Learning & System Integration',
    seoDescription:
      'Independent technology advisory, digital learning platforms (TalentLMS, Moodle/IOMAD), HR partner integration (HiBob) and workflow automation.',
    headline: 'Choose, connect and adopt the right workforce technology.',
    intro:
      'Buying software rarely solves a problem on its own. Organisations often end up with under-used platforms, duplicate spreadsheets and frustrated staff. Telligent Solutions provides clear, vendor-sensible advice alongside hands-on digital learning delivery, system integration and managed support.',
    heroImage: '/images/technology-consulting.png',
    heroImageAlt: 'Technology consultant reviewing digital transformation analytics with clients',
    challengesHeading: 'Technology challenges organisations bring to us',
    challenges: [
      {
        title: 'Unclear requirements before speaking to software vendors',
        description:
          'Without defined workflows and must-have criteria, it is easy to overbuy complex platforms or miss critical compliance features.',
      },
      {
        title: 'Static training materials and low LMS engagement',
        description:
          'PDFs and slide decks uploaded to an unconfigured LMS do not build competence or give managers reliable visibility.',
      },
      {
        title: 'Disconnected HR, training and site operations systems',
        description:
          'Manually copying starter details, training completions and compliance records between platforms wastes hours every week.',
      },
      {
        title: 'Lack of internal bandwidth to manage platforms post-launch',
        description:
          'Learning and workforce systems degrade quickly without someone keeping courses, user groups, automations and reporting up to date.',
      },
    ],
    approachTitle: 'From clear requirements to connected, well-managed systems',
    approachSteps: [
      {
        step: '01',
        title: 'Assess Current Landscape',
        detail: 'Review existing tools, data flows, licensing costs and where manual workarounds are slowing teams down.',
      },
      {
        step: '02',
        title: 'Define Practical Requirements',
        detail: 'Document what your HR, L&D and operations teams actually need before shortlisting or configuring platforms.',
      },
      {
        step: '03',
        title: 'Configure & Integrate',
        detail: 'Implement learning platforms such as TalentLMS or managed Moodle/IOMAD, connect HR tools like HiBob and automate routine handoffs.',
      },
      {
        step: '04',
        title: 'Manage & Optimise',
        detail: 'Provide ongoing platform administration, content updates and user support as your organisation evolves.',
      },
    ],
    servicePaths: [
      '/technology/digital-transformation-advisory',
      '/technology/digital-learning-workforce',
      '/technology/automation-integration',
    ],
    partnerCallout: {
      title: 'Platform expertise and specialist HR technology partnership',
      description:
        'We deliver and manage learning platforms including TalentLMS and Moodle/IOMAD, and work alongside HiBob as a separate HR technology partner where modern HRIS capability forms part of a wider workforce transformation programme.',
    },
  },
};

export const SERVICES: ServiceDetail[] = [
  // PEOPLE PILLAR
  {
    id: 'strategy-culture-alignment',
    slug: 'strategy-culture-alignment',
    path: '/people/strategy-culture-alignment',
    pillar: 'people',
    pillarLabel: 'People',
    title: 'Strategy, Culture & Organisational Alignment',
    shortTitle: 'Strategy & Alignment',
    seoTitle: 'Strategy, Culture & Organisational Alignment',
    seoDescription:
      'Facilitated leadership workshops, organisational readiness reviews, priority setting and cultural alignment for growing Irish businesses.',
    heroSummary:
      'Align your leadership team around clear priorities, test organisational readiness for change and turn strategic goals into practical team commitments.',
    heroImage: '/images/leadership-meeting.png',
    heroImageAlt: 'Senior leadership alignment workshop in progress',
    challengesIntro:
      'Even strong strategies stall when leadership teams hold different assumptions about priorities, pace or departmental ownership.',
    challenges: [
      'Senior managers pulling in different directions during growth, restructuring or post-acquisition integration.',
      'Strategic plans that feel distant from day-to-day operational realities on site or on the factory floor.',
      'Change fatigue caused by launching too many initiatives at once without clear sequencing.',
      'Uncertainty over whether teams have the capacity, leadership behaviours and communication habits to deliver change.',
    ],
    offerings: [
      {
        title: 'Facilitated Leadership Workshops',
        description:
          'Structured, neutral facilitation to surface issues honestly, resolve competing priorities and agree practical actions.',
      },
      {
        title: 'Organisational Readiness Reviews',
        description:
          'Diagnostic interviews and surveys to gauge culture, capacity, communication flow and change readiness before major programmes.',
      },
      {
        title: 'Strategic Priority & Roadmap Definition',
        description:
          'Distilling broad ambitions into 3–5 clear organisational priorities with named owners, milestones and review cadences.',
      },
      {
        title: 'Culture & Values Translation',
        description:
          'Defining the concrete workplace behaviours expected from leaders and teams — moving values off the wall and into daily decisions.',
      },
      {
        title: 'Cross-Functional Alignment Sessions',
        description:
          'Bridging handoffs and expectations between operations, HR, safety, engineering and commercial teams.',
      },
      {
        title: 'Change Communication Planning',
        description:
          'Clear messaging frameworks and manager briefing toolkits so staff understand why changes are happening and what it means for them.',
      },
    ],
    deliverables: [
      'Organisational Readiness Findings & Risk Summary',
      'Agreed 12-Month Priority Roadmap with Accountability Matrix',
      'Practical Behavioural Charter & Leadership Expectations Guide',
      'Quarterly Alignment Review Cadence & Communication Toolkit',
    ],
    caseStudy: {
      label: 'Sample Case Study',
      title: 'Aligning Multi-Site Operations After Rapid Expansion',
      sector: 'Sample — Regional Engineering & Contracting Group, Ireland',
      challenge:
        'Following two years of strong contract growth across three Irish regions, senior managers operated with differing processes, reporting habits and expectations.',
      approach:
        'Telligent Solutions conducted 18 confidential readiness interviews and facilitated a two-day leadership alignment workshop to establish shared priorities and governance.',
      outcome:
        'The leadership team agreed a single 12-month operational plan, standardised weekly site-to-head-office reviews and clarified decision rights across all three regions.',
      image: '/images/construction-team.png',
      imageAlt: 'Engineering and site leadership team on construction project',
      insightSlug: 'building-a-future-ready-workforce',
    },
    relatedSlugs: [
      'management-leadership-development',
      'strategic-people-advisory',
      'operational-excellence',
    ],
  },
  {
    id: 'management-leadership-development',
    slug: 'management-leadership-development',
    path: '/people/management-leadership-development',
    pillar: 'people',
    pillarLabel: 'People',
    title: 'Management & Leadership Development',
    shortTitle: 'Leadership Development',
    seoTitle: 'Management & Leadership Development',
    seoDescription:
      'Capability reviews, leadership masterclasses, practical management programmes and tailored development roadmaps.',
    heroSummary:
      'Equip first-time supervisors, middle managers and senior leaders with the practical confidence and people skills needed to lead high-performing teams.',
    heroImage: '/images/training-workshop.jpg',
    heroImageAlt: 'Managers participating in a practical leadership development workshop',
    challengesIntro:
      'Across construction, manufacturing and growing SMEs, capable technical staff are frequently promoted into management without structured development.',
    challenges: [
      'Supervisors avoiding difficult performance or attendance conversations because they were never shown how to handle them constructively.',
      'Inconsistent management standards between shifts, departments or project sites.',
      'Generic off-the-shelf leadership courses that fail to reflect the realities of industrial and operational workplaces.',
      'Limited visibility into current management capability gaps and future leadership pipeline needs.',
    ],
    offerings: [
      {
        title: 'Management Capability Reviews',
        description:
          'Objective assessment of current leadership strengths and development gaps across supervisors, department heads and senior leads.',
      },
      {
        title: 'Modular Management Programmes',
        description:
          'Structured multi-month programmes covering delegation, accountability, coaching conversations, team briefings and conflict resolution.',
      },
      {
        title: 'Focused Leadership Masterclasses',
        description:
          'Half-day and full-day practical sessions tailored to specific challenges such as leading through change or managing hybrid/site teams.',
      },
      {
        title: 'Supervisor & Line Leader Bootcamps',
        description:
          'Practical, jargon-free support built specifically for newly promoted forepersons, shift leads and technical team leaders.',
      },
      {
        title: 'Individual & Cohort Development Roadmaps',
        description:
          'Clear 6–12 month development plans linking formal learning, workplace projects and manager mentoring.',
      },
      {
        title: 'On-the-Job Coaching & Transfer Support',
        description:
          'Follow-up check-ins and workplace assignments that turn classroom concepts into observable daily management habits.',
      },
    ],
    deliverables: [
      'Leadership Capability Review Report & Competency Benchmark',
      'Custom Programme Curriculum & Practical Manager Playbooks',
      'Individual Development Roadmaps for Participating Managers',
      'Post-Programme Impact & Line-Manager Feedback Summary',
    ],
    caseStudy: {
      label: 'Sample Case Study',
      title: 'Building Frontline Supervisor Confidence in Precision Manufacturing',
      sector: 'Sample — Irish Medical & Industrial Manufacturing Facility',
      challenge:
        'Shift supervisors had strong technical knowledge but struggled with structured handovers, performance feedback and consistent absence management.',
      approach:
        'We completed a capability review across 14 supervisors and delivered a four-module practical leadership programme paired with workplace coaching.',
      outcome:
        'Supervisors adopted consistent daily shift huddles and structured 1-to-1 check-ins, reducing escalation of routine floor issues to senior plant management.',
      image: '/images/training-workshop.jpg',
      imageAlt: 'Practical leadership workshop for operations managers',
      insightSlug: 'creating-high-performance-teams',
    },
    relatedSlugs: [
      'strategy-culture-alignment',
      'strategic-people-advisory',
      'digital-learning-workforce',
    ],
  },
  {
    id: 'strategic-people-advisory',
    slug: 'strategic-people-advisory',
    path: '/people/strategic-people-advisory',
    pillar: 'people',
    pillarLabel: 'People',
    title: 'Strategic People Advisory & Organisational Development',
    shortTitle: 'Strategic People Advisory',
    seoTitle: 'Strategic People Advisory & Organisational Development',
    seoDescription:
      'Strategic HR advisory, workforce planning, organisational design, role clarity and succession planning for Irish organisations.',
    heroSummary:
      'Senior-level people advice to help your organisation design clear structures, plan future workforce needs and protect critical leadership succession.',
    heroImage: '/images/leadership-meeting.png',
    heroImageAlt: 'HR and executive team reviewing organisational structure and workforce planning',
    challengesIntro:
      'Growing organisations often reach a point where operational HR administration is covered, yet strategic workforce structure and succession remain reactive.',
    challenges: [
      'Ambiguous reporting lines and overlapping job descriptions causing friction and slow decisions.',
      'Hiring reactively project-by-project instead of planning skills and headcount ahead of demand.',
      'Single points of failure where vital technical or client knowledge sits with one or two key individuals.',
      'Managing Directors or internal HR managers needing an experienced sounding board on complex organisational decisions.',
    ],
    offerings: [
      {
        title: 'Strategic HR & People Advisory',
        description:
          'Ongoing board and leadership advisory on people strategy, retention, reward principles and organisational change.',
      },
      {
        title: 'Workforce Planning & Capacity Modelling',
        description:
          'Forecasting critical skills, headcount mix and training lead times against your 12–36 month project and production pipeline.',
      },
      {
        title: 'Organisational Structure & Design',
        description:
          'Reviewing spans of control, reporting lines and team structures so the organisation scales cleanly without unnecessary layers.',
      },
      {
        title: 'Role Clarity & Accountability Frameworks',
        description:
          'Clear, practical role profiles and decision-making matrices (such as RACI) that eliminate guesswork between teams.',
      },
      {
        title: 'Succession Planning & Talent Mapping',
        description:
          'Identifying critical operational and leadership roles, assessing internal readiness and building structured cover plans.',
      },
      {
        title: 'HR Operating Model & Policy Review',
        description:
          'Strengthening internal HR capability, manager self-service and core people processes as headcount grows.',
      },
    ],
    deliverables: [
      'Target Organisational Structure & Transition Plan',
      'Workforce Plan & Critical Skills Gap Forecast',
      'Updated Role Profiles & Cross-Team Accountability Matrix',
      'Key-Role Succession & Retention Action Plan',
    ],
    caseStudy: {
      label: 'Sample Case Study',
      title: 'Succession & Structure Review for a Multi-Division Irish SME',
      sector: 'Sample — Industrial Services & Facilities Group, Leinster',
      challenge:
        'At 140 employees, the Managing Director was still acting as the escalation point for operational staffing, hiring approvals and key client handoffs.',
      approach:
        'Telligent Solutions reviewed the leadership structure, clarified division manager accountabilities and built a 24-month workforce and succession plan.',
      outcome:
        'Clear regional accountability freed executive capacity for strategic growth while establishing internal succession paths for four senior operational roles.',
      image: '/images/leadership-meeting.png',
      imageAlt: 'Executive team discussing workforce planning and succession',
      insightSlug: 'building-a-future-ready-workforce',
    },
    relatedSlugs: [
      'strategy-culture-alignment',
      'management-leadership-development',
      'digital-learning-workforce',
    ],
  },

  // PROCESS PILLAR
  {
    id: 'operational-excellence',
    slug: 'operational-excellence',
    path: '/process/operational-excellence',
    pillar: 'process',
    pillarLabel: 'Process',
    title: 'Operational Excellence & Process Improvement',
    shortTitle: 'Operational Excellence',
    seoTitle: 'Operational Excellence & Process Improvement',
    seoDescription:
      'Practical process reviews, workflow mapping, clear SOPs, visual work instructions and hands-on implementation support.',
    heroSummary:
      'Remove operational bottlenecks, standardise best practice and give teams clear, usable procedures that improve quality, throughput and consistency.',
    heroImage: '/images/manufacturing-engineer.png',
    heroImageAlt: 'Engineer conducting operational process review in manufacturing plant',
    challengesIntro:
      'Inefficient workflows silently drain margin, frustrate skilled staff and create quality or delivery delays across manufacturing, engineering and service teams.',
    challenges: [
      'Critical processes relying on informal "tribal knowledge" held by long-serving staff.',
      'Repeated delays at departmental handoffs — such as estimating to project delivery, or maintenance to production.',
      'Lengthy text-heavy SOPs that operators rarely consult on the shop floor or on site.',
      'Continuous improvement ideas failing to stick after initial workshops due to weak follow-through.',
    ],
    offerings: [
      {
        title: 'End-to-End Process Reviews',
        description:
          'Objective diagnosis of core operational workflows to pinpoint delays, rework, bottlenecks and unnecessary handoffs.',
      },
      {
        title: 'Practical Workflow Mapping',
        description:
          'Clear visual process maps built with the people doing the work, establishing shared understanding across departments.',
      },
      {
        title: 'Standard Operating Procedures (SOPs)',
        description:
          'Concise, plain-English SOPs structured for audit readiness and real operational clarity rather than shelf-ware.',
      },
      {
        title: 'Visual Work Instructions',
        description:
          'Step-by-step photographic and visual guides designed for quick reference at workstations, assembly lines or site cabins.',
      },
      {
        title: 'Handoff & Shift Communication Design',
        description:
          'Standardised daily management boards, shift handover checklists and escalation routines.',
      },
      {
        title: 'Hands-On Implementation Support',
        description:
          'Working alongside supervisors and team leads during rollout to refine procedures and embed lasting operational discipline.',
      },
    ],
    deliverables: [
      'Current-State & Future-State Workflow Maps',
      'Prioritised Bottleneck & Quick-Win Action Register',
      'Standardised SOP & Visual Work Instruction Library',
      'Supervisor Rollout Checklist & 90-Day Embedding Plan',
    ],
    caseStudy: {
      label: 'Sample Case Study',
      title: 'Driving Operational Excellence in Manufacturing',
      sector: 'Sample — Precision Components Manufacturer, Midlands, Ireland',
      challenge:
        'Variation between day and night shifts led to inconsistent machine changeovers, rework and extended onboarding times for new production operators.',
      approach:
        'Telligent Solutions mapped core line workflows alongside operators, replaced legacy text manuals with visual work instructions and introduced structured shift handovers.',
      outcome:
        'Teams achieved consistent changeover standards across shifts and cut structured operator onboarding time by creating clear, repeatable floor reference guides.',
      image: '/images/manufacturing-engineer.png',
      imageAlt: 'Manufacturing engineer inspecting industrial equipment with tablet',
      insightSlug: 'operational-excellence-in-irish-manufacturing',
    },
    relatedSlugs: [
      'workforce-compliance-operations',
      'health-safety-risk',
      'automation-integration',
    ],
  },
  {
    id: 'workforce-compliance-operations',
    slug: 'workforce-compliance-operations',
    path: '/process/workforce-compliance-operations',
    pillar: 'process',
    pillarLabel: 'Process',
    title: 'Workforce & Compliance Operations',
    shortTitle: 'Workforce & Compliance',
    seoTitle: 'Workforce & Compliance Operations',
    seoDescription:
      'Competency assessments, training matrices, mobilisation workflows, structured onboarding and workforce sign-off systems.',
    heroSummary:
      'Ensure every employee and contractor is competent, onboarded and verified before stepping onto site or operating critical equipment.',
    heroImage: '/images/construction-team.png',
    heroImageAlt: 'Mobilised construction and engineering crew ready on site',
    challengesIntro:
      'In construction, engineering, life sciences and manufacturing, compliance failures or delayed site mobilisation carry serious operational and commercial consequences.',
    challenges: [
      'Scattered spreadsheets tracking Safe Pass, CSCS cards, equipment tickets and internal SOP training.',
      'Project mobilisation delayed because compliance coordinators cannot verify workforce readiness quickly.',
      'New starters or agency staff arriving on site without consistent role-specific onboarding and sign-off.',
      'Audit anxiety when asked to prove an operator was assessed as competent for a specific task or machine.',
    ],
    offerings: [
      {
        title: 'Competency Assessment Frameworks',
        description:
          'Role-specific skills and practical sign-off criteria defining what "verified competent" looks like for each operational role.',
      },
      {
        title: 'Role-Based Training Matrices',
        description:
          'Clear, maintainable matrices linking mandatory regulatory tickets, internal SOPs and refresher cycles to every job role.',
      },
      {
        title: 'Site & Project Mobilisation Workflows',
        description:
          'Repeatable pre-start clearance checklists ensuring documentation, inductions and clearances are complete before day one.',
      },
      {
        title: 'Structured Workforce Onboarding',
        description:
          'Consistent day-one, week-one and 30-day onboarding journeys for permanent hires, apprentices and contractors.',
      },
      {
        title: 'Workforce Sign-Off & Verification Processes',
        description:
          'Auditable digital or paper-based sign-off workflows connecting supervisor observation with central compliance records.',
      },
      {
        title: 'Subcontractor & Agency Readiness Controls',
        description:
          'Clear pre-qualification and induction verification standards for third-party labour on your sites.',
      },
    ],
    deliverables: [
      'Master Role-Based Training & Competency Matrix',
      'Practical Task Sign-Off Checklists & Assessor Guide',
      'Standardised Pre-Mobilisation & Site Induction Workflow',
      'Audit-Ready Compliance Governance & Escalation Routine',
    ],
    caseStudy: {
      label: 'Sample Case Study',
      title: 'Streamlining Multi-Site Mobilisation & Competency Sign-Off',
      sector: 'Sample — Mechanical & Electrical Contractor, Dublin & Cork',
      challenge:
        'Rapid project ramp-up across pharmaceutical and commercial builds created administrative bottlenecks verifying tickets, inductions and task sign-offs.',
      approach:
        'We consolidated 11 site spreadsheets into a single role-based training matrix and implemented a pre-mobilisation readiness gate with digital sign-off.',
      outcome:
        'Project managers gained immediate visibility of crew readiness 72 hours prior to site start, eliminating avoidable gate delays.',
      image: '/images/construction-team.png',
      imageAlt: 'Engineering team prepared for site mobilisation',
      insightSlug: 'streamlining-workforce-compliance-and-mobilisation',
    },
    relatedSlugs: [
      'health-safety-risk',
      'operational-excellence',
      'digital-learning-workforce',
    ],
  },
  {
    id: 'health-safety-risk',
    slug: 'health-safety-risk',
    path: '/process/health-safety-risk',
    pillar: 'process',
    pillarLabel: 'Process',
    title: 'Health, Safety & Risk Management',
    shortTitle: 'Health, Safety & Risk',
    seoTitle: 'Health, Safety & Risk Management | With Partner MELA Safety',
    seoDescription:
      'Connecting operational workforce workflows, training compliance and competency sign-off with specialist independent H&S partner MELA Safety.',
    heroSummary:
      'Bridge the gap between statutory health and safety standards and everyday workforce execution — supported by our independent specialist partner, MELA Safety.',
    heroImage: '/images/safety-compliance.jpg',
    heroImageAlt: 'Health and safety inspection and competency review on site',
    challengesIntro:
      'Strong safety performance requires both specialist statutory expertise and operational systems that make safe working easy to follow and verify every day.',
    challenges: [
      'Safety statements and risk assessments existing separately from how teams are actually trained, inducted and supervised.',
      'Difficulty tracking whether workers have read, understood and demonstrated competence against updated RAMS or SOPs.',
      'Inconsistent safety communication and near-miss follow-through across busy operational sites.',
      'Need for independent statutory health and safety advice alongside practical workforce and system implementation.',
    ],
    offerings: [
      {
        title: 'Safety-Linked Training & Competency Workflows',
        description:
          'Connecting mandatory H&S training, task-specific briefings and practical competency sign-off into daily operations.',
      },
      {
        title: 'Operational Risk & Procedure Integration',
        description:
          'Embedding safety controls directly into clear visual work instructions and SOPs so teams do not rely on separate binders.',
      },
      {
        title: 'Digital Safety Induction & Record Tracking',
        description:
          'Structuring digital inductions, acknowledgement logs and refresher reminders to eliminate manual paperwork gaps.',
      },
      {
        title: 'Supervisor Safety Leadership Coaching',
        description:
          'Helping line managers run effective toolbox talks, pre-task briefings and constructive safety observations.',
      },
      {
        title: 'Contractor & Visitor Onboarding Controls',
        description:
          'Clear pre-arrival verification workflows ensuring external contractors meet site safety requirements before work begins.',
      },
      {
        title: 'Coordinated Statutory H&S Advisory (via MELA Safety)',
        description:
          'Seamless coordination with MELA Safety when your organisation requires independent statutory health and safety consultancy, audits or risk assessments.',
      },
    ],
    deliverables: [
      'Joined-Up Workforce Safety & Training Governance Map',
      'Safety-Integrated SOP & Induction Framework',
      'Clear Scope Split Between Operational Delivery and Statutory H&S Advisory',
      'Coordinated Referral & Working Plan with MELA Safety (where engaged)',
    ],
    partnerDistinction: {
      partnerName: 'MELA Safety',
      summary:
        'Telligent Solutions is not a statutory health and safety consultancy. We work alongside MELA Safety, our independent health and safety partner in Ireland, so clients receive specialist statutory safety advice alongside Telligent’s workforce, process and technology implementation — with clear boundaries and accountability.',
      telligentRoleTitle: 'Telligent Solutions — Workforce, Process & Systems',
      telligentRolePoints: [
        'Training matrices, competency verification and digital induction workflows',
        'Operational SOPs, visual work instructions and shift communication routines',
        'Learning platform configuration and compliance tracking automation',
        'Supervisor leadership and safety communication capability',
      ],
      partnerRoleTitle: 'MELA Safety — Independent Health & Safety Partner',
      partnerRolePoints: [
        'Statutory health and safety advisory and HSA compliance guidance',
        'Safety Statements, Risk Assessments and Method Statements (RAMS)',
        'Independent site safety inspections, audits and incident investigations',
        'Specialist occupational health, safety and environmental consultancy',
      ],
      partnerWebsiteNote:
        'MELA Safety operates as an independent specialist consultancy. Clients may engage MELA Safety directly or as part of a coordinated transformation programme.',
    },
    caseStudy: {
      label: 'Sample Case Study',
      title: 'Integrating Safety Controls Into Daily Shop-Floor Operations',
      sector: 'Sample — Structural Fabrication & Engineering Business, Ireland',
      challenge:
        'Audit actions repeatedly highlighted a gap between formal risk assessments and how new operators were briefed and signed off on machinery.',
      approach:
        'Working alongside independent H&S advice from MELA Safety, Telligent rebuilt machine-specific work instructions, training matrices and supervisor sign-off records.',
      outcome:
        'Operators gained clear point-of-use safety instructions while management achieved full traceability from risk assessment to verified operator sign-off.',
      image: '/images/safety-compliance.jpg',
      imageAlt: 'Safety inspection and digital compliance check on manufacturing floor',
      insightSlug: 'streamlining-workforce-compliance-and-mobilisation',
    },
    relatedSlugs: [
      'workforce-compliance-operations',
      'operational-excellence',
      'digital-learning-workforce',
    ],
  },

  // TECHNOLOGY PILLAR
  {
    id: 'digital-transformation-advisory',
    slug: 'digital-transformation-advisory',
    path: '/technology/digital-transformation-advisory',
    pillar: 'technology',
    pillarLabel: 'Technology',
    title: 'Digital Transformation & Technology Advisory',
    shortTitle: 'Technology Advisory',
    seoTitle: 'Digital Transformation & Technology Advisory',
    seoDescription:
      'Independent technology assessments, clear business requirements, objective system selection and practical implementation roadmaps.',
    heroSummary:
      'Make confident software and digital investments with clear requirements, objective system selection and realistic implementation roadmaps.',
    heroImage: '/images/technology-consulting.png',
    heroImageAlt: 'Technology advisor walking business leaders through system roadmap',
    challengesIntro:
      'Many mid-sized organisations invest in HR, learning or operational software after a convincing sales demo, only to discover later that key workflows do not fit.',
    challenges: [
      'Overlapping legacy tools, spreadsheets and point solutions creating data silos across HR and operations.',
      'Difficulty translating operational needs into clear technical requirements for vendor evaluation.',
      'Internal hesitation or poor adoption after previous software rollouts missed expectations.',
      'Unclear sequencing — unsure what to fix in processes first before purchasing new technology.',
    ],
    offerings: [
      {
        title: 'Current-State Technology Assessments',
        description:
          'Clear audit of existing HR, learning, compliance and operational systems, identifying gaps, duplication and integration risks.',
      },
      {
        title: 'Business & Functional Requirements Definition',
        description:
          'Documenting practical user journeys, reporting needs and compliance requirements across all stakeholder groups.',
      },
      {
        title: 'Objective System Selection & Vendor Evaluation',
        description:
          'Structured longlisting, scripted vendor demonstrations and objective scoring criteria tailored to your budget and scale.',
      },
      {
        title: 'Phased Implementation Roadmaps',
        description:
          'Realistic rollout plans balancing quick wins, data migration, internal bandwidth and change management.',
      },
      {
        title: 'Client-Side Project & Change Governance',
        description:
          'Representing your business interests during vendor onboarding so timelines, scope and user adoption stay on track.',
      },
      {
        title: 'Pre-Implementation Process Readiness',
        description:
          'Tidying workflows, naming conventions and role structures before configuration so you do not automate broken habits.',
      },
    ],
    deliverables: [
      'Technology Landscape & Gap Assessment Report',
      'Prioritised Functional & Technical Requirements Specification',
      'Vendor Comparison Matrix & Selection Recommendation',
      'Phased 6–18 Month Digital Implementation Roadmap',
    ],
    caseStudy: {
      label: 'Sample Case Study',
      title: 'Selecting a Unified People & Learning Stack for a Growing Group',
      sector: 'Sample — Multi-Site Commercial Services Business, Ireland',
      challenge:
        'At 220 staff, HR records, leave tracking, onboarding and compliance training were split across five disconnected tools and manual spreadsheets.',
      approach:
        'Telligent ran stakeholder workshops across HR, finance and site operations, produced a clear requirements matrix and led structured vendor demos.',
      outcome:
        'The client selected a right-sized HRIS and dedicated LMS architecture with a phased six-month rollout plan and zero surprise licensing costs.',
      image: '/images/technology-consulting.png',
      imageAlt: 'Digital transformation review session with leadership team',
      insightSlug: 'role-of-digital-learning-in-2027',
    },
    relatedSlugs: [
      'digital-learning-workforce',
      'automation-integration',
      'operational-excellence',
    ],
  },
  {
    id: 'digital-learning-workforce',
    slug: 'digital-learning-workforce',
    path: '/technology/digital-learning-workforce',
    pillar: 'technology',
    pillarLabel: 'Technology',
    title: 'Digital Learning & Workforce Technology',
    shortTitle: 'Digital Learning & LMS',
    seoTitle: 'Digital Learning & Workforce Technology | TalentLMS, Moodle & HiBob',
    seoDescription:
      'Bespoke digital learning content, LMS implementation with TalentLMS and managed Moodle/IOMAD, plus HRIS alignment with HiBob.',
    heroSummary:
      'Deliver engaging digital training, configure dependable learning platforms such as TalentLMS or managed Moodle/IOMAD, and align seamlessly with modern HR technology like HiBob.',
    heroImage: '/images/training-workshop.jpg',
    heroImageAlt: 'Team exploring digital learning modules and workforce training platform',
    challengesIntro:
      'Deskless, site-based and multi-shift workforces need training they can complete quickly on mobile or tablet — backed by reliable compliance reporting for managers.',
    challenges: [
      'Classroom-only inductions delaying new-hire starts and tying up senior supervisors.',
      'Off-the-shelf eLearning modules that feel generic and fail to reflect your actual site rules or equipment.',
      'LMS platforms launched without proper user groups, automated enrolments or renewal reminders.',
      'Keeping learner records synchronised with core HR systems as staff join, move roles or leave.',
    ],
    offerings: [
      {
        title: 'Bespoke Digital Learning Content',
        description:
          'Interactive, plain-English SCORM and micro-learning modules covering site inductions, SOPs, compliance and onboarding.',
      },
      {
        title: 'TalentLMS Implementation & Configuration',
        description:
          'Fast, clean setup of TalentLMS including branches, learning paths, certification rules, branding and manager dashboards.',
      },
      {
        title: 'Managed Moodle & IOMAD Hosting / Administration',
        description:
          'Multi-tenant Moodle and IOMAD architecture ideal for organisations managing client portals, training academies or complex compliance structures.',
      },
      {
        title: 'Compliance & Refresher Automation',
        description:
          'Automated enrolment rules, expiry notifications and role-based learning assignments aligned to your training matrix.',
      },
      {
        title: 'Blended Learning & QR Point-of-Use Guides',
        description:
          'Combining short digital pre-work with practical on-the-floor sign-off and QR-linked workstation guides.',
      },
      {
        title: 'HR Technology Alignment (HiBob Partner)',
        description:
          'Connecting people data and onboarding journeys alongside HiBob as a separate HR technology partner where modern HRIS capability is needed.',
      },
    ],
    deliverables: [
      'Configured Learning Platform (TalentLMS or Managed Moodle/IOMAD)',
      'Custom Branded Digital Induction & Core Compliance Modules',
      'Role-Based Learning Paths & Automated Renewal Rules',
      'Administrator Handover Guide & Ongoing Managed Support Options',
    ],
    partnerDistinction: {
      partnerName: 'HiBob (Separate HR Technology Partner)',
      summary:
        'While Telligent Solutions designs and delivers digital learning content and learning management platforms (including TalentLMS and managed Moodle/IOMAD), we also collaborate with HiBob as a separate HR technology partner for organisations modernising their core HRIS.',
      telligentRoleTitle: 'Telligent Solutions — Digital Learning & L&D Systems',
      telligentRolePoints: [
        'Digital induction, SOP and compliance eLearning content production',
        'TalentLMS implementation and ongoing platform administration',
        'Managed Moodle / IOMAD portals for internal teams or external training delivery',
        'Competency mapping, learning pathways and compliance reporting',
      ],
      partnerRoleTitle: 'HiBob — Separate HR Technology Partner',
      partnerRolePoints: [
        'Modern cloud HRIS for core employee records, time off and onboarding workflows',
        'Org charts, people analytics and compensation / performance cycles',
        'Central source of truth for employee lifecycle events (joiners, movers, leavers)',
        'Integrated cleanly with learning platforms via automated syncs where required',
      ],
      partnerWebsiteNote:
        'HiBob is an independent HRIS vendor and separate technology partner; licensing and platform contracts remain clearly delineated.',
    },
    caseStudy: {
      label: 'Sample Case Study',
      title: 'Cutting Site Induction Bottlenecks with Digital Learning & TalentLMS',
      sector: 'Sample — Civil & Infrastructure Contractor, Ireland',
      challenge:
        'Every Monday morning, supervisors spent up to two hours repeating verbal inductions before crews could begin work on site.',
      approach:
        'Telligent produced a 20-minute mobile-friendly digital site induction and configured TalentLMS with automated pre-start enrolments and completion certificates.',
      outcome:
        'New arrivals completed core site rules before arrival, allowing supervisors to focus Monday briefings on live site hazards and daily task allocation.',
      image: '/images/irish-infrastructure.jpg',
      imageAlt: 'Modern commercial infrastructure site in Dublin Ireland',
      insightSlug: 'role-of-digital-learning-in-2027',
    },
    relatedSlugs: [
      'automation-integration',
      'digital-transformation-advisory',
      'workforce-compliance-operations',
    ],
  },
  {
    id: 'automation-integration',
    slug: 'automation-integration',
    path: '/technology/automation-integration',
    pillar: 'technology',
    pillarLabel: 'Technology',
    title: 'Automation, Integration & Managed Technology',
    shortTitle: 'Automation & Integration',
    seoTitle: 'Automation, Integration & Managed Technology',
    seoDescription:
      'System integrations, practical workflow automation, reporting dashboards and ongoing managed workforce technology support.',
    heroSummary:
      'Connect your HR, learning and operational tools so records stay accurate automatically — backed by dependable ongoing technical support.',
    heroImage: '/images/technology-consulting.png',
    heroImageAlt: 'Consultant reviewing automated system integration architecture',
    challengesIntro:
      'Even great software creates frustration when teams still have to export CSVs, re-key starter details or chase missing compliance notifications manually.',
    challenges: [
      'Manual double-entry between HRIS, LMS, payroll and site access or compliance spreadsheets.',
      'Delayed reporting where managers only discover expired training tickets after an audit or site check.',
      'Broken workflows when internal champions leave and nobody owns system administration.',
      'Ad-hoc no-code automations built without proper error handling, security or documentation.',
    ],
    offerings: [
      {
        title: 'HRIS, LMS & Operations System Integrations',
        description:
          'Reliable API and webhook integrations syncing starters, role changes and leavers between HR platforms (such as HiBob) and learning systems.',
      },
      {
        title: 'Compliance & Onboarding Workflow Automation',
        description:
          'Automated task triggers for pre-start onboarding, certificate expiry reminders, manager escalations and document sign-offs.',
      },
      {
        title: 'Unified Reporting & Compliance Dashboards',
        description:
          'Bringing training completions, readiness status and operational KPIs into clear, manager-friendly dashboards.',
      },
      {
        title: 'Managed LMS & Platform Administration',
        description:
          'Dedicated monthly support covering user management, course updates, group rules, reporting requests and issue resolution.',
      },
      {
        title: 'Data Clean-Up & Migration Support',
        description:
          'Structured validation and migration of legacy training histories and employee records without losing audit trails.',
      },
      {
        title: 'Practical Microsoft 365 & SharePoint Workflows',
        description:
          'Streamlining internal document control, SOP approval and form workflows using the Microsoft tools your team already owns.',
      },
    ],
    deliverables: [
      'Integration Architecture & Data Mapping Documentation',
      'Tested Automated Workflows with Monitoring & Exception Alerts',
      'Live Management & Compliance Reporting Views',
      'Managed Support SLA & Quarterly System Optimisation Review',
    ],
    caseStudy: {
      label: 'Sample Case Study',
      title: 'Automating Starter-to-Training Sync & Expiry Alerts',
      sector: 'Sample — Food & Beverage Manufacturing Group, Ireland',
      challenge:
        'HR and Training coordinators spent over six hours every week manually updating spreadsheets, creating LMS accounts and emailing managers about expiring certificates.',
      approach:
        'Telligent connected the client’s HR platform to their LMS via automated sync rules and built scheduled 60/30/14-day manager expiry notifications.',
      outcome:
        'New hires now receive role-specific training automatically on start date, and plant managers maintain clean audit-ready compliance logs without manual chasing.',
      image: '/images/manufacturing-engineer.png',
      imageAlt: 'Industrial manufacturing operations supported by automated compliance workflows',
      insightSlug: 'streamlining-workforce-compliance-and-mobilisation',
    },
    relatedSlugs: [
      'digital-learning-workforce',
      'digital-transformation-advisory',
      'workforce-compliance-operations',
    ],
  },
];

export function getServiceByPath(path: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.path === path);
}

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByPillar(pillar: 'people' | 'process' | 'technology'): ServiceDetail[] {
  return SERVICES.filter((s) => s.pillar === pillar);
}
