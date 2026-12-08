import { ExamOutcomeRow, ResultMetric } from '@/src/types';

export const TRUST_INDICATORS: ResultMetric[] = [
  {
    label: 'Students Guided (Demo)',
    value: '14,500+',
    context: 'Illustrative cumulative cohort figure across tracks',
  },
  {
    label: 'Structured Programs',
    value: '13',
    context: 'Indian entrances, SAT, IELTS & Study Abroad tracks',
  },
  {
    label: 'Senior Faculty Mentors',
    value: '45+',
    context: 'Subject specialists & global admissions advisors (Demo)',
  },
  {
    label: 'Illustrative Progression',
    value: '94%',
    context: 'Sample cohort meeting target shortlist benchmarks (Demo)',
  },
];

export const RESULTS_SUMMARY_METRICS: ResultMetric[] = [
  {
    label: 'JEE & NEET Sample Top Tier',
    value: '98.4+',
    context: 'Illustrative median percentile in flagship demo cohort',
  },
  {
    label: 'Digital SAT Sample Average',
    value: '1,480',
    context: 'Illustrative 12-week seminar cohort score (Demo)',
  },
  {
    label: 'IELTS Sample Band Median',
    value: '7.5',
    context: 'Illustrative Academic module cohort outcome (Demo)',
  },
  {
    label: 'Global Destination Markets',
    value: '4 Hubs',
    context: 'USA, UK, Canada & Australia admissions desks',
  },
];

export const SAMPLE_EXAM_OUTCOMES: ExamOutcomeRow[] = [
  {
    id: 'res-1',
    exam: 'JEE Advanced (Sample)',
    category: 'JEE / NEET',
    studentName: 'Aarav Kulkarni',
    sampleScoreOrRank: 'AIR 412 (Demo)',
    progression: 'Target: IIT Bombay · Mechanical Engineering',
    batchYear: '2026 Sample',
  },
  {
    id: 'res-2',
    exam: 'NEET UG (Sample)',
    category: 'JEE / NEET',
    studentName: 'Ishita Sharma',
    sampleScoreOrRank: '685 / 720 (Demo)',
    progression: 'Target: Lady Hardinge Medical College',
    batchYear: '2026 Sample',
  },
  {
    id: 'res-3',
    exam: 'CUET UG (Sample)',
    category: 'CUET',
    studentName: 'Devansh Verma',
    sampleScoreOrRank: '788 / 800 (Demo)',
    progression: 'Target: SRCC, University of Delhi',
    batchYear: '2026 Sample',
  },
  {
    id: 'res-4',
    exam: 'Digital SAT (Sample)',
    category: 'SAT',
    studentName: 'Nandini Rao',
    sampleScoreOrRank: '1550 / 1600 (Demo)',
    progression: 'Target: UC Berkeley · Data Science Admit',
    batchYear: '2026 Sample',
  },
  {
    id: 'res-5',
    exam: 'IELTS Academic (Sample)',
    category: 'IELTS',
    studentName: 'Kabir Malhotra',
    sampleScoreOrRank: 'Band 8.5 (Demo)',
    progression: 'Target: Imperial College London · MSc',
    batchYear: '2026 Sample',
  },
  {
    id: 'res-6',
    exam: 'Global Admissions (Sample)',
    category: 'Global Admits',
    studentName: 'Sana Merchant',
    sampleScoreOrRank: 'SAT 1510 · IELTS 8.0 (Demo)',
    progression: 'Target: University of Toronto · Merit Scholar',
    batchYear: '2026 Sample',
  },
  {
    id: 'res-7',
    exam: 'JEE Main (Sample)',
    category: 'JEE / NEET',
    studentName: 'Pranav Iyer',
    sampleScoreOrRank: '99.62 %ile (Demo)',
    progression: 'Target: NIT Trichy · Computer Science',
    batchYear: '2025 Sample',
  },
  {
    id: 'res-8',
    exam: 'Global Admissions (Sample)',
    category: 'Global Admits',
    studentName: 'Rhea Chatterjee',
    sampleScoreOrRank: 'IELTS 8.0 (Demo)',
    progression: 'Target: University of Melbourne · Commerce',
    batchYear: '2025 Sample',
  },
];
