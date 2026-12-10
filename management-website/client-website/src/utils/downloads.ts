import {
  FEE_SCHEDULE_ROWS,
  REPORTING_CALENDAR_ROWS,
  ROLES_APPROVALS_ROWS,
  SERVICE_COVERAGE_ROWS,
  TRANSITION_PHASES,
} from '../data/siteData';
import { SITE_CONFIG } from './config';

function triggerTextDownload(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadOwnerPacket(): void {
  const lines = [
    'POPLI MANAGEMENT GROUP — OWNER PACKET',
    '============================================================',
    `Prepared by: ${SITE_CONFIG.appName}`,
    `Head Office: ${SITE_CONFIG.officeAddress}`,
    `Direct Contact: ${SITE_CONFIG.contactEmail} | ${SITE_CONFIG.contactPhone}`,
    '',
    '1. OUR STRUCTURE',
    '------------------------------------------------------------',
    'Base management fee: 2% of gross revenue (includes daily operations and revenue management).',
    'Four named shared-service fees: Accounting, Human Resources, Risk Management, and Technology.',
    'Zero commissions on insurance. Zero commissions, rebates, or referral fees from vendors.',
    '',
    '2. WHAT EACH FEE COVERS',
    '------------------------------------------------------------',
    ...SERVICE_COVERAGE_ROWS.map(
      (row) => `- ${row.service} (${row.chargedUnder}): ${row.covers}`
    ),
    '',
    '3. COMPLETE FEE SCHEDULE',
    '------------------------------------------------------------',
    ...FEE_SCHEDULE_ROWS.map(
      (row) => `- ${row.item} | ${row.basis} | ${row.amount} | Paid by: ${row.paidBy} | ${row.when}`
    ),
    '',
    '4. 90-DAY TRANSITION PLAN',
    '------------------------------------------------------------',
    ...TRANSITION_PHASES.map(
      (phase) => `Phase ${phase.step} (${phase.timing}) — ${phase.title}: ${phase.description}`
    ),
    '',
    '5. ROLES AND APPROVALS',
    '------------------------------------------------------------',
    ...ROLES_APPROVALS_ROWS.map(
      (row) => `- ${row.area}: Owner (${row.owner}) | Popli (${row.popli})`
    ),
    '',
    '6. OWNER REPORTING CALENDAR',
    '------------------------------------------------------------',
    ...REPORTING_CALENDAR_ROWS.map(
      (row) => `- ${row.report} (${row.when}): ${row.contents}`
    ),
    '',
    'Note: No hidden commissions. Volume purchasing savings go directly to your hotel.',
    'To schedule a complimentary risk and benefits assessment, contact info@popligroup.com.',
  ];

  triggerTextDownload('Popli-Management-Group-Owner-Packet.txt', lines.join('\n'));
}
