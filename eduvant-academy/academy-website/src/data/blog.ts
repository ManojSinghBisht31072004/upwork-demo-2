import { BlogArticle } from '@/src/types';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'error-log-method-jee-neet',
    title: 'The Error-Log Method: How Top JEE & NEET Aspirants Turn Mock Tests into Score Gains',
    category: 'Exam Preparation',
    author: 'Dr. Arvind Mehta',
    authorRole: 'Dean of Physical Sciences',
    publishedDate: 'November 18, 2026',
    readTime: '6 min read',
    excerpt:
      'Taking thirty mock tests without structured analysis repeats the same mistakes. Learn how a four-category error notebook converts test hours into rank gains.',
    keyTakeaways: [
      'Classify every missed question into Conceptual Gap, Misread Condition, Calculation Slip, or Time Trap.',
      'Spend at least 90 minutes reviewing a 3-hour mock test before attempting the next paper.',
      'Re-solve marked errors cold after 7 days to verify retention.',
    ],
    sections: [
      {
        heading: 'Why Raw Mock Scores Plateau Mid-Year',
        paragraphs: [
          'Most serious JEE and NEET aspirants invest heavily in weekly test series, yet many observe their scores hovering within a narrow 15-mark band for months. The bottleneck is rarely syllabus coverage; it is an absence of diagnostic feedback loops.',
          'Simply checking the answer key right after a test creates an illusion of understanding. True score growth happens when a student categorises why an error occurred under timed conditions.',
        ],
      },
      {
        heading: 'The Four-Bucket Diagnostic Framework',
        paragraphs: [
          'At Eduvant Academy, every student divides their error log into four distinct columns: Conceptual Gaps (where the underlying principle was unclear), Misread Conditions (overlooking units, boundary values, or "not correct" wording), Calculation Slips, and Time Traps (spending over four minutes on a single low-yield problem).',
          'Over four consecutive tests, patterns emerge immediately. A student losing 24 marks to Misread Conditions does not need another lecture—they need underline discipline during question reading.',
        ],
      },
      {
        heading: 'Implementing the Seven-Day Cold Re-Test',
        paragraphs: [
          'Every Sunday evening, set aside 45 minutes to re-attempt problems logged from the previous week without looking at solutions. Once a problem is solved cleanly twice under timed pressure, archive it and shift focus to the next bottleneck.',
        ],
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: 'digital-sat-adaptive-strategy',
    title: 'Navigating the Digital SAT Adaptive Modules: A Practical Score Blueprint',
    category: 'Exam Preparation',
    author: 'Elena Brooks',
    authorRole: 'Director of International Testing',
    publishedDate: 'November 10, 2026',
    readTime: '5 min read',
    excerpt:
      'Understanding how Module 1 accuracy unlocks the high-scoring Module 2 ceiling—and how to leverage the built-in Desmos calculator cleanly.',
    keyTakeaways: [
      'Module 1 accuracy determines your maximum achievable score ceiling in Module 2.',
      'Use a two-pass pacing approach so hard questions never steal time from solvable items.',
      'Master Desmos sliders and regressions to eliminate algebraic sign errors.',
    ],
    sections: [
      {
        heading: 'How Section-Level Adaptivity Works',
        paragraphs: [
          'Unlike linear paper exams, the Digital SAT adapts between Module 1 and Module 2 within both Reading & Writing and Math. Reaching the harder Module 2 tier is essential for crossing the 1400+ and 1500+ benchmarks.',
          'This means precision in the first 27 Reading & Writing questions and first 22 Math questions carries disproportionate strategic value.',
        ],
      },
      {
        heading: 'Smart Use of the Built-In Desmos Tool',
        paragraphs: [
          'In SAT Math, students frequently perform lengthy manual algebra on systems of equations or vertex-form quadratics. Graphing equations directly in Desmos verifies intersections and parameter shifts in seconds, preserving mental energy for the final five conceptual questions.',
        ],
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: 'ielts-writing-task-2-cohesion',
    title: 'IELTS Writing Task 2: Why Memorised Templates Cap Your Band Score at 6.5',
    category: 'IELTS & English',
    author: 'Meera Deshmukh',
    authorRole: 'Lead English Proficiency Trainer',
    publishedDate: 'October 29, 2026',
    readTime: '5 min read',
    excerpt:
      'Examiners recognise stock phrases instantly. Here is how to build natural thesis progression and paragraph cohesion for Band 7.5 and above.',
    keyTakeaways: [
      'Task Response rewards direct, nuanced answers over ornamental vocabulary.',
      'Each body paragraph should advance exactly one central claim supported by a concrete example.',
      'Cohesive devices work best when subtle rather than repeated at every sentence start.',
    ],
    sections: [
      {
        heading: 'The Problem with Stock Openings',
        paragraphs: [
          'Candidates often memorise sweeping introductions such as "Since the dawn of civilisation, technology has been a double-edged sword." Not only do these lines fail to address the specific prompt, they signal rehearsed writing under IELTS Coherence and Cohesion criteria.',
          'A strong Band 8 opening paraphrases the exact tension in the prompt in one sentence and states a clear, reasoned position in the second.',
        ],
      },
      {
        heading: 'Structuring Focused Body Paragraphs',
        paragraphs: [
          'Think in four moves per body paragraph: Topic Claim, Logical Explanation ("why this happens"), Concrete Real-World Illustration, and Link Back to Thesis. Clarity and grammatical accuracy consistently outscore forced rare idioms.',
        ],
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: 'choosing-between-usa-uk-canada-australia',
    title: 'USA vs. UK vs. Canada vs. Australia: Choosing the Right Undergraduate System',
    category: 'Study Abroad',
    author: 'Vikram Kapoor',
    authorRole: 'Principal Global Admissions Strategist',
    publishedDate: 'October 19, 2026',
    readTime: '7 min read',
    excerpt:
      'Compare curriculum flexibility, degree duration, co-op options, and admission evaluation criteria across the four major English-speaking study destinations.',
    keyTakeaways: [
      'The US favours multidisciplinary exploration over four years; the UK focuses on deep subject specialisation over three years.',
      'Canada integrates paid co-op work terms directly into many STEM and Commerce degrees.',
      'Australia offers transparent grade thresholds and flexible February and July intakes.',
    ],
    sections: [
      {
        heading: 'Curriculum Depth vs. Breadth',
        paragraphs: [
          'The single biggest academic difference between the US and the UK lies in how early you commit to a major. A UK student applying for Economics or Mechanical Engineering studies that discipline from Week 1, whereas a US liberal-arts or research university allows double majors and exploratory minors during Years 1 and 2.',
        ],
      },
      {
        heading: 'Evaluating Total Cost and Career Integration',
        paragraphs: [
          'Families should compare three-year UK tuition against four-year US and Canadian structures, factoring in merit scholarships and structured co-op earnings at universities like Waterloo or UBC. An early diagnostic session helps shortlist the best academic and financial fit.',
        ],
      },
    ],
    featuredOnHome: false,
  },
  {
    slug: 'cuet-and-class-12-boards-balance',
    title: 'Balancing Class XII Boards and CUET (UG) Without Burnout',
    category: 'Exam Preparation',
    author: 'Rohan Bhatia',
    authorRole: 'Head of Quantitative Aptitude & CUET',
    publishedDate: 'October 06, 2026',
    readTime: '5 min read',
    excerpt:
      'How to turn your daily NCERT Board revision into high-speed CUET domain accuracy while dedicating short daily blocks to the General Test.',
    keyTakeaways: [
      'CUET domain questions are anchored in Class XII NCERT; treat subjective and MCQ prep as one curriculum.',
      'Dedicate 25 minutes daily to Quantitative Reasoning & Reading Comprehension from October onward.',
      'Practise 45-minute timed sectional sets after Board pre-boards conclude.',
    ],
    sections: [
      {
        heading: 'One Syllabus, Two Question Formats',
        paragraphs: [
          'Students frequently separate Board preparation from CUET Domain preparation unnecessarily. While Boards reward structured long-form answers, CUET tests precise recognition of NCERT definitions, graphs, and sequence events under tight time limits.',
          'Annotating NCERT margins for dates, exceptions, and comparative tables while studying for Boards cuts CUET revision time in half.',
        ],
      },
    ],
    featuredOnHome: false,
  },
  {
    slug: 'authentic-sop-and-personal-essay-guide',
    title: 'Writing an Authentic Statement of Purpose or Common App Essay',
    category: 'Admissions Strategy',
    author: 'Ananya Sen',
    authorRole: 'Senior Academic & Career Counsellor',
    publishedDate: 'September 24, 2026',
    readTime: '6 min read',
    excerpt:
      'Admissions readers value intellectual curiosity and honest reflection far above dramatic storytelling. Learn how to structure an authentic academic narrative.',
    keyTakeaways: [
      'Anchor essays in specific questions you explored rather than listing resume achievements.',
      'Show progression: what sparked your curiosity, what you built or investigated, and where you want to take it next.',
      'Begin drafting at least 10 weeks before early deadlines for calm editorial iteration.',
    ],
    sections: [
      {
        heading: 'Move Beyond the Resume Summary',
        paragraphs: [
          'Your transcript and activities list already tell the admissions committee what you accomplished. Your essay or Statement of Purpose exists to show how you think, why your chosen discipline matters to you, and how you will contribute to a university seminar room.',
        ],
      },
      {
        heading: 'Connecting Past Inquiry to Future Study',
        paragraphs: [
          'Whether applying for Computer Science in the US or Law in the UK, highlight two or three concrete academic moments—an independent project, a book that challenged your assumptions, or a community problem you analysed—and connect them organically to courses or labs at your target university.',
        ],
      },
    ],
    featuredOnHome: false,
  },
];
