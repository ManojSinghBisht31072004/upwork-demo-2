export enum ApplicationStatus {
  New = 'New',
  MissingDocuments = 'Missing Documents',
  UnderReview = 'Under Review',
  NeedsReview = 'Needs Review',
  Approved = 'Approved',
  Declined = 'Declined',
}

export enum AssetCategory {
  HeavyEquipment = 'Heavy Equipment',
  CommercialVehicle = 'Commercial Vehicle',
  MedicalEquipment = 'Medical Equipment',
  ManufacturingMachinery = 'Manufacturing Machinery',
  ITAndFleet = 'IT & Fleet',
}

export enum DocumentStatus {
  Verified = 'Verified',
  Received = 'Received',
  Missing = 'Missing',
  Flagged = 'Flagged',
}

export enum DocumentCategory {
  Identity = 'Identity & KYC',
  Financials = 'Financial Statements',
  BankStatements = 'Bank Statements',
  AssetQuote = 'Supplier Tax Invoice / Quote',
  Compliance = 'Insurance & Registration',
}

export interface ApplicationDocument {
  id: string;
  name: string;
  category: DocumentCategory;
  required: boolean;
  status: DocumentStatus;
  fileName?: string;
  uploadedAt?: string;
  simulatedCheckNote: string;
}

export interface CopilotInsightSummary {
  overview: string;
  highlights: string[];
  missingItems: string[];
  nextSteps: string[];
}

export interface ActivityEvent {
  id: string;
  timestamp: string;
  actor: string;
  actorType: 'system' | 'copilot' | 'staff';
  title: string;
  detail: string;
}

export interface FinanceApplication {
  id: string;
  applicantName: string;
  businessName: string;
  registrationNumber: string;
  email: string;
  phone: string;
  industry: string;
  yearsTrading: number;
  annualRevenue: number;
  assetType: AssetCategory;
  assetDescription: string;
  assetYear: number;
  supplierName: string;
  requestedAmount: number;
  termMonths: number;
  depositPercent: number;
  financePurpose: string;
  applicationDate: string;
  assignedStaff: string;
  status: ApplicationStatus;
  documents: ApplicationDocument[];
  copilotSummary: CopilotInsightSummary;
  notes: string;
  activity: ActivityEvent[];
}

export interface SampleLender {
  id: string;
  name: string;
  shortDescription: string;
  supportedAssetTypes: AssetCategory[];
  minAmount: number;
  maxAmount: number;
  minYearsTrading: number;
  maxDepositWaiverPercent: number;
  minAnnualRevenue: number;
  preferredIndustries: string[];
  indicativeRateRange: string;
  turnaroundEstimate: string;
  criteriaNotes: string;
}

export interface EligibilityRulesConfig {
  requireMinimumTradingYears: boolean;
  minimumTradingYearsOverride: number;
  strictDocumentCompleteness: boolean;
  maxLvrPercent: number;
  prioritizeFastTurnaround: boolean;
}

export interface LenderMatchResult {
  lender: SampleLender;
  suitability: 'Strong Fit' | 'Conditional Fit' | 'Not Eligible';
  score: number;
  matchedReasons: string[];
  unmatchedReasons: string[];
}

export enum AutomationStepType {
  EmailReceived = 'Email received',
  InfoExtracted = 'Application information extracted',
  DocumentsChecked = 'Documents checked',
  ReminderPrepared = 'Missing document reminder prepared',
  LenderMatched = 'Lender recommendation generated',
  NotesCreated = 'Application notes created',
  ApprovalPending = 'Staff approval pending',
}

export interface AutomationHistoryEntry {
  id: string;
  timestamp: string;
  applicationId: string;
  businessName: string;
  step: AutomationStepType;
  channel: 'Outlook' | 'SharePoint' | 'Power Automate' | 'Copilot' | 'Teams';
  status: 'Completed' | 'Action Required' | 'Pending Review';
  summary: string;
  details: string;
}

export interface ConnectorSettings {
  outlookIntake: boolean;
  sharePointArchive: boolean;
  teamsAlerts: boolean;
  powerAutomateReminders: boolean;
  copilotDraftNotes: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning';
}
