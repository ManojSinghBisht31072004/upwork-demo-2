import { CountryGuide, ProgramFAQ } from '@/src/types';

export const COUNTRY_GUIDES: CountryGuide[] = [
  {
    id: 'usa',
    name: 'United States',
    code: 'USA',
    headline: 'Holistic undergraduate & graduate admissions across research universities and liberal arts colleges.',
    overview:
      'US institutions evaluate academic rigour alongside personal essays, extracurricular leadership, and Digital SAT/ACT performance. Our desk guides students across Early Action, Early Decision, and Regular Decision cycles.',
    intakes: 'Fall (August/September Primary) · Spring (January Secondary)',
    requiredExams: ['Digital SAT or ACT (Optional/Required by institution)', 'IELTS (6.5–7.5+) or TOEFL iBT', 'AP / GRE for select tracks'],
    applicationTimeline: 'Begin shortlisting 14 months ahead; Early Action deadlines fall in October–November.',
    postStudyNote: 'F-1 Optional Practical Training (OPT) with STEM extension eligibility subject to current regulations.',
    representativeUniversities: ['UC Berkeley', 'University of Michigan', 'Georgia Tech', 'NYU', 'Purdue University'],
    keyFocusAreas: [
      'Common App Personal Essay & University-Specific Supplementals',
      'Activities List impact framing & Recommendation Letter briefs',
      'Merit-aid and CSS Profile / financial documentation readiness',
    ],
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    code: 'UK',
    headline: 'Focused 3-year honours degrees and 1-year Master’s programs through UCAS and direct portals.',
    overview:
      'UK admissions place primary weight on academic passion for the chosen subject, predicted Grade XII scores, subject-specific entrance tests, and an analytical UCAS Personal Statement.',
    intakes: 'Autumn (September/October Primary) · Limited January Intakes',
    requiredExams: ['IELTS Academic (6.5–7.5+)', 'Oxbridge/Medicine/Law subject tests (LNAT, UCAT, TMUA where applicable)'],
    applicationTimeline: 'October 15 for Oxford/Cambridge/Medicine; late January UCAS equal-consideration deadline.',
    postStudyNote: 'Graduate Route post-study work pathway subject to UK Home Office rules.',
    representativeUniversities: ['University of Edinburgh', 'Imperial College London', 'King’s College London', 'University of Warwick', 'University of Manchester'],
    keyFocusAreas: [
      'Subject-centred UCAS Personal Statement architecture',
      'CBSE / ISC / IB / A-Level predicted grade alignment',
      'Credibility interview and CAS financial compliance preparation',
    ],
  },
  {
    id: 'canada',
    name: 'Canada',
    code: 'CAN',
    headline: 'Co-op integrated degree pathways at globally ranked public research universities.',
    overview:
      'Canadian universities combine high academic standards with paid co-operative work terms in engineering, computer science, and commerce. Strong Grade XI–XII averages and clear English proficiency scores are essential.',
    intakes: 'Fall (September Primary) · Winter (January)',
    requiredExams: ['IELTS Academic (6.5+ overall, no band below 6.0)', 'TOEFL iBT', 'Digital SAT (recommended for select scholarships)'],
    applicationTimeline: 'Portals (OUAC / direct) open September–October; major deadlines run December–February.',
    postStudyNote: 'Post-Graduation Work Permit (PGWP) eligibility aligned with designated learning institution criteria.',
    representativeUniversities: ['University of Toronto', 'University of British Columbia', 'University of Waterloo', 'McGill University', 'McMaster University'],
    keyFocusAreas: [
      'Supplementary video/written assessments (Waterloo AIF, Rotman, Sauder)',
      'Entrance scholarship applications and Study Permit documentation',
      'Provincial attestation & financial proof checklists',
    ],
  },
  {
    id: 'australia',
    name: 'Australia',
    code: 'AUS',
    headline: 'Group of Eight research institutions with transparent entry thresholds and dual major intakes.',
    overview:
      'Australian universities offer clear academic cut-offs, flexible semester starts in February and July, and strong industry links across STEM, Healthcare, Finance, and Architecture.',
    intakes: 'Semester 1 (February) · Semester 2 (July)',
    requiredExams: ['IELTS Academic (6.5–7.0+)', 'PTE Academic or TOEFL iBT'],
    applicationTimeline: 'Submit 6–8 months prior to intended intake; fast conditional offer turnaround.',
    postStudyNote: 'Temporary Graduate visa (Subclass 485) options subject to Australian Department of Home Affairs guidelines.',
    representativeUniversities: ['University of Melbourne', 'UNSW Sydney', 'University of Sydney', 'Monash University', 'University of Queensland'],
    keyFocusAreas: [
      'GTE / Genuine Student requirement statement coaching',
      'Credit transfer & direct entry evaluation for CBSE/ISC/IB boards',
      'Subclass 500 student visa & OSHC health cover guidance',
    ],
  },
];

export const APPLICATION_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Academic Diagnostic & Profile Audit',
    description:
      'Evaluate school transcripts, subject combinations, career goals, and budget parameters to map realistic destination tiers.',
  },
  {
    step: '02',
    title: 'Test & Proficiency Execution',
    description:
      'Synchronise Digital SAT, ACT, or IELTS/TOEFL preparation timelines with school board calendars so scores are ready ahead of deadlines.',
  },
  {
    step: '03',
    title: 'Balanced University Shortlist',
    description:
      'Curate an 8–12 university list calibrated across Reach, Target, and Foundation institutions with verified prerequisite checks.',
  },
  {
    step: '04',
    title: 'Essays, SOPs & Portal Submissions',
    description:
      'Develop authentic personal essays, academic resumes, and recommendation briefs through structured multi-draft editorial reviews.',
  },
  {
    step: '05',
    title: 'Offers, Scholarships & Visa Readiness',
    description:
      'Compare financial packages, complete CAS/I-20/LOA formalities, audit visa documents, and attend pre-departure academic briefings.',
  },
];

export const STUDY_ABROAD_FAQS: ProgramFAQ[] = [
  {
    question: 'When should a student start study-abroad planning?',
    answer:
      'Ideally in Class X or early Class XI for undergraduate applicants, and 12–15 months before intake for postgraduate applicants. Starting early ensures testing and academic projects never clash with board exams.',
  },
  {
    question: 'Can a student prepare for Indian exams (like CUET or JEE) alongside international applications?',
    answer:
      'Yes. Many Eduvant students maintain dual pathways. Our counsellors structure study calendars so overlap subjects—such as Mathematics and English reading—reinforce both tracks.',
  },
  {
    question: 'Do you write essays or Statements of Purpose for students?',
    answer:
      'No. We uphold strict academic integrity: our mentors guide brainstorming, structural outlining, and line-level editorial clarity while every narrative remains authentically authored by the student.',
  },
  {
    question: 'Is visa guidance included after receiving university offers?',
    answer:
      'Yes. Our International Admission Guidance track covers financial document checklists, genuine student statements, and mock embassy interviews for the USA, UK, Canada, and Australia.',
  },
];
