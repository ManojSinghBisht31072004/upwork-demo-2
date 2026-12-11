import type { LeadershipProfile, PartnerProfile } from '@/src/types';

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: 'leader-1',
    name: 'Conor Gallagher',
    role: 'Managing Principal — Strategy & Process Advisory (Sample Profile)',
    isSample: true,
    bio: 'Sample leadership profile — ready to be replaced with final founder biography. Advises Managing Directors and Operations Leaders across Irish manufacturing, construction and engineering on operational excellence, workflow design and leadership alignment.',
    focusAreas: [
      'Operational Excellence',
      'Organisational Alignment',
      'Manufacturing & Site Operations',
    ],
    image: '/images/construction-team.png',
    imageAlt: 'Operations and engineering team on site',
  },
  {
    id: 'leader-2',
    name: 'Aoife Brennan',
    role: 'Principal Consultant — People & Leadership Development (Sample Profile)',
    isSample: true,
    bio: 'Sample leadership profile — ready to be replaced with final consultant biography. Partners with HR teams and senior managers on leadership capability reviews, management programmes, workforce planning and succession design.',
    focusAreas: [
      'Leadership Development',
      'Strategic HR Advisory',
      'Succession & Role Clarity',
    ],
    image: '/images/leadership-meeting.png',
    imageAlt: 'Executive facilitator leading a leadership session',
  },
  {
    id: 'leader-3',
    name: 'Darragh Nolan',
    role: 'Head of Learning & Workforce Technology (Sample Profile)',
    isSample: true,
    bio: 'Sample leadership profile — ready to be replaced with final technology lead biography. Leads technology advisory, TalentLMS and managed Moodle/IOMAD deployments, digital learning production and HR/compliance system integrations.',
    focusAreas: [
      'Digital Learning & LMS',
      'Technology Selection',
      'Automation & Integrations',
    ],
    image: '/images/technology-consulting.png',
    imageAlt: 'Technology consultant presenting system roadmap',
  },
];

export const SPECIALIST_PARTNERS: PartnerProfile[] = [
  {
    name: 'MELA Safety',
    category: 'Independent Health & Safety Partner',
    description:
      'Provides specialist statutory health and safety consultancy across Ireland, including Safety Statements, risk assessments, site safety audits and HSA compliance guidance.',
    boundaryNote:
      'Telligent Solutions handles workforce training matrices, compliance workflows and operational systems; MELA Safety operates independently for statutory health and safety advisory.',
  },
  {
    name: 'HiBob',
    category: 'HR Technology Partner',
    description:
      'Modern cloud HRIS platform supporting core employee records, onboarding workflows, time off, org charts and people analytics for growing organisations.',
    boundaryNote:
      'Telligent Solutions delivers digital learning content, TalentLMS / Moodle platforms and workflow integrations, collaborating alongside HiBob as a separate HR technology partner.',
  },
];

export const WORKING_APPROACH_STEPS = [
  {
    number: '01',
    title: 'Understand the Real Workplace',
    description:
      'We start by listening to leadership, HR, supervisors and frontline teams so recommendations reflect how work actually happens — not abstract theory.',
  },
  {
    number: '02',
    title: 'Join Up People, Process & Tech',
    description:
      'Training fails without clear processes, and software fails without capable managers. We align all three pillars in plain English.',
  },
  {
    number: '03',
    title: 'Deliver Practical Outputs',
    description:
      'Clear priorities, usable SOPs, role-based training matrices and configured learning platforms built for busy operational teams.',
  },
  {
    number: '04',
    title: 'Support Lasting Adoption',
    description:
      'From supervisor coaching to managed LMS support and specialist partner coordination, we stay alongside your team until change sticks.',
  },
];
