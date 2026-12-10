import type { StudyDestination } from '@/types';

export const STUDY_DESTINATIONS: StudyDestination[] = [
  {
    id: 'uk',
    name: 'United Kingdom',
    shortLabel: 'UK',
    summary:
      'Focused three-year bachelor’s degrees and intensive one-year taught master’s programmes across established research universities.',
    image: '/images/destination-uk.jpg',
    imageAlt: 'Classic British university stone quadrangle and green lawn in morning sunlight',
    typicalDegrees: '3-Year Bachelor’s · 1-Year Master’s',
    mainIntakes: 'September (Main) · January (Selected Programmes)',
    postStudyContext: 'Graduate Route visa framework for eligible degree holders',
    keyBenefits: [
      'Shorter degree durations reduce overall tuition and living expenditure compared with four-year systems.',
      'Structured UCAS undergraduate portal allows up to five carefully matched course choices.',
      'Direct specialist focus from year one suits students with clear academic or career interests.',
      'Strong academic support networks and active Indian and Chinese student societies across major cities.',
    ],
    academicOpportunities: [
      {
        title: 'Business, Finance & Management',
        description:
          'Quantitative finance, accounting, management, and analytics programmes rooted in global financial centres.',
      },
      {
        title: 'Engineering & Computing',
        description:
          'Accredited mechanical, electrical, computer science, and AI degrees with laboratory and project tracks.',
      },
      {
        title: 'Law, Policy & Humanities',
        description:
          'Qualifying law degrees, international relations, architecture, and social science courses with seminar teaching.',
      },
    ],
    applicantFocus:
      'Guidance covers CBSE, ISC, State Board, A-Level, IB, and Chinese Gaokao or international high school pathways, including personal statement framing and CAS documentation.',
  },
  {
    id: 'usa',
    name: 'United States',
    shortLabel: 'USA',
    summary:
      'Flexible four-year undergraduate curricula, interdisciplinary research laboratories, and diverse campus environments nationwide.',
    image: '/images/destination-usa.jpg',
    imageAlt: 'American research university brick and glass library walkway in afternoon sun',
    typicalDegrees: '4-Year Bachelor’s · 1.5 to 2-Year Master’s',
    mainIntakes: 'August / September (Fall) · January (Spring)',
    postStudyContext: 'OPT and STEM OPT practical training frameworks for eligible graduates',
    keyBenefits: [
      'Broad undergraduate curriculum lets students explore subjects before declaring a major or double-major.',
      'Extensive research funding, faculty mentorship, and campus resources at public and private universities.',
      'Holistic admissions evaluate academic transcripts alongside essays, projects, and recommendation letters.',
      'Merit-based financial aid and graduate assistantship options vary by institution and department.',
    ],
    academicOpportunities: [
      {
        title: 'Computer Science & Data Engineering',
        description:
          'Research-intensive engineering schools offering systems, machine learning, and interdisciplinary computing.',
      },
      {
        title: 'Liberal Arts & Sciences',
        description:
          'Small-seminar colleges and research universities supporting economics, mathematics, biology, and design.',
      },
      {
        title: 'Graduate STEM & Management',
        description:
          'Two-year master’s and doctoral pathways incorporating applied research, capstones, and internships.',
      },
    ],
    applicantFocus:
      'Advisory covers holistic profile planning, Common App and Coalition essays, SOP positioning, standardized test planning where applicable, and F-1 financial affidavit readiness.',
  },
  {
    id: 'canada',
    name: 'Canada',
    shortLabel: 'Canada',
    summary:
      'Publicly funded research universities, co-operative work-study terms, and welcoming multicultural student cities.',
    image: '/images/destination-canada.jpg',
    imageAlt: 'Contemporary Canadian university timber and glass student centre framed by maple trees',
    typicalDegrees: '3 to 4-Year Bachelor’s · 1 to 2-Year Master’s',
    mainIntakes: 'September (Fall) · January (Winter) · May (Summer)',
    postStudyContext: 'Post-Graduation Work Permit (PGWP) eligibility subject to current federal rules',
    keyBenefits: [
      'Paid co-op and internship terms integrated into many undergraduate and graduate degree structures.',
      'Consistent academic standards across publicly funded provincial universities.',
      'Safe, multicultural campus cities with transparent living cost planning.',
      'Clear study permit documentation checklists when financial and academic records are prepared early.',
    ],
    academicOpportunities: [
      {
        title: 'Co-op Engineering & Technology',
        description:
          'Applied computer science, software engineering, and civil systems degrees alternating study with work terms.',
      },
      {
        title: 'Commerce & Supply Chain',
        description:
          'Bachelor of Commerce, analytics, and global operations programmes connecting classroom theory with industry.',
      },
      {
        title: 'Environmental & Health Sciences',
        description:
          'Life sciences, sustainability, biotechnology, and public health degrees supported by research institutes.',
      },
    ],
    applicantFocus:
      'Guidance includes provincial university requirements, co-op application timelines, Study Permit financial proof planning, and Statement of Purpose preparation.',
  },
];
