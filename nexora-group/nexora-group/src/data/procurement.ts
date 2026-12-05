import type { CertificationSlot } from '@/types';

/**
 * Editable Tender & Procurement readiness data for NEXORA GROUP.
 * Important: Certification slots are clearly marked as editable placeholders —
 * never claim unverified certifications. Replace with official certificate numbers
 * and issuing bodies once verified.
 */

export const PROCUREMENT_CAPABILITIES = [
  {
    title: 'Multi-Disciplinary Project Delivery',
    description:
      'Structured delivery across project management, technical services, advisory consulting, and turnkey execution for commercial and institutional contracts.',
  },
  {
    title: 'Scalable Partner & Subcontractor Network',
    description:
      'Pre-qualified specialist trade and technical partners managed under unified commercial, quality, and safety standards.',
  },
  {
    title: 'Transparent Commercial Controls',
    description:
      'Itemized schedules of values, milestone billing verification, documented variation workflows, and open-book executive progress reporting.',
  },
  {
    title: 'Responsive Tender & RFP Team',
    description:
      'Dedicated commercial bidding desk capable of reviewing RFPs, attending pre-bid site briefings, and returning structured, compliant proposals on schedule.',
  },
];

export const QUALITY_ASSURANCE_PILLARS = [
  {
    index: '01',
    title: 'Project Quality Plans (PQP)',
    description:
      'Tailored quality plans drafted at contract mobilization defining inspection hold points, material submittals, and acceptance tolerances.',
  },
  {
    index: '02',
    title: 'Document Control & Traceability',
    description:
      'Centralized registers for drawings, RFIs, technical submittals, test certificates, and signed inspection reports ready for client audits.',
  },
  {
    index: '03',
    title: 'Non-Conformance & Corrective Action',
    description:
      'Structured issue logging, root-cause analysis, and verified closeout sign-offs ensuring defects are resolved before handover.',
  },
];

export const HSE_APPROACH_ITEMS = [
  'Site-specific Hazard Identification and Risk Assessments (HIRA) completed before mobilization',
  'Mandatory workforce safety inductions, toolbox talks, and Permit-to-Work controls',
  'Active subcontractor HSE monitoring and weekly site safety walk-throughs',
  'Incident reporting, near-miss tracking, and continuous environmental housekeeping standards',
];

export const COMPLIANCE_DOCUMENTATION_CHECKLIST = [
  {
    document: 'Corporate Registration & Legal Standing',
    availability: 'Available upon RFP / pre-qualification request (replace with verified status)',
  },
  {
    document: 'Commercial General Liability & Professional Indemnity Certificates',
    availability: 'Editable insurance policy documentation slot for procurement packs',
  },
  {
    document: 'Health, Safety & Environment (HSE) Policy Manual',
    availability: 'Standardized framework ready for client-specific site alignment',
  },
  {
    document: 'Quality Management & Inspection Procedures',
    availability: 'Project Quality Plan (PQP) and ITP templates available for review',
  },
  {
    document: 'Code of Business Conduct & Anti-Bribery Policy',
    availability: 'Governance declaration prepared for institutional vendor onboarding',
  },
  {
    document: 'Financial Standing & Trade References',
    availability: 'Provided confidentially during formal tender qualification stages',
  },
];

export const EDITABLE_CERTIFICATION_SLOTS: CertificationSlot[] = [
  {
    id: 'cert-quality',
    standardCode: 'Quality Management Slot',
    title: 'Quality Management System (Editable)',
    statusNote: 'Placeholder — Insert verified ISO 9001 or national QA credential if held',
    description:
      'Use this slot to display verified quality management accreditation, certificate number, and certifying body once confirmed by your organization.',
  },
  {
    id: 'cert-safety',
    standardCode: 'Occupational Safety Slot',
    title: 'Health & Safety Management (Editable)',
    statusNote: 'Placeholder — Insert verified ISO 45001 or regional safety accreditation if held',
    description:
      'Use this slot to list official occupational health and safety certifications, contractor safety memberships, or audited safety ratings.',
  },
  {
    id: 'cert-environment',
    standardCode: 'Environmental & Sustainability Slot',
    title: 'Environmental Management (Editable)',
    statusNote: 'Placeholder — Insert verified ISO 14001 or sustainability standard if held',
    description:
      'Use this slot to present verified environmental compliance certifications, green building memberships, or ESG disclosures.',
  },
  {
    id: 'cert-trade',
    standardCode: 'Industry & Licensing Slot',
    title: 'Trade Licenses & Contractor Registration (Editable)',
    statusNote: 'Placeholder — Insert verified municipal, state, or sector registrations',
    description:
      'Use this slot to state official contractor license numbers, professional engineering registrations, or government vendor portal IDs.',
  },
];
