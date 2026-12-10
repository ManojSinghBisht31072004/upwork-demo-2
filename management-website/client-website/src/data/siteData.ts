import type {
  BeliefPillar,
  CareerRole,
  FeeScheduleRow,
  HotelServiceItem,
  KpiStat,
  LeaderProfile,
  LeakControlItem,
  NavDropdownItem,
  OwnerPressureItem,
  PropertyServiceCard,
  ReportingRow,
  ResourceArticle,
  RoleApprovalRow,
  ServiceCoverageRow,
  TransitionPhase,
  WhyChooseItem,
} from '../types';

export const OWNER_SERVICES_MENU: NavDropdownItem[] = [
  {
    label: 'Hotel Management',
    description: 'Full-service operations for branded and independent hotels',
    to: '/owner-services/hotels',
  },
  {
    label: 'Commercial Real Estate & Multifamily',
    description: 'Office, retail, industrial and rental communities',
    to: '/owner-services/commercial',
  },
  {
    label: 'Student Housing',
    description: 'Purpose-built and converted student residences',
    to: '/owner-services/student-housing',
  },
  {
    label: 'People, Benefits & Risk',
    description: 'HR compliance, group benefits, safety and insurance review',
    to: '/owner-services/people-benefits-risk',
  },
  {
    label: 'Transition Process',
    description: 'From signed agreement to handover in about 90 days',
    to: '/owner-services/transition',
  },
  {
    label: 'Services and Fees',
    description: 'Every service, fee schedule and commission disclosure',
    to: '/owner-services/services-and-fees',
  },
];

export const ABOUT_US_MENU: NavDropdownItem[] = [
  {
    label: 'Our Story & Leadership',
    description: 'Owner-minded management led by people you can reach',
    to: '/about',
  },
  {
    label: 'Results',
    description: 'Turnarounds, re-brands and new openings owners can check',
    to: '/results',
  },
  {
    label: 'Careers',
    description: 'Build your career in hospitality with Popli',
    to: '/careers',
  },
];

export const RESOURCES_MENU: NavDropdownItem[] = [
  {
    label: 'All Resources',
    description: 'Guides and articles on costs, revenue, risk and capital',
    to: '/resources',
  },
  {
    label: 'How to Choose a Hotel Management Company',
    description: 'Questions to ask, fees to compare and red flags to watch for',
    to: '/resources/how-to-choose-a-hotel-management-company',
  },
  {
    label: 'Cutting WCB and Insurance Costs',
    description: 'How safety programs and claims management lower premiums',
    to: '/resources/cutting-wcb-and-insurance-costs',
  },
  {
    label: 'Theft Rarely Looks Like Theft',
    description: 'The quiet ways hotels lose money and the controls that stop it',
    to: '/resources/theft-rarely-looks-like-theft',
  },
];

export const HOME_KPIS: KpiStat[] = [
  { value: '25+ yrs', label: 'Leading hotels, assets and construction' },
  { value: '4', label: 'Countries: Canada, USA, UK, India' },
  { value: '12–18%', label: 'Typical cost savings versus self-managed hotels' },
  { value: '100%', label: 'Fees and commissions disclosed' },
];

export const HOTEL_SERVICES: HotelServiceItem[] = [
  {
    id: 'hotel-management',
    index: '01',
    title: 'Hotel Management',
    shortDescription:
      'Full third-party management for branded and independent hotels. We run daily operations, lift guest scores and tighten costs, so your hotel gets big-portfolio systems without getting lost in one.',
    detailedDescription:
      'Full third-party management for branded and independent hotels. We run daily operations, lift guest scores and tighten costs, so your hotel gets big-portfolio systems without getting lost in one.',
    bullets: [
      'Daily operations: front desk, housekeeping, maintenance and F&B',
      'Hotel launch and pre-opening',
      'GM recruitment, staff hiring and quality audits',
      'Guest experience and review management',
      'Procurement and vendor management',
    ],
    iconKey: 'hotel',
    image: '/images/service-hotel-ops.jpg',
  },
  {
    id: 'asset-management',
    index: '02',
    title: 'Asset Management',
    shortDescription:
      'We think like owners. Business plans, budgets, capital planning and buy, hold or sell decisions built to grow the long-term value of your investment.',
    detailedDescription:
      'Owner-focused asset strategy aligned with your hold horizon and debt structure. We model every major capital decision before dollars leave your account.',
    bullets: [
      'Annual operating budgets and 5-year capital plans',
      'Monthly P&L variance reviews and competitive benchmarking',
      'Buy, hold, refinance or disposition modeling',
      'Acquisition due diligence and underwriting support',
      'Lender and investor reporting packages',
    ],
    iconKey: 'asset',
    image: '/images/service-asset.jpg',
  },
  {
    id: 'revenue-sales-marketing',
    index: '03',
    title: 'Revenue, Sales & Marketing',
    shortDescription:
      'Pricing, distribution and sales strategies that lift rate and occupancy, cut booking-site costs and win group and corporate business in your market.',
    detailedDescription:
      'Hands-on yield management and local commercial sales built specifically for Western Canadian corporate, crew, group and leisure demand patterns.',
    bullets: [
      'Dynamic rate strategy and daily channel optimization',
      'Direct-booking growth to reduce OTA commission drag',
      'Corporate, workforce, sports and group sales outreach',
      'Digital presence, AI-search readiness and reputation management',
      'Weekly RevPAR index and fair-share tracking',
    ],
    iconKey: 'revenue',
    image: '/images/service-revenue.jpg',
  },
  {
    id: 'brand-franchise-relations',
    index: '04',
    title: 'Brand & Franchise Relations',
    shortDescription:
      'The right flag for your property, better franchise terms, and PIPs, conversions and re-brands delivered on time and on budget.',
    detailedDescription:
      'We manage franchise relationships from the owner’s side of the table—negotiating realistic PIPs, defending brand scores and evaluating flag fit.',
    bullets: [
      'Brand selection, flag evaluation and franchise negotiation',
      'PIP scoping, value engineering and brand sign-off',
      'QA inspection preparation and standards compliance',
      'Conversions, re-brands and independent positioning',
      'Brand fee and loyalty program cost audits',
    ],
    iconKey: 'brand',
    image: '/images/service-brand.jpg',
  },
  {
    id: 'development-construction',
    index: '05',
    title: 'Development & Construction',
    shortDescription:
      'From pre-opening to full repositioning: new builds, renovations and turnarounds of distressed hotels, managed from first budget to grand opening.',
    detailedDescription:
      'Led by in-house P.Eng. project management, we control contractor bids, phasing and schedules so renovations stay on budget without shutting down revenue.',
    bullets: [
      'Pre-opening technical services and OS&E procurement',
      'Guestroom, lobby and public-area renovations',
      'Distressed-hotel turnarounds and receivership stabilization',
      'Contractor tendering, draw reviews and schedule tracking',
      'Phased execution designed to keep rooms selling',
    ],
    iconKey: 'construction',
    image: '/images/service-construction.jpg',
  },
  {
    id: 'risk-management-compliance',
    index: '06',
    title: 'Risk Management & Compliance',
    shortDescription:
      'Insurance reviews, claims and WCB management, health and safety programs and employment compliance that protect your asset and keep costs low.',
    detailedDescription:
      'Proactive safety, claims management and annual insurance benchmarking that stop preventable losses from compounding into multi-year premium hikes.',
    bullets: [
      'Annual commercial P&C insurance review and coverage gap checks',
      'OH&S safety programs, training and inspection logs',
      'WCB claims management and return-to-work programs',
      'Employment law compliance, HR policies and documentation',
      'Cyber hygiene, PCI readiness and incident response planning',
    ],
    iconKey: 'risk',
    image: '/images/service-risk.jpg',
  },
];

export const WHY_POPLI_HOME: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Your executives, not an account manager',
    description:
      'A direct line to our CEO and COO, and an in-person review at your hotel every quarter.',
    iconKey: 'user',
  },
  {
    number: '02',
    title: 'Every fee disclosed',
    description:
      'A 2% base fee plus named shared-service fees, with no commissions on insurance or vendors. Every cost is listed in your proposal.',
    iconKey: 'document',
  },
  {
    number: '03',
    title: 'Proven systems that cut costs',
    description:
      'We have brought together the best methods, controls and systems from decades of running hotels, and apply them at every property to manage efficiently and drive costs down.',
    iconKey: 'gear',
  },
  {
    number: '04',
    title: 'Owner-level thinking',
    description:
      'Operations, renovations and asset strategy led by people who have built, repositioned and managed properties themselves.',
    iconKey: 'building',
  },
  {
    number: '05',
    title: 'Risk and compliance focused',
    description:
      'Insurance, safety, employment and regulatory compliance managed proactively, so your asset stays protected and your costs stay low.',
    iconKey: 'shield',
  },
  {
    number: '06',
    title: 'Technology and AI driven',
    description:
      'The latest property, revenue and reporting systems, with AI that automates routine work, sharpens pricing and forecasting, and cuts operating costs.',
    iconKey: 'cpu',
  },
];

export const OWNER_PRESSURES: OwnerPressureItem[] = [
  {
    title: 'Rising costs, shrinking margins',
    pressure:
      'Supplies, wages, utilities and property taxes are rising faster than room rates.',
    howWeHelp:
      'Access to collective purchasing arrangements that lower what you pay for supplies, services and equipment, plus budgets, benchmarking against your competitive set, vendor rebids and monthly cost reviews.',
  },
  {
    title: 'Insurance, claims and WCB costs',
    pressure:
      'Premiums and deductibles keep climbing. Guest slip-and-falls, property damage and liability claims add up, and WCB premiums are experience-rated, so every workplace injury can raise your rate for years.',
    howWeHelp:
      'Claims managed from first report to close, return-to-work programs that cut lost time, safety programs that bring WCB rates down, and an insurance review at every renewal.',
  },
  {
    title: 'Staffing and turnover',
    pressure: 'Lean teams, hard-to-fill roles and constant retraining hurt service.',
    howWeHelp:
      'A dedicated HR team, consistent onboarding and benefits that help good people stay.',
  },
  {
    title: 'Brand costs and fees',
    pressure: 'PIPs, brand standards and fees eat into returns.',
    howWeHelp:
      'Franchise negotiation, PIP scoping and every management fee disclosed up front.',
  },
  {
    title: 'Uncertain demand',
    pressure:
      'Shifting travel patterns and uneven corporate business make occupancy harder to predict.',
    howWeHelp:
      'Revenue strategy, channel mix and group sales built for your market.',
  },
  {
    title: 'Cyber incidents',
    pressure:
      'Ransomware, phishing and payment-card breaches can shut down systems and expose guest data.',
    howWeHelp:
      'Cyber risk review, staff training, incident response plans and cyber insurance checks.',
  },
  {
    title: 'AI and technology',
    pressure:
      'Guests are booking through AI search tools, and staff are using AI with guest data.',
    howWeHelp:
      'Content and distribution ready for AI search, practical AI tools for revenue and service, and clear usage policies.',
  },
  {
    title: 'Capital decisions',
    pressure: 'Deciding when to renovate, rebrand or sell is high-stakes.',
    howWeHelp:
      'Asset management with clear options, budgets and timing for every major decision.',
  },
];

export const HOW_HOTELS_LOSE_MONEY: LeakControlItem[] = [
  {
    title: 'Front desk cash and room sales',
    description:
      'walk-in stays pocketed and never recorded, cash skimmed, or rooms rented off the books.',
  },
  {
    title: 'Voids, comps and refunds',
    description:
      'rates quietly discounted, charges voided after payment, or fake refunds to personal cards.',
  },
  {
    title: 'Payroll fraud',
    description:
      'padded hours, buddy punching and ghost employees who never worked a shift.',
  },
  {
    title: 'Vendor and invoice fraud',
    description:
      'kickbacks, inflated or duplicate invoices, and goods paid for but never delivered.',
  },
  {
    title: 'Inventory and supplies',
    description:
      'linens, amenities, food, liquor and maintenance supplies walking out the back door.',
  },
  {
    title: 'Card fraud and chargebacks',
    description:
      'stolen cards, disputed charges and guest data taken from your systems.',
  },
];

export const HOW_WE_PROTECT_YOU: LeakControlItem[] = [
  {
    title: 'Daily audit and reconciliation',
    description:
      'room revenue, cash, deposits and occupancy matched every night.',
  },
  {
    title: 'System controls',
    description:
      'role-based access in the property system, with approvals and audit trails for every void, comp and rate change.',
  },
  {
    title: 'Cash handling standards',
    description:
      'drop safes, dual counts, shift reconciliations and surprise cash audits.',
  },
  {
    title: 'Payroll and vendor checks',
    description:
      'verified timekeeping, approved vendor lists, three-way invoice matching and regular price reviews.',
  },
  {
    title: 'Inventory control',
    description:
      'par levels, locked storage, monthly counts and variance reporting.',
  },
  {
    title: 'Security and insurance',
    description:
      'key-card and camera audit trails, a confidential tip line, and crime and employee dishonesty coverage reviewed.',
  },
];

export const FAMILY_RUN_SAVINGS = [
  {
    title: 'Purchasing',
    description: 'Group buying power on supplies, linens, amenities and services.',
  },
  {
    title: 'Staffing',
    description: 'Right-sized schedules and less overtime, without cutting service.',
  },
  {
    title: 'Booking costs',
    description: 'Lower booking-site commissions by growing direct bookings.',
  },
  {
    title: 'Utilities',
    description: 'Energy and water savings from simple operational changes.',
  },
  {
    title: 'Insurance',
    description: 'Coverage reviewed and premiums benchmarked at every renewal.',
  },
  {
    title: 'Vendor contracts',
    description: 'Rebid and renegotiated, from waste to laundry to maintenance.',
  },
];

export const COMMERCIAL_SERVICES: PropertyServiceCard[] = [
  {
    title: 'Asset Management',
    subtitle: 'Business plans and decisions built to grow long-term value.',
    bullets: [
      'Annual budgets, business plans and capital planning',
      'Buy, hold, refinance or sell analysis',
      'Acquisition due diligence and onboarding',
      'Portfolio and market benchmarking',
    ],
    iconKey: 'asset',
  },
  {
    title: 'Leasing & Tenant Relations',
    subtitle: 'Keep space leased to the right tenants at market rents.',
    bullets: [
      'Marketing, showings and tenant screening',
      'Lease negotiation, renewals and rent reviews',
      'Tenant and resident communications',
      'Retention programs that reduce turnover',
    ],
    iconKey: 'key',
  },
  {
    title: 'Operations & Maintenance',
    subtitle: 'Well-run buildings that hold their value.',
    bullets: [
      'Preventive maintenance and building systems',
      'Vendor management and contract rebids',
      'Unit turnovers and common-area care',
      '24/7 emergency response',
    ],
    iconKey: 'maintenance',
  },
  {
    title: 'Financial Reporting',
    subtitle: 'Clear numbers on a calendar you can plan around.',
    bullets: [
      'Rent collection, arrears and receivables',
      'Operating expense recoveries and CAM reconciliations',
      'Monthly owner reports and annual budgets',
      'Year-end package for your accountant',
    ],
    iconKey: 'reporting',
  },
  {
    title: 'Construction & Rehab',
    subtitle: 'Capital projects delivered on time and on budget.',
    bullets: [
      'Renovations, repositioning and suite upgrades',
      'Distressed-asset turnarounds',
      'Tenant improvements',
      'Led by a P.Eng. project manager',
    ],
    iconKey: 'construction',
  },
  {
    title: 'Risk Management & Compliance',
    subtitle: 'Protect the asset and keep costs low.',
    bullets: [
      'Insurance review at every renewal',
      'Claims management and safety programs',
      'Residential tenancy and building code compliance',
      'Employment and regulatory compliance',
    ],
    iconKey: 'risk',
  },
];

export const COMMERCIAL_WHY_POPLI = [
  {
    title: 'Owners ourselves',
    description:
      'Our leadership has acquired, built, renovated and managed multifamily and commercial properties across Canada and the United States.',
  },
  {
    title: 'Turnaround experience',
    description:
      'We have repositioned distressed buildings and delivered transitional and affordable housing from funding to completion.',
  },
  {
    title: 'Costs under control',
    description:
      'Shared services, collective purchasing and strong controls keep operating costs and fraud risk down.',
  },
  {
    title: 'Every fee disclosed',
    description:
      'A clear fee schedule with no commissions on insurance or vendors.',
  },
];

export const STUDENT_HOUSING_SERVICES: PropertyServiceCard[] = [
  {
    title: 'Leasing & Occupancy',
    subtitle: 'Beds filled for every academic year.',
    bullets: [
      'Pre-leasing campaigns timed to the school year',
      'Individual-bed and unit leases, guarantor checks',
      'Summer and short-term occupancy programs',
      'Pricing benchmarked against nearby residences',
    ],
    iconKey: 'bed',
  },
  {
    title: 'Resident Life',
    subtitle: 'A community students want to live in and renew.',
    bullets: [
      'Community standards and resident conduct',
      'Resident assistants and community events',
      'Responsive service requests and communication',
      'Parent and guarantor communications',
    ],
    iconKey: 'users',
  },
  {
    title: 'Operations & Turnover',
    subtitle: 'Buildings ready on day one, every year.',
    bullets: [
      'Move-in and move-out turnover planning',
      'Furnished-unit maintenance and inventory',
      'Preventive maintenance and vendors',
      '24/7 on-call response',
    ],
    iconKey: 'maintenance',
  },
  {
    title: 'Safety & Security',
    subtitle: 'Safe buildings that protect residents and the asset.',
    bullets: [
      'Access control and security programs',
      'Fire, life-safety and emergency plans',
      'Incident reporting and claims management',
      'Insurance review and risk management',
    ],
    iconKey: 'risk',
  },
  {
    title: 'Institution Partnerships',
    subtitle: 'Relationships that keep demand strong.',
    bullets: [
      'Partnerships with colleges and universities',
      'Master-lease and block-booking agreements',
      'International student programs',
      'Local referral and marketing partners',
    ],
    iconKey: 'handshake',
  },
  {
    title: 'Asset & Financial Management',
    subtitle: 'Clear reporting and long-term value.',
    bullets: [
      'Annual budgets and capital planning',
      'Monthly owner reports and benchmarking',
      'Conversions and repositioning analysis',
      'Acquisition and due diligence support',
    ],
    iconKey: 'asset',
  },
];

export const STUDENT_HOUSING_WHY_POPLI = [
  {
    title: 'Hospitality mindset',
    description:
      'We run residences with the service standards of a hotel operator: clean, responsive and well-kept.',
  },
  {
    title: 'Housing experience',
    description:
      'Our leadership has acquired, converted and managed multifamily, supportive and student housing.',
  },
  {
    title: 'Risk and safety first',
    description:
      'Proactive safety, insurance and claims management protect residents, staff and the asset.',
  },
  {
    title: 'Every fee disclosed',
    description:
      'A clear fee schedule with no commissions on insurance or vendors.',
  },
];

export const TRANSITION_PHASES: TransitionPhase[] = [
  {
    step: 1,
    timing: 'WEEK 1',
    title: 'Signing and kickoff',
    description:
      'Management agreement signed, owner contact named, kickoff meeting held and the document request sent.',
  },
  {
    step: 2,
    timing: 'WEEKS 1–4',
    title: 'Due diligence',
    description:
      'Site visit and review of financials, contracts, staffing, insurance, safety records, capital needs and any open claims.',
  },
  {
    step: 3,
    timing: 'WEEKS 3–8',
    title: 'Setup',
    description:
      'Bank accounts and signing authority, accounting and payroll systems, vendor contracts retendered, insurance confirmed, benefits plan set up.',
  },
  {
    step: 4,
    timing: 'TARGET DATE',
    title: 'Handover',
    description:
      'Staff transferred or rehired under Popli policies, systems switched over and guests notified.',
  },
  {
    step: 5,
    timing: 'FIRST 90 DAYS',
    title: 'Stabilization',
    description:
      'Stabilization review, first full monthly report, safety audit, and the first-year budget and capital plan for your approval.',
  },
];

export const ROLES_APPROVALS_ROWS: RoleApprovalRow[] = [
  {
    area: 'Operating budget',
    owner: 'Approves',
    popli: 'Prepares it and runs the hotel to it',
  },
  {
    area: 'Capital plan',
    owner: 'Approves and funds',
    popli: 'Prepares, tenders and oversees projects',
  },
  {
    area: 'Unbudgeted spending',
    owner: 'Approves anything over $5,000 per item',
    popli: 'Spends up to $5,000 per item; emergencies reported within 24 hours',
  },
  {
    area: 'Hiring',
    owner: 'Approves the general manager',
    popli: 'Hires, trains and manages all other staff',
  },
  {
    area: 'Contracts',
    owner: 'Approves contracts over 12 months or $15,000',
    popli: 'Negotiates and signs routine vendor contracts',
  },
  {
    area: 'Insurance',
    owner: 'Pays premiums and holds the policies',
    popli: 'Reviews coverage yearly and manages claims',
  },
  {
    area: 'Legal and tax',
    owner: 'Entity filings and tax returns',
    popli: 'Provides the records needed',
  },
];

export const REPORTING_CALENDAR_ROWS: ReportingRow[] = [
  {
    report: 'Monthly owner report',
    contents:
      'Results vs budget and last year, occupancy and rate, payroll, receivables, capital spend, incidents',
    when: 'By the 15th of the next month',
  },
  {
    report: 'Weekly flash (optional)',
    contents: 'Occupancy, revenue and key issues',
    when: 'Every Monday',
  },
  {
    report: 'Quarterly review',
    contents: 'Results, forecast, capital progress, risk and safety findings',
    when: 'Within 30 days of quarter end',
  },
  {
    report: 'Annual budget',
    contents: 'Revenue, expenses, staffing and fees',
    when: 'Draft Oct 31, approval Nov 30',
  },
  {
    report: 'Capital plan',
    contents: '5-year needs, ranked by safety, revenue impact and asset life',
    when: 'With the annual budget',
  },
  {
    report: 'Insurance and risk review',
    contents: 'Coverage, limits, claims history and recommendations',
    when: '60 days before renewal',
  },
  {
    report: 'Year-end package',
    contents: 'Statements and records for your accountant',
    when: 'Within 60 days of year end',
  },
];

export const SERVICE_COVERAGE_ROWS: ServiceCoverageRow[] = [
  {
    service: 'Property operations',
    covers: 'Staffing, front desk, housekeeping, maintenance, vendors, brand standards',
    chargedUnder: 'Base fee',
  },
  {
    service: 'Revenue and sales',
    covers: 'Pricing, distribution, occupancy and rate management, marketing',
    chargedUnder: 'Base fee',
  },
  {
    service: 'Accounting and reporting',
    covers: 'Bookkeeping, payables, receivables, monthly owner reports, annual budget',
    chargedUnder: 'Accounting fee',
  },
  {
    service: 'Human resources',
    covers: 'Hiring, onboarding, policies, employment law compliance, payroll',
    chargedUnder: 'Human resources fee',
  },
  {
    service: 'Risk management and compliance',
    covers: 'Insurance review, claims and WCB management, health and safety, compliance',
    chargedUnder: 'Risk management fee; premiums billed to the property',
  },
  {
    service: 'Technology',
    covers: 'Property, accounting, reporting and data systems',
    chargedUnder: 'Technology fee',
  },
  {
    service: 'Group benefits',
    covers: 'Plan design, placement and ongoing service for staff',
    chargedUnder: 'Premiums billed to the property',
  },
  {
    service: 'Capital planning',
    covers: 'Multi-year capital plan, project oversight within the approved budget',
    chargedUnder: 'Base fee / project fee',
  },
  {
    service: 'Construction and rehabilitation',
    covers: 'Renovations, PIPs and repositioning',
    chargedUnder: 'Separate project agreement',
  },
  {
    service: 'Acquisitions support',
    covers: 'Due diligence, operating projections, transition planning',
    chargedUnder: 'Separate agreement',
  },
];

export const FEE_SCHEDULE_ROWS: FeeScheduleRow[] = [
  {
    item: 'Base management fee',
    basis: 'Percent of gross revenue',
    amount: '2%',
    paidBy: 'Property',
    when: 'Monthly',
  },
  {
    item: 'Incentive fee',
    basis: '% of NOI above agreed threshold',
    amount: 'Agreed in proposal (or N/A)',
    paidBy: 'Property',
    when: 'Annually',
  },
  {
    item: 'Accounting fee',
    basis: 'Shared service, flat fee per hotel',
    amount: 'Set in proposal',
    paidBy: 'Property',
    when: 'Monthly',
  },
  {
    item: 'Human resources fee',
    basis: 'Shared service, flat fee per hotel',
    amount: 'Set in proposal',
    paidBy: 'Property',
    when: 'Monthly',
  },
  {
    item: 'Risk management fee',
    basis: 'Shared service, flat fee per hotel',
    amount: 'Set in proposal',
    paidBy: 'Property',
    when: 'Monthly',
  },
  {
    item: 'Technology fee',
    basis: 'Shared service, flat fee per hotel',
    amount: 'Set in proposal',
    paidBy: 'Property',
    when: 'Monthly',
  },
  {
    item: 'Capital project oversight',
    basis: '% of approved project cost',
    amount: '3%–5% by scope',
    paidBy: 'Property',
    when: 'Per project',
  },
  {
    item: 'Construction and rehabilitation',
    basis: 'Per project agreement',
    amount: 'Fixed or % scope',
    paidBy: 'Owner',
    when: 'Per project',
  },
  {
    item: 'Onboarding and transition',
    basis: 'Flat fee / waived on 5-year term',
    amount: 'Set in proposal',
    paidBy: 'Owner',
    when: 'One time',
  },
  {
    item: 'Reimbursable expenses',
    basis: 'At cost, no markup',
    amount: 'Actual',
    paidBy: 'Property',
    when: 'As incurred',
  },
];

export const PEOPLE_RISK_PROBLEMS = [
  {
    title: 'Staff turnover',
    description:
      'Constant hiring and training drains labour budgets and service quality.',
  },
  {
    title: 'HR exposure',
    description:
      'Outdated policies and inconsistent practices across hotels invite disputes.',
  },
  {
    title: 'Injuries and WCB costs',
    description:
      'Housekeeping and maintenance injuries drive premiums and lost time.',
  },
  {
    title: 'Coverage gaps',
    description:
      'Policies renewed year after year without anyone checking the fit.',
  },
];

export const PEOPLE_RISK_SERVICES = [
  {
    title: 'HR and compliance',
    description:
      'Policies, manuals, onboarding and employment compliance, delivered with our HR partner at a flat monthly fee per hotel.',
    iconKey: 'users' as const,
  },
  {
    title: 'Group benefits',
    description:
      'Plan design, placement and renewals that fit hotel budgets and help keep good staff.',
    iconKey: 'heart' as const,
  },
  {
    title: 'Health and safety',
    description:
      'OH&S program, training, incident reporting, WCB claims management and emergency plans.',
    iconKey: 'alert' as const,
  },
  {
    title: 'Insurance review',
    description:
      'Coverage gap analysis and renewal coordination with your broker, led by a commercial P&C specialist.',
    iconKey: 'shield' as const,
  },
];

export const BELIEF_PILLARS: BeliefPillar[] = [
  {
    id: 'owners',
    title: 'Owners',
    subtitle: 'whose returns compound',
    details:
      'Every budget, capital decision, vendor contract and insurance renewal is judged through an owner’s lens—growing NOI while protecting the long-term value of the real estate.',
    image: '/images/service-asset.jpg',
  },
  {
    id: 'guests',
    title: 'Guests',
    subtitle: 'who return and recommend',
    details:
      'Clean rooms, dependable service and well-maintained spaces earn repeat corporate and leisure stays, lift review scores and lower reliance on costly booking sites.',
    image: '/images/service-revenue.jpg',
  },
  {
    id: 'teams',
    title: 'Teams',
    subtitle: 'who stay, grow and lead',
    details:
      'Clear policies, safe workplaces, competitive group benefits and real advancement opportunities build stable teams that take pride in the property.',
    image: '/images/service-hotel-ops.jpg',
  },
];

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    id: 'akanshu-popli',
    name: 'Akanshu Popli',
    shortRole: 'CEO',
    title: 'CHIEF EXECUTIVE OFFICER',
    image: '/images/leadership-akanshu.jpg',
    bio: 'Akanshu brings more than two decades of hotel leadership across Canada, the United States, the United Kingdom and India. He has led full-service and select-service hotels at the executive level, guided brand conversions and re-brands, and taken new hotels from construction to opening, consistently delivering strong returns for investors while building loyal teams and guests. Today he leads Popli’s hotel operations, asset management and renovation programs, bringing hands-on operating expertise and an owner’s perspective to every property. He holds a degree in hotel management.',
    linkedinUrl: 'https://www.linkedin.com',
  },
  {
    id: 'jasmine-jivraj',
    name: 'Jasmine Jivraj',
    shortRole: 'COO',
    title: 'CHIEF OPERATING OFFICER',
    image: '/images/leadership-jasmine.jpg',
    bio: 'Jasmine brings more than two decades of leadership across real estate, construction and operations. She has directed a large multifamily portfolio across Canada and the southern United States—overseeing acquisitions, new builds, the turnaround of distressed assets and the delivery of transitional housing. Previously, as Housing Development Manager for the City of Calgary, and as a development leader for complex institutional facilities in Canada, she guided multi-million-dollar capital projects from funding to handover. Combined with executive roles at global firms, she brings a rare combination of asset strategy, risk discipline and operational expertise.',
    linkedinUrl: 'https://www.linkedin.com',
  },
  {
    id: 'satinder-sharma',
    name: 'Satinder Sharma, CA',
    shortRole: 'Finance',
    title: 'DIRECTOR OF FINANCE',
    image: '/images/leadership-satinder.jpg',
    bio: 'Satinder is a Chartered Accountant overseeing accounting, owner reporting, internal controls and financial planning across Popli’s managed properties. He builds disciplined monthly reporting packages, daily audit workflows, three-way invoice controls and lender-ready year-end statements so owners see exact cash flow, departmental margins and budget variances on schedule every month.',
    linkedinUrl: 'https://www.linkedin.com',
  },
  {
    id: 'jeevan-garmilla',
    name: 'Jeevan Garmilla, P.Eng.',
    shortRole: 'Projects',
    title: 'PROJECT MANAGER',
    image: '/images/leadership-jeevan.jpg',
    bio: 'Jeevan is a Professional Engineer leading capital planning, PIP renovations, brand conversions and ground-up hospitality and housing projects. From scoping and tendering to contractor oversight and final commissioning, he keeps renovations on schedule and within approved budgets while coordinating phasing to protect active room revenue.',
    linkedinUrl: 'https://www.linkedin.com',
  },
];

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: 'how-to-choose-a-hotel-management-company',
    category: 'Guides',
    categoryLabel: 'GUIDE',
    title: 'How to choose a hotel management company',
    excerpt:
      'The questions to ask, the fees to compare and the red flags to watch for.',
    readTime: '6 min read',
    publishedDate: 'February 2026',
    author: 'Akanshu Popli, CEO',
    image: '/images/hero-hotel.jpg',
    sections: [
      {
        heading: 'Look past the headline base management fee',
        paragraphs: [
          'Many third-party operators advertise an attractive 2.5% to 3.5% base fee while layering open-ended accounting charges, revenue management surcharges, procurement markups and unstated vendor rebates underneath. Two proposals with the same base percentage can differ by tens of thousands of dollars per year once every line item is totaled.',
          'Before signing any letter of intent, ask for a single all-in annual fee table showing every dollar paid by the property and the owner, alongside a written disclosure of any rebates, commissions or referral payments received from vendors or insurance carriers.',
        ],
        bullets: [
          'Total base management fee and whether revenue management is included',
          'Exact monthly flat fees for accounting, HR, IT and risk management',
          'Whether purchasing rebates stay with the hotel or the operator',
          'Termination notice periods and performance tests',
        ],
      },
      {
        heading: 'Ask who will actually run your quarterly reviews',
        paragraphs: [
          'In large portfolios, senior executives pitch the deal and junior regional managers inherit the property after handover. Confirm who holds operational accountability for your General Manager, how often principals walk the building in person, and how quickly unbudgeted spending or emergency repairs are escalated to you.',
        ],
      },
      {
        heading: 'Verify internal financial controls from day one',
        paragraphs: [
          'Your hotel should remain its own operating entity with its own bank accounts, clear signing authority and daily night-audit reconciliations. Ask to review a sample monthly owner report and reporting calendar before signing so you know exactly when numbers arrive and what variances are highlighted.',
        ],
      },
    ],
    takeaway:
      'Compare total all-in management cost, written commission disclosures, executive access and reporting discipline—not just the base fee percentage.',
  },
  {
    slug: 'five-pricing-moves-most-hotels-miss',
    category: 'Revenue',
    categoryLabel: 'REVENUE',
    title: 'Five pricing moves most hotels miss',
    excerpt: 'Simple changes to rates, channels and packages that lift RevPAR.',
    readTime: '5 min read',
    publishedDate: 'January 2026',
    author: 'Popli Revenue Team',
    image: '/images/service-revenue.jpg',
    sections: [
      {
        heading: '1. Stop setting rates off last year’s calendar alone',
        paragraphs: [
          'Regional industrial shutdowns, sports tournaments and corporate project cycles shift weeks from year to year. Tracking pickup pace 30, 60 and 90 days out lets you lift ADR before the highest-demand nights sell out at base rates.',
        ],
      },
      {
        heading: '2. Price room-type differentials dynamically',
        paragraphs: [
          'Leaving a fixed $15 spread between standard queen rooms and suites leaves substantial revenue on the table on compressed nights. Expanding suite and king premiums when occupancy crosses 75% lifts ADR without hurting conversion.',
        ],
        bullets: [
          'Audit length-of-stay restrictions ahead of multi-day events',
          'Close low-yield OTA promotions first when compression builds',
          'Convert repeat corporate and crew accounts to direct negotiated portals',
          'Re-price weekend packages around local drive-market demand',
        ],
      },
      {
        heading: '3. Shift repeat stays off high-commission OTAs',
        paragraphs: [
          'Every 10% shift from 18%-commission booking sites to direct web, phone or corporate negotiated bookings flows straight to GOP margin—often adding more net profit than chasing lower-rate occupancy.',
        ],
      },
    ],
    takeaway:
      'Disciplined pickup tracking, wider room-type differentials on peak nights and direct corporate conversion deliver durable RevPAR and GOP gains.',
  },
  {
    slug: 'renovate-rebrand-or-sell-how-to-decide',
    category: 'Asset',
    categoryLabel: 'ASSET',
    title: 'Renovate, rebrand or sell: how to decide',
    excerpt: 'A framework for the biggest capital decisions an owner makes.',
    readTime: '7 min read',
    publishedDate: 'January 2026',
    author: 'Jasmine Jivraj, COO',
    image: '/images/service-construction.jpg',
    sections: [
      {
        heading: 'Start with market ceiling, not just PIP cost',
        paragraphs: [
          'When a franchise agreement nears renewal or a Property Improvement Plan arrives, the real question is not what the renovation costs—it is whether the local market ADR can support the incremental capital at your target return.',
        ],
      },
      {
        heading: 'Model three scenarios side by side',
        paragraphs: [
          'We evaluate every capital crossroads across three concrete 5-year cash-flow models before an owner commits to architects or franchise extensions:',
        ],
        bullets: [
          'Targeted refresh under the current flag with negotiated PIP relief',
          'Full repositioning or conversion to a stronger demand-generating brand',
          'Stabilized operational lift followed by refinancing or sale',
        ],
      },
      {
        heading: 'Protect cash flow during construction',
        paragraphs: [
          'When renovation is the right move, phased floor-by-floor execution and early OS&E procurement prevent revenue blackouts and contractor change orders that derail project returns.',
        ],
      },
    ],
    takeaway:
      'Every renovation or rebrand decision should clear an explicit NOI payback test grounded in local comp-set ADR ceilings.',
  },
  {
    slug: 'cutting-wcb-and-insurance-costs',
    category: 'Risk',
    categoryLabel: 'RISK',
    title: 'Cutting WCB and insurance costs',
    excerpt: 'How safety programs and claims management bring premiums down.',
    readTime: '5 min read',
    publishedDate: 'December 2025',
    author: 'Popli Risk & Compliance',
    image: '/images/service-risk.jpg',
    sections: [
      {
        heading: 'Why WCB claims compound over multiple years',
        paragraphs: [
          'Workers’ Compensation Board premiums are experience-rated. A single unmanaged housekeeping back injury or maintenance fall that turns into extended lost time can push a hotel’s surcharge higher for three consecutive years.',
        ],
      },
      {
        heading: 'The operational habits underwriters reward',
        paragraphs: [
          'Commercial property and liability insurers price hotels based on documented loss control, not verbal assurances. Preparing a clean renewal submission 60 days ahead of expiry consistently improves terms and deductibles.',
        ],
        bullets: [
          'Structured modified-duty and return-to-work plans active from day one',
          'Documented slip-and-fall snow logs, preventative maintenance and life-safety checks',
          'Annual coverage gap review to eliminate duplicate or mismatched endorsements',
          'Active claims tracking from incident report to closure',
        ],
      },
    ],
    takeaway:
      'Preventable injuries and unreviewed renewals are controllable operating expenses—proactive OH&S and claims management directly protect NOI.',
  },
  {
    slug: 'theft-rarely-looks-like-theft',
    category: 'Operations',
    categoryLabel: 'OPERATIONS',
    title: 'Theft rarely looks like theft',
    excerpt:
      'The quiet ways hotels lose money, and the controls that stop it.',
    readTime: '6 min read',
    publishedDate: 'December 2025',
    author: 'Satinder Sharma, CA',
    image: '/images/service-asset.jpg',
    sections: [
      {
        heading: 'Small daily leaks add up faster than break-ins',
        paragraphs: [
          'Most hotel financial leakage happens inside routine daily workflows: unapproved comps, post-checkout charge voids, walk-in cash stays kept off the property management system, buddy-punched shifts and unverified vendor invoices.',
        ],
      },
      {
        heading: 'Six non-negotiable controls every hotel needs',
        paragraphs: [
          'Strong internal controls protect honest staff just as much as they protect owners. Clear separation of duties removes ambiguity across every shift.',
        ],
        bullets: [
          'Nightly audit matching occupancy, housekeeping status, PMS revenue and bank deposits',
          'Role-based PMS permissions with mandatory manager approval on voids, comps and rebates',
          'Dual-count drop safes and unannounced petty-cash counts',
          'Biometric or verified timekeeping tied directly to shift schedules',
          'Three-way invoice matching (purchase order, receiving slip, vendor invoice)',
          'Monthly locked-storage inventory counts for linens, F&B and maintenance supplies',
        ],
      },
    ],
    takeaway:
      'Consistent nightly reconciliation and role-based system controls eliminate quiet revenue leaks before they erode annual profit.',
  },
  {
    slug: 'ai-in-hotel-operations',
    category: 'Technology',
    categoryLabel: 'TECHNOLOGY',
    title: 'AI in hotel operations',
    excerpt: 'Where AI saves time and money today, and where to be careful.',
    readTime: '5 min read',
    publishedDate: 'November 2025',
    author: 'Popli Technology & Operations',
    image: '/images/service-brand.jpg',
    sections: [
      {
        heading: 'Where practical AI pays off right now',
        paragraphs: [
          'Skip flashy lobby gimmicks. The highest-return AI tools in midscale and select-service hotels sit quietly behind the scenes: automating comp-set rate monitoring, drafting consistent guest-review responses, flagging invoice anomalies and forecasting housekeeping labour demand by checkout mix.',
        ],
      },
      {
        heading: 'Preparing for AI-driven travel discovery',
        paragraphs: [
          'Travellers increasingly ask AI search tools for specific hotel recommendations—such as pet-friendly rooms with truck parking near industrial corridors. Accurate structured property data, clear amenity descriptions and strong recent review velocity determine whether your hotel gets recommended.',
        ],
      },
      {
        heading: 'Guardrails for guest data and staff usage',
        paragraphs: [
          'Without clear written usage policies, well-meaning staff can accidentally paste guest folios, payment disputes or HR records into public AI tools. Clear staff policies, approved software lists and cyber-insurance verification keep technology working safely for your asset.',
        ],
      },
    ],
    takeaway:
      'Focus AI adoption on rate sharpening, labour forecasting, AI-search visibility and strict guest-data governance.',
  },
];

export const WHY_WORK_AT_POPLI = [
  {
    title: 'Grow with us',
    description:
      'A growing company where good people move up quickly, with training from experienced leaders.',
  },
  {
    title: 'Real benefits',
    description:
      'Group benefits for eligible team members, plus a dedicated HR team you can talk to.',
  },
  {
    title: 'Safe workplaces',
    description:
      'Safety programs, clear policies and a culture where everyone goes home safe.',
  },
  {
    title: 'People first',
    description:
      'Care for people is part of our belief, and it is how we run every property.',
  },
];

export const OPEN_ROLES: CareerRole[] = [
  {
    id: 'general-manager',
    title: 'General Manager',
    department: 'Hotel operations',
    type: 'Full time',
    location: 'Calgary & Regional AB',
    summary:
      'Lead daily operations, financial performance, guest satisfaction and team development at a branded select-service or full-service hotel in Alberta.',
    responsibilities: [
      'Own property P&L, monthly variance reviews and annual budget execution',
      'Lead front desk, housekeeping, maintenance and local sales teams',
      'Maintain brand QA standards and proactive OH&S safety programs',
      'Partner directly with Popli executive leadership on capital and revenue strategy',
    ],
  },
  {
    id: 'front-desk-agent',
    title: 'Front Desk Agent',
    department: 'Guest services',
    type: 'Full time / Part time',
    location: 'Grande Prairie, AB',
    summary:
      'Deliver welcoming check-ins, accurate folio handling and responsive local hospitality as the first point of contact for corporate and leisure guests.',
    responsibilities: [
      'Manage guest arrivals, departures, reservations and loyalty recognition',
      'Maintain accurate shift cash/card reconciliations and night-audit handoffs',
      'Coordinate swiftly with housekeeping and maintenance on guest requests',
    ],
  },
  {
    id: 'housekeeping-supervisor',
    title: 'Housekeeping Supervisor',
    department: 'Housekeeping',
    type: 'Full time',
    location: 'Calgary, AB',
    summary:
      'Oversee room inspections, daily room-attendant scheduling, linen inventory controls and safe ergonomic housekeeping practices.',
    responsibilities: [
      'Inspect guestrooms and public areas to exceed brand cleanliness standards',
      'Coach room attendants on safe lifting, chemical handling and efficiency',
      'Track linen and supply par levels and coordinate preventive maintenance tickets',
    ],
  },
  {
    id: 'maintenance-technician',
    title: 'Maintenance Technician',
    department: 'Engineering',
    type: 'Full time',
    location: 'Red Deer, AB',
    summary:
      'Keep guestrooms, HVAC, plumbing, life-safety systems and exterior grounds safe, reliable and well-maintained year-round.',
    responsibilities: [
      'Execute scheduled preventive maintenance across guestrooms and mechanical rooms',
      'Respond promptly to daily work orders and coordinate specialized contractors',
      'Maintain fire, life-safety and pool/utility compliance logs',
    ],
  },
];

export const CONTACT_CHECKLIST = [
  {
    title: 'Risk and benefits assessment and benchmarking',
    description:
      'safety, claims history, insurance coverage and employee benefits, benchmarked against comparable hotels.',
  },
  {
    title: 'Property performance review',
    description:
      'your P&L, RevPAR and occupancy benchmarked against your competitive set.',
  },
  {
    title: 'Revenue and distribution audit',
    description:
      'pricing, channel mix, OTA costs and direct-booking opportunities.',
  },
  {
    title: 'Renovation and PIP scoping',
    description: 'priorities, budget ranges and timing for brand or capital work.',
  },
  {
    title: 'Management proposal',
    description: 'a tailored scope with every fee disclosed up front.',
  },
];

export const CONTACT_STEPS = [
  {
    step: 1,
    title: 'Introductory call',
    description:
      'We reply within one business day and book a call with our CEO or COO.',
  },
  {
    step: 2,
    title: 'Complimentary assessment',
    description:
      'We review your risk, benefits and performance, and share the findings.',
  },
  {
    step: 3,
    title: 'Proposal and agreement',
    description:
      'You review our proposal and management agreement with your advisors.',
  },
  {
    step: 4,
    title: 'Confirm and sign',
    description: 'We agree fees and approval limits in writing, then sign.',
  },
  {
    step: 5,
    title: 'Kickoff',
    description:
      'A kickoff meeting sets your handover date and the transition plan.',
    highlight: true,
  },
];

export const RESPONSE_TIMES = [
  { value: '1 hour', label: 'Emergencies' },
  { value: '1 business day', label: 'General questions' },
  { value: '2 business days', label: 'Approvals' },
];
