import type { AdvisoryService, JourneyStep, WhyChooseUsItem } from '@/types';

export const ADVISORY_SERVICES: AdvisoryService[] = [
  {
    number: '01',
    id: 'university-selection',
    title: 'University Selection & Course Shortlisting',
    shortDescription:
      'Academic profile evaluation and balanced shortlists across UK, US, and Canadian universities tailored to your goals and budget.',
    fullDescription:
      'Choosing where to apply shapes both your academic experience and long-term options. We evaluate your transcripts, curriculum background (CBSE, ISC, IB, A-Level, or Chinese high school and university grading scales), subject interests, and family budget to build a realistic shortlist across ambitious, target, and foundational choices.',
    deliverables: [
      'One-to-one academic profile and transcript assessment',
      'Curriculum and prerequisite verification across target countries',
      'Balanced shortlist comparing course modules, tuition, and city living costs',
      'Clear timeline calendar for UCAS, Common App, and direct university deadlines',
    ],
    whoItHelps: 'High school students, undergraduate transfer applicants, and final-year university students.',
  },
  {
    number: '02',
    id: 'application-guidance',
    title: 'Application Guidance & Documentation',
    shortDescription:
      'Structured review of personal statements, statements of purpose, academic CVs, and reference coordination.',
    fullDescription:
      'Strong applications communicate academic motivation clearly without exaggeration. Our advisors guide you through every required form, essay prompt, and supporting record so your submission reflects your genuine academic voice and meets admissions standards.',
    deliverables: [
      'Structured brainstorming and iterative feedback on Personal Statements and SOPs',
      'Academic CV formatting suited to UK, US, or Canadian admissions readers',
      'Guidance for academic referees on recommendation timelines and formats',
      'Complete document verification for transcripts, English proficiency, and portfolios',
    ],
    whoItHelps: 'Applicants seeking clear, ethical editorial structure across multiple university portals.',
  },
  {
    number: '03',
    id: 'admission-support',
    title: 'Admission & Offer Management Support',
    shortDescription:
      'Interview preparation, conditional offer tracking, scholarship applications, and final acceptance decisions.',
    fullDescription:
      'Once applications are submitted, timely follow-up makes a measurable difference. We help you prepare for academic or scholarship interviews, interpret conditional offer requirements, meet deposit deadlines, and compare final offers objectively.',
    deliverables: [
      'Mock academic and scholarship interviews with practical feedback',
      'Tracking conditional offer requirements and predicted vs. final grade submissions',
      'Guidance on merit scholarship essays and external funding calendars',
      'Side-by-side comparison of final offers, curriculum depth, and net costs',
    ],
    whoItHelps: 'Offer holders navigating conditional terms, waitlists, or competing admissions offers.',
  },
  {
    number: '04',
    id: 'visa-guidance',
    title: 'Student Visa & Financial Readiness Guidance',
    shortDescription:
      'Step-by-step preparation for UK Student Route, US F-1, and Canadian Study Permit documentation.',
    fullDescription:
      'Visa preparation requires accuracy, transparency, and early financial planning. While official visa decisions rest solely with government authorities, we help students and parents organize compliant financial evidence, sponsorship letters, and interview readiness well ahead of intake deadlines.',
    deliverables: [
      'Country-specific financial documentation and bank statement formatting checklists',
      'CAS (UK), I-20 (USA), and Provincial Attestation / LOA (Canada) document verification',
      'Practice sessions for credibility and F-1 visa interviews',
      'Medical, biometrics, and tuberculosis or police clearance scheduling guidance',
    ],
    whoItHelps: 'Confirmed offer holders and parents preparing financial and immigration paperwork from India or China.',
  },
  {
    number: '05',
    id: 'pre-departure',
    title: 'Pre-Departure & Transition Assistance',
    shortDescription:
      'Practical briefings on university housing, banking, health cover, flight planning, and academic expectations.',
    fullDescription:
      'Moving abroad is smoother when logistics and academic expectations are clear before you board your flight. Our pre-departure sessions cover accommodation comparisons, overseas banking, NHS or university health insurance, packing essentials, and adapting to Western seminar and grading styles.',
    deliverables: [
      'On-campus hall vs. private student accommodation comparison checklists',
      'Guidance on overseas bank accounts, remittance, and forex cards',
      'Arrival registration, course enrolment, and health insurance orientation',
      'Academic culture briefing covering referencing, seminars, and independent study',
    ],
    whoItHelps: 'Departing students and families preparing for their first term overseas.',
  },
];

export const STUDENT_JOURNEY: JourneyStep[] = [
  {
    step: '01',
    phase: 'Months 1–2',
    title: 'Profile Review & Destination Strategy',
    description:
      'Assess academic grades, subject strengths, budget, and career goals to select the right countries and courses.',
  },
  {
    step: '02',
    phase: 'Months 3–5',
    title: 'University Shortlist & Essay Preparation',
    description:
      'Finalize a balanced shortlist, register English or entrance tests, and craft authentic statements and CVs.',
  },
  {
    step: '03',
    phase: 'Months 6–8',
    title: 'Applications, Interviews & Offer Review',
    description:
      'Submit verified applications on time, prepare for admissions interviews, and evaluate incoming offers.',
  },
  {
    step: '04',
    phase: 'Months 9–11',
    title: 'Visa Filing & Pre-Departure Briefing',
    description:
      'Organize financial records, complete visa filings, arrange university housing, and prepare for campus arrival.',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Built Specifically for India & China Applicants',
    description:
      'Our advisors understand regional school boards, university grading scales, financial documentation norms, and family priorities across both countries.',
  },
  {
    number: '02',
    title: 'Independent, Student-First Recommendations',
    description:
      'We build shortlists around academic fit, curriculum rigor, and affordability—not quotas or rushed placements.',
  },
  {
    number: '03',
    title: 'Transparent Milestones Without Hidden Steps',
    description:
      'Students and parents receive a clear written roadmap covering deadlines, document checklists, and realistic cost ranges from day one.',
  },
  {
    number: '04',
    title: 'Continuous Support Through Arrival',
    description:
      'Guidance continues well past offer letters, supporting visa documentation, housing decisions, and academic transition.',
  },
];
