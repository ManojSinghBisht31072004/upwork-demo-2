export type DestinationSlug = 'uk' | 'usa' | 'canada';

export interface StudyDestination {
  id: DestinationSlug;
  name: string;
  shortLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  typicalDegrees: string;
  mainIntakes: string;
  postStudyContext: string;
  keyBenefits: string[];
  academicOpportunities: {
    title: string;
    description: string;
  }[];
  applicantFocus: string;
}

export interface AdvisoryService {
  number: string;
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  whoItHelps: string;
}

export interface JourneyStep {
  step: string;
  phase: string;
  title: string;
  description: string;
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  regionFocus: string;
  bio: string;
  languages: string;
}

export interface TrustPillar {
  number: string;
  title: string;
  description: string;
}

export interface StudentPerspective {
  id: string;
  quote: string;
  studentName: string;
  originCity: string;
  targetProgram: string;
  destination: string;
}

export interface EnquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  originCountry: 'India' | 'China' | 'Other' | '';
  preferredDestination: 'UK' | 'USA' | 'Canada' | 'Undecided' | '';
  studyLevel: 'Undergraduate' | 'Postgraduate' | 'Foundation / Pathway' | '';
  targetIntake: string;
  message: string;
}

export interface EnquiryFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  originCountry?: string;
  preferredDestination?: string;
  studyLevel?: string;
  targetIntake?: string;
  message?: string;
}
