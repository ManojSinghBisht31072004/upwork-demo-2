import type { InsightArticle } from '@/src/types';

/**
 * Editable Insights & Sample Case Studies repository.
 * Structured to map cleanly to a future WordPress REST/GraphQL or headless CMS feed.
 */
export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'ins-01',
    slug: 'building-a-future-ready-workforce',
    title: 'Building a Future-Ready Workforce in Irish Construction & Engineering',
    category: 'People',
    publishedAt: '2026-12-05',
    dateLabel: 'Dec 5, 2026',
    readTime: '5 min read',
    author: {
      name: 'Telligent Advisory Team',
      role: 'Workforce Transformation Practice (Sample Author)',
    },
    excerpt:
      'Why technical capability alone is no longer enough on major infrastructure projects — and how structured supervisor development and role clarity close the gap.',
    image: '/images/irish-infrastructure.jpg',
    imageAlt: 'Commercial construction cranes and steel structure in Dublin, Ireland',
    relatedServicePaths: [
      '/people/management-leadership-development',
      '/people/strategic-people-advisory',
      '/process/workforce-compliance-operations',
    ],
    cmsId: 'wp-post-101',
    content: [
      {
        type: 'paragraph',
        text: 'Across Ireland’s construction, civil engineering and industrial sectors, skilled labour shortages remain one of the most persistent risks to project delivery. While recruitment receives most of the attention, the organisations outperforming their peers are focusing just as hard on how they develop, structure and retain the people they already have.',
      },
      {
        type: 'heading',
        text: '1. Support the transition from technical specialist to line leader',
      },
      {
        type: 'paragraph',
        text: 'On busy sites, experienced tradespeople and project engineers are routinely promoted into supervisory roles because they are dependable and technically strong. Without structured leadership support, however, new supervisors often struggle with difficult team conversations, planning delegation and managing sub-contractor interfaces.',
      },
      {
        type: 'list',
        items: [
          'Equip new supervisors with practical, site-relevant management habits in their first 90 days.',
          'Keep training short and operational — focused on briefings, handovers, accountability and feedback.',
          'Back up workshops with line-manager coaching so new behaviours hold under project pressure.',
        ],
      },
      {
        type: 'heading',
        text: '2. Connect workforce planning to the project pipeline',
      },
      {
        type: 'paragraph',
        text: 'When headcount and training decisions are made reactively after contracts are signed, mobilisation becomes chaotic. Linking a 12-to-24 month project pipeline directly to a role-based training and competency matrix gives HR and operations lead time to upskill internal staff before critical gates arrive.',
      },
      {
        type: 'heading',
        text: '3. Make clarity your retention advantage',
      },
      {
        type: 'paragraph',
        text: 'Capable people rarely leave solely for pay; they leave when expectations are ambiguous, workloads feel chaotic and career progression looks accidental. Clear role profiles, dependable onboarding and visible succession paths build long-term loyalty across sites.',
      },
    ],
  },
  {
    id: 'ins-02',
    slug: 'role-of-digital-learning-in-2027',
    title: 'The Role of Digital Learning in 2027 for Deskless & Multi-Site Teams',
    category: 'Technology',
    publishedAt: '2026-11-28',
    dateLabel: 'Nov 28, 2026',
    readTime: '6 min read',
    author: {
      name: 'Telligent Learning & Tech Team',
      role: 'Digital Learning Practice (Sample Author)',
    },
    excerpt:
      'Moving beyond static PDFs and forgotten LMS logins: how TalentLMS, managed Moodle/IOMAD and mobile micro-learning support real operational competence.',
    image: '/images/technology-consulting.png',
    imageAlt: 'Technology consultant presenting workforce learning analytics on laptop',
    relatedServicePaths: [
      '/technology/digital-learning-workforce',
      '/technology/digital-transformation-advisory',
      '/technology/automation-integration',
    ],
    cmsId: 'wp-post-102',
    content: [
      {
        type: 'paragraph',
        text: 'Digital learning in operational businesses has historically suffered from a poor reputation. Too often, teams were handed a generic library of lengthy click-through slides that bore little resemblance to their actual workplace, resulting in low completion rates and tick-box compliance.',
      },
      {
        type: 'heading',
        text: 'Design for the reality of the floor and the site cabin',
      },
      {
        type: 'paragraph',
        text: 'Modern workforce learning works best when it is short, visual and directly tied to an operational need. A 15-minute mobile pre-induction completed before an operative arrives on site removes hours of Monday morning classroom repetition — freeing supervisors to focus on live site risks and practical orientation.',
      },
      {
        type: 'heading',
        text: 'Choosing between TalentLMS and managed Moodle / IOMAD',
      },
      {
        type: 'list',
        items: [
          'TalentLMS suits organisations seeking rapid deployment, clean branch structures, straightforward compliance tracking and minimal administrative overhead.',
          'Managed Moodle / IOMAD is ideal when you need deep customisation, multi-tenant portals for partner companies or external training delivery under one roof.',
          'Whichever LMS you choose, connecting it cleanly to your HR system (such as HiBob) avoids manual starter and leaver maintenance.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Technology only delivers return when paired with clear training matrices and disciplined administration. Before selecting any platform, map who needs what training, how practical sign-off will happen on site and who will keep content current.',
      },
    ],
  },
  {
    id: 'ins-03',
    slug: 'creating-high-performance-teams',
    title: 'Creating High-Performance Teams Through Clear Priorities & Accountability',
    category: 'People',
    publishedAt: '2026-11-20',
    dateLabel: 'Nov 20, 2026',
    readTime: '4 min read',
    author: {
      name: 'Telligent Advisory Team',
      role: 'Organisational Development Practice (Sample Author)',
    },
    excerpt:
      'High-performing operational and leadership teams rely less on charisma and more on shared priorities, clean handoffs and regular review rhythms.',
    image: '/images/training-workshop.jpg',
    imageAlt: 'Cross-functional management team collaborating in a facilitated workshop',
    relatedServicePaths: [
      '/people/strategy-culture-alignment',
      '/people/management-leadership-development',
      '/people/strategic-people-advisory',
    ],
    cmsId: 'wp-post-103',
    content: [
      {
        type: 'paragraph',
        text: 'When Managing Directors ask how to lift team performance, the temptation is to focus immediately on individual motivation. In practice, most performance friction comes from structural ambiguity: unclear ownership, competing departmental targets and inconsistent communication between senior leaders and operational managers.',
      },
      {
        type: 'heading',
        text: 'Three habits of aligned leadership teams',
      },
      {
        type: 'list',
        items: [
          'Narrowing focus to 3–5 shared quarterly priorities rather than 20 competing departmental wish-lists.',
          'Defining explicit decision rights and handoff standards between Operations, HR, Safety and Commercial functions.',
          'Holding brief, structured weekly operational reviews centred on blockers and actions rather than retrospective status updates.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Facilitated alignment workshops give leadership teams space to surface friction points constructively and leave with commitments every manager can explain clearly to their own team.',
      },
    ],
  },
  {
    id: 'ins-04',
    slug: 'operational-excellence-in-irish-manufacturing',
    title: 'Sample Case Study: Driving Operational Excellence in Manufacturing',
    category: 'Case Studies',
    isSampleCaseStudy: true,
    publishedAt: '2026-11-08',
    dateLabel: 'Nov 8, 2026',
    readTime: '5 min read',
    author: {
      name: 'Telligent Process Practice',
      role: 'Operations & Compliance Advisory (Sample Author)',
    },
    excerpt:
      'Sample project illustration: How visual work instructions, standardised shift handovers and supervisor coaching aligned multi-shift manufacturing performance.',
    image: '/images/manufacturing-engineer.png',
    imageAlt: 'Manufacturing engineer inspecting industrial assembly equipment with tablet',
    relatedServicePaths: [
      '/process/operational-excellence',
      '/people/management-leadership-development',
      '/process/workforce-compliance-operations',
    ],
    cmsId: 'wp-post-104',
    content: [
      {
        type: 'paragraph',
        text: 'Note: This article is a clearly labelled sample case study illustrating Telligent Solutions’ typical integrated approach across People and Process.',
      },
      {
        type: 'heading',
        text: 'The operational challenge',
      },
      {
        type: 'paragraph',
        text: 'A Midlands-based precision manufacturer operating across three shifts experienced recurring variation in line changeover times, rework rates and new-operator ramp-up. Legacy SOPs were stored in thick binders away from the line, meaning operators relied on whichever colleague trained them on the day.',
      },
      {
        type: 'heading',
        text: 'Integrated People & Process intervention',
      },
      {
        type: 'list',
        items: [
          'Mapped actual changeover workflows directly alongside experienced operators across all three shifts.',
          'Replaced dense 12-page text procedures with concise, photographic visual work instructions positioned at point of use.',
          'Introduced a 10-minute structured shift handover checklist and coached six line supervisors in daily performance huddles.',
        ],
      },
      {
        type: 'heading',
        text: 'Illustrative operational outcomes',
      },
      {
        type: 'paragraph',
        text: 'Within one quarter of rollout, shift-to-shift consistency improved markedly, new operators reached independent sign-off faster and supervisors spent less time firefighting avoidable repeat errors.',
      },
    ],
  },
  {
    id: 'ins-05',
    slug: 'streamlining-workforce-compliance-and-mobilisation',
    title: 'Simplifying Workforce Compliance, Training Matrices & Site Mobilisation',
    category: 'Process',
    publishedAt: '2026-10-22',
    dateLabel: 'Oct 22, 2026',
    readTime: '5 min read',
    author: {
      name: 'Telligent Compliance Operations',
      role: 'Process & Compliance Practice (Sample Author)',
    },
    excerpt:
      'Practical steps to move away from fragile compliance spreadsheets towards role-based training matrices, clear sign-off and joined-up safety governance.',
    image: '/images/safety-compliance.jpg',
    imageAlt: 'Safety manager and supervisor reviewing digital compliance records in facility',
    relatedServicePaths: [
      '/process/workforce-compliance-operations',
      '/process/health-safety-risk',
      '/technology/automation-integration',
    ],
    cmsId: 'wp-post-105',
    content: [
      {
        type: 'paragraph',
        text: 'For Irish construction contractors, engineering firms and regulated manufacturers, proving workforce compliance should not require a last-minute scramble through shared drives before an audit or client mobilisation.',
      },
      {
        type: 'heading',
        text: 'Start with a clean role-based training matrix',
      },
      {
        type: 'paragraph',
        text: 'Every compliance operation starts with one simple question: for a given job role on a given site, what qualifications, inductions and task sign-offs are mandatory? Keeping that matrix concise and clearly owned prevents both under-training and unnecessary admin.',
      },
      {
        type: 'heading',
        text: 'Separate operational systems from statutory H&S advice',
      },
      {
        type: 'paragraph',
        text: 'While Telligent Solutions designs the training matrices, onboarding workflows and digital verification tools, statutory health and safety advice — such as safety statements, risk assessments and independent audits — should come from qualified specialist partners such as MELA Safety. Keeping those roles clear strengthens governance and accountability.',
      },
    ],
  },
];

export function getArticleBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS_ARTICLES.find((article) => article.slug === slug);
}
