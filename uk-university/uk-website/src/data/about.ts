import type { TeamMember, TrustPillar } from '@/types';

export const ABOUT_INTRO = {
  eyebrow: 'About Meridian Education',
  headline: 'Calm, structured admissions guidance for families across India and China',
  lead: 'Applying to universities across borders involves unfamiliar grading conversions, strict deadlines, and complex financial paperwork. Meridian Education provides steady, well-researched guidance so students and parents can make confident decisions at every stage.',
  missionTitle: 'Our Mission',
  missionBody:
    'To provide transparent, academically grounded admissions advisory that matches students from India and China with degree programmes in the UK, USA, and Canada where they can thrive academically and personally.',
};

export const TRUST_PILLARS: TrustPillar[] = [
  {
    number: '01',
    title: 'Honest Academic Assessments',
    description:
      'We never promise guaranteed admissions or visa outcomes. Every shortlist balances ambition with realistic entry requirements.',
  },
  {
    number: '02',
    title: 'Authentic Student Writing',
    description:
      'We coach students to structure and refine their own ideas rather than writing generic templates that sound identical to admissions officers.',
  },
  {
    number: '03',
    title: 'Family-Inclusive Communication',
    description:
      'Parents receive clear cost breakdowns, safety context, and visa timelines in plain language alongside student mentoring.',
  },
  {
    number: '04',
    title: 'Dedicated Regional Advisors',
    description:
      'Counselors familiar with Indian boards, Chinese international and Gaokao pathways, and UK, US, and Canadian admission calendars.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'ananya-deshmukh',
    name: 'Ananya Deshmukh',
    role: 'Lead Admissions Advisor — UK & Canada',
    regionFocus: 'Bengaluru & Mumbai Desk',
    languages: 'English · Hindi · Marathi',
    bio: 'Advises undergraduate and postgraduate applicants from CBSE, ISC, and IB schools on UK UCAS strategy, Russell Group course selection, and Canadian co-op admissions.',
  },
  {
    id: 'wei-chen',
    name: 'Wei Chen',
    role: 'Senior Academic Counselor — USA & Postgraduate STEM',
    regionFocus: 'Shanghai & Beijing Desk',
    languages: 'Mandarin · English',
    bio: 'Guides applicants from Chinese public and international schools through US holistic admissions, engineering and data science SOPs, and graduate research applications.',
  },
  {
    id: 'rohan-kapoor',
    name: 'Rohan Kapoor',
    role: 'Visa & Pre-Departure Specialist',
    regionFocus: 'Cross-Border Operations',
    languages: 'English · Hindi · Punjabi',
    bio: 'Oversees financial document checklists, CAS/I-20/LOA compliance reviews, interview preparation, and pre-departure orientation workshops for departing cohorts.',
  },
];
