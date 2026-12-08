export type ProgramCategory =
  | 'Indian Competitive'
  | 'International Entrance'
  | 'English Proficiency'
  | 'Study Abroad';

export type LearningMode = 'Classroom' | 'Live Online' | 'Hybrid';

export interface CurriculumModule {
  code: string;
  title: string;
  durationWeeks: number;
  topics: string[];
}

export interface ProgramFAQ {
  question: string;
  answer: string;
}

export interface Program {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProgramCategory;
  subCategory: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  prepFormat: string;
  modes: LearningMode[];
  durationSample: string;
  cohortSizeSample: string;
  scheduleSample: string;
  keyBenefits: string[];
  whoShouldEnrol: string[];
  curriculum: CurriculumModule[];
  learningApproach: string[];
  leadFacultyId: string;
  faqs: ProgramFAQ[];
  popular?: boolean;
  plateCode: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  department: 'STEM & Indian Exams' | 'International & Verbal' | 'Admissions Counselling';
  specialisation: string;
  experienceYears: number;
  credentials: string;
  biography: string;
  featuredOnHome?: boolean;
}

export interface ResultMetric {
  label: string;
  value: string;
  context: string;
}

export interface ExamOutcomeRow {
  id: string;
  exam: string;
  category: 'JEE / NEET' | 'CUET' | 'SAT' | 'IELTS' | 'Global Admits';
  studentName: string;
  sampleScoreOrRank: string;
  progression: string;
  batchYear: string;
}

export interface CountryGuide {
  id: 'usa' | 'uk' | 'canada' | 'australia';
  name: string;
  code: string;
  headline: string;
  overview: string;
  intakes: string;
  requiredExams: string[];
  applicationTimeline: string;
  postStudyNote: string;
  representativeUniversities: string[];
  keyFocusAreas: string[];
}

export interface SuccessStory {
  id: string;
  studentName: string;
  initials: string;
  track: 'Indian Competitive' | 'International Entrance' | 'English Proficiency' | 'Study Abroad';
  programTaken: string;
  outcomeHeadline: string;
  beforeSummary: string;
  journeySummary: string;
  quote: string;
  videoDuration: string;
  videoTitle: string;
  transcriptExcerpt: string;
  featuredOnHome?: boolean;
}

export type BlogCategory =
  | 'Exam Preparation'
  | 'Study Abroad'
  | 'IELTS & English'
  | 'Admissions Strategy';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: BlogCategory;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  featuredOnHome?: boolean;
}

export interface EnquiryFormData {
  studentName: string;
  email: string;
  phone: string;
  program: string;
  learningMode: LearningMode | 'Undecided';
  preferredDate?: string;
  message: string;
}
