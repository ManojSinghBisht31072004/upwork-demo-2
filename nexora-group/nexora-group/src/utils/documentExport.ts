import { SITE_CONFIG } from '@/config';
import { SERVICES_DATA } from '@/data/services';
import {
  COMPLIANCE_DOCUMENTATION_CHECKLIST,
  EDITABLE_CERTIFICATION_SLOTS,
  HSE_APPROACH_ITEMS,
  PROCUREMENT_CAPABILITIES,
} from '@/data/procurement';

/**
 * Generates and downloads a clean, editable plain-text / summary corporate document
 * so "Download Company Profile" and "Download Capability Statement" CTAs work immediately
 * without broken PDF links. Replace these generators with links to official PDF files
 * stored in /public/docs/ when ready for production launch.
 */
export function downloadCorporateDocument(kind: 'profile' | 'capability'): void {
  const isProfile = kind === 'profile';
  const filename = isProfile
    ? 'nexora-group-sample-company-profile.txt'
    : 'nexora-group-sample-capability-statement.txt';

  const header = [
    '========================================================================',
    `${SITE_CONFIG.brandName} — ${isProfile ? 'SAMPLE COMPANY PROFILE' : 'SAMPLE CAPABILITY STATEMENT'}`,
    `${SITE_CONFIG.tagline}`,
    '========================================================================',
    '',
    'NOTICE: This file is an editable demonstration template generated from',
    'the NEXORA GROUP corporate website. Replace all sample figures, credentials,',
    'and legal identifiers with verified corporate documentation before issue.',
    '',
    `Legal Entity: ${SITE_CONFIG.legalName}`,
    `Registration: ${SITE_CONFIG.registrationNote}`,
    `Headquarters: ${SITE_CONFIG.contact.headquarters}`,
    `Phone: ${SITE_CONFIG.contact.phoneDisplay}`,
    `Commercial Inquiries: ${SITE_CONFIG.contact.email}`,
    `Tender Desk: ${SITE_CONFIG.contact.tenderEmail}`,
    '',
  ];

  const servicesSection = [
    '------------------------------------------------------------------------',
    'CORE SERVICE CAPABILITIES',
    '------------------------------------------------------------------------',
    ...SERVICES_DATA.flatMap((service) => [
      `${service.index}. ${service.title}`,
      `   ${service.summary}`,
      ...service.deliverables.map((item) => `   - ${item}`),
      '',
    ]),
  ];

  const procurementSection = [
    '------------------------------------------------------------------------',
    'TENDER & PROCUREMENT READINESS',
    '------------------------------------------------------------------------',
    ...PROCUREMENT_CAPABILITIES.map((cap) => `- ${cap.title}: ${cap.description}`),
    '',
    'HEALTH, SAFETY & ENVIRONMENT (HSE) COMMITMENTS:',
    ...HSE_APPROACH_ITEMS.map((item) => `- ${item}`),
    '',
    'COMPLIANCE DOCUMENTATION MATRIX:',
    ...COMPLIANCE_DOCUMENTATION_CHECKLIST.map((row) => `- ${row.document}: ${row.availability}`),
    '',
    'EDITABLE CERTIFICATION SLOTS (NO UNVERIFIED CLAIMS):',
    ...EDITABLE_CERTIFICATION_SLOTS.map((slot) => `- ${slot.title} — ${slot.statusNote}`),
    '',
  ];

  const body = [...header, ...servicesSection, ...procurementSection].join('\n');
  const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
