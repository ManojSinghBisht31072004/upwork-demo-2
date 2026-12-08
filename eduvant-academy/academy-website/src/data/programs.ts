import { Program } from '@/src/types';

export const PROGRAMS: Program[] = [
  {
    slug: 'jee-main-advanced',
    title: 'JEE Main & Advanced Integrated Track',
    shortTitle: 'JEE Main & Advanced',
    category: 'Indian Competitive',
    subCategory: 'Engineering Entrance',
    tagline: 'Deep conceptual mastery in Physics, Chemistry, and Mathematics for premier IIT & NIT admissions.',
    shortDescription:
      'Rigorous problem-solving seminars, CBT mock diagnostics, and 1:1 mentor clinics engineered for both JEE Main speed and JEE Advanced analytical depth.',
    overview:
      'Designed for ambitious Class XI, XII, and gap-year aspirants targeting the IITs, NITs, and IIITs. Rather than rote formula memorisation, the curriculum builds first-principles intuition across Mechanics, Electrodynamics, Organic Synthesis, and Calculus before scaling into multi-concept JEE Advanced problem sets.',
    prepFormat: 'Classroom & Live Hybrid · Weekly CBT Mocks',
    modes: ['Classroom', 'Hybrid', 'Live Online'],
    durationSample: '12 or 24 Months (Sample Batch Cycle)',
    cohortSizeSample: 'Max 28 Students per Seminar (Demo)',
    scheduleSample: '4 Sessions/Week + Sunday Full-Length CBT Lab',
    keyBenefits: [
      'First-principles derivations paired with graded Level 1–3 problem sheets',
      'Full-length Computer-Based Test (CBT) simulation with question-level time analytics',
      'Dedicated weekly doubt-resolution clinics with IIT alumni faculty',
      'Synchronised NCERT + Board examination alignment for Class XII students',
    ],
    whoShouldEnrol: [
      'Students entering Class XI or XII aiming for top percentiles in JEE Main and ranks in JEE Advanced.',
      'Gap-year candidates seeking structured diagnostic error correction and advanced test temperament.',
      'Learners who prefer small seminar cohorts over crowded lecture halls.',
    ],
    curriculum: [
      {
        code: 'MOD 01',
        title: 'Foundations & Mathematical Physics',
        durationWeeks: 10,
        topics: ['Vectors, Calculus Tools & Kinematics', 'Atomic Structure & Stoichiometry', 'Quadratic Equations & Sequences'],
      },
      {
        code: 'MOD 02',
        title: 'Core Mechanics, Thermodynamics & Bonding',
        durationWeeks: 14,
        topics: ['Rotational Dynamics & Gravitation', 'Chemical Equilibrium & Thermodynamics', 'Coordinate Geometry & Differential Calculus'],
      },
      {
        code: 'MOD 03',
        title: 'Electromagnetism, Organic Mechanisms & Integral Calculus',
        durationWeeks: 16,
        topics: ['Electrostatics, Magnetism & EMI', 'Reaction Mechanisms & Stereochemistry', 'Definite Integration & Differential Equations'],
      },
      {
        code: 'MOD 04',
        title: 'Rank Accelerator & Multi-Concept CBT Series',
        durationWeeks: 12,
        topics: ['Modern Physics & Optics', 'Coordination & Electrochemistry', '30+ Proctored JEE Main & Advanced Simulations'],
      },
    ],
    learningApproach: [
      'Pre-class concept briefs to maximise active seminar problem solving.',
      'Error-log notebooks reviewed bi-weekly by academic mentors.',
      'Timed section-switching drills to prevent negative-marking traps.',
    ],
    leadFacultyId: 'arvind-mehta',
    faqs: [
      {
        question: 'Does this program also support Class XII Board preparation?',
        answer:
          'Yes. Every core module maps NCERT theory and subjective presentation standards alongside objective JEE Main and Advanced rigor.',
      },
      {
        question: 'Are batch sizes capped?',
        answer:
          'In our illustrative cohort model, seminar groups are capped at 28 learners so faculty can inspect individual derivation steps.',
      },
      {
        question: 'Can students switch between Classroom and Live Online?',
        answer:
          'Students enrolled in the Hybrid track have seamless access to live-streamed seminars and recorded concept archives.',
      },
    ],
    popular: true,
    plateCode: 'IND-01',
  },
  {
    slug: 'neet-ug',
    title: 'NEET UG Medical Entrance Track',
    shortTitle: 'NEET UG',
    category: 'Indian Competitive',
    subCategory: 'Medical Entrance',
    tagline: 'Line-by-line NCERT mastery with high-accuracy Biology, Chemistry, and Physics drills.',
    shortDescription:
      'Precision coaching built around NCERT command, assertion-reason mastery, and calm speed under 200-minute exam pressure.',
    overview:
      'Medical admissions demand exceptional accuracy and recall across 180 scored questions. Our NEET UG curriculum pairs deep physiological and biochemical understanding with structured Physics problem-solving clinics so students convert high Biology accuracy into top All-India rankings.',
    prepFormat: 'Classroom & Hybrid · OMR Speed Labs',
    modes: ['Classroom', 'Hybrid', 'Live Online'],
    durationSample: '12 or 24 Months (Sample Batch Cycle)',
    cohortSizeSample: 'Max 30 Students per Batch (Demo)',
    scheduleSample: '5 Sessions/Week + Bi-Weekly OMR Grand Tests',
    keyBenefits: [
      'Line-by-line NCERT Botany & Zoology annotation workbooks',
      'Specialised Physics numerical clinics designed specifically for medical aspirants',
      'Assertion-Reason and statement-based question mastery banks',
      'Timed OMR bubbling discipline and accuracy-ratio tracking',
    ],
    whoShouldEnrol: [
      'Class XI and XII Biology students targeting AIIMS, JIPMER, and premier government medical colleges.',
      'Repeaters looking to bridge Physics and Physical Chemistry score gaps systematically.',
    ],
    curriculum: [
      {
        code: 'MOD 01',
        title: 'Diversity of Living World, Cell Biology & Basic Physics',
        durationWeeks: 12,
        topics: ['Plant & Animal Kingdom Taxonomy', 'Cell Cycle & Biomolecules', 'Kinematics, Laws of Motion & Mole Concept'],
      },
      {
        code: 'MOD 02',
        title: 'Human & Plant Physiology + Chemical Equilibrium',
        durationWeeks: 14,
        topics: ['Neural Control, Circulation & Respiration', 'Photosynthesis & Plant Growth', 'Thermodynamics, Ionic Equilibrium & Optics'],
      },
      {
        code: 'MOD 03',
        title: 'Genetics, Biotechnology & Organic Chemistry',
        durationWeeks: 14,
        topics: ['Molecular Basis of Inheritance', 'Biotechnology Principles & Ecology', 'Aldehydes, Ketones, Amines & Electrodynamics'],
      },
      {
        code: 'MOD 04',
        title: 'Full-Syllabus NCERT Revision & 25 OMR Simulators',
        durationWeeks: 12,
        topics: ['High-Yield Diagram & Statement Drills', '720-Mark Cumulative OMR Testing', '1:1 Accuracy Audit Sessions'],
      },
    ],
    learningApproach: [
      'Active recall flashcards built directly from NCERT tables and diagrams.',
      'Dedicated numerical simplification drills to solve Physics problems in under 60 seconds.',
      'Individual post-test error classification (Conceptual vs. Misread vs. Calculation).',
    ],
    leadFacultyId: 'kavita-nair',
    faqs: [
      {
        question: 'How do you help students who struggle with NEET Physics?',
        answer:
          'We run foundational Physics bridge workshops focusing on unit analysis, graphical interpretation, and the 40 highest-weightage formula families.',
      },
      {
        question: 'Are full-length OMR mock tests included?',
        answer:
          'Yes, students complete 25+ simulated offline/proctored OMR tests calibrated to the latest NTA pattern.',
      },
    ],
    popular: true,
    plateCode: 'IND-02',
  },
  {
    slug: 'cuet-ug',
    title: 'CUET (UG) Central University Track',
    shortTitle: 'CUET (UG)',
    category: 'Indian Competitive',
    subCategory: 'Central Universities',
    tagline: 'Targeted Language, Domain Subject, and General Test readiness for Delhi University & top central universities.',
    shortDescription:
      'Balanced preparation covering Section IA/IB English, NCERT Domain Subjects, and Section III General Aptitude without disrupting Class XII Boards.',
    overview:
      'Securing seats in North Campus Delhi University colleges, BHU, or Ashoka/central institutions requires near-perfect domain accuracy and rapid comprehension. This track integrates Class XII Humanities, Commerce, and Science domain mastery with quantitative reasoning and current affairs.',
    prepFormat: 'Live Online & Classroom · Modular Track',
    modes: ['Live Online', 'Classroom', 'Hybrid'],
    durationSample: '6 to 10 Months (Sample Batch Cycle)',
    cohortSizeSample: 'Max 25 Students per Cohort (Demo)',
    scheduleSample: '3 Sessions/Week + Weekend Domain CBT Tests',
    keyBenefits: [
      'Complete coverage of Section I English Reading & Vocabulary',
      'Stream-specific Domain modules (Commerce, Humanities, Sciences)',
      'Structured General Test workshops: Quantitative Aptitude, Logical Reasoning & GK',
      'Intensive 45-minute speed-reading and option-elimination training',
    ],
    whoShouldEnrol: [
      'Class XII students across Humanities, Commerce, and Science streams targeting top Central Universities.',
      'Learners balancing Class XII Board exams with April/May CUET timelines.',
    ],
    curriculum: [
      {
        code: 'MOD 01',
        title: 'Language Comprehension & Verbal Precision',
        durationWeeks: 8,
        topics: ['Factual, Narrative & Literary Passages', 'Contextual Vocabulary & Idioms', 'Grammar Error Spotting & Rearrangement'],
      },
      {
        code: 'MOD 02',
        title: 'NCERT Domain Subject Mastery',
        durationWeeks: 14,
        topics: ['Micro & Macro Economics / Accountancy / Political Science / PCM', 'Case-Based & Sequence Questions', 'NCERT Line-Highlight Revisions'],
      },
      {
        code: 'MOD 03',
        title: 'Section III General Test Accelerator',
        durationWeeks: 10,
        topics: ['Arithmetic, Percentages & Data Interpretation', 'Analytical & Visual Reasoning', 'Static GK & Current Affairs Digests'],
      },
    ],
    learningApproach: [
      'Micro-timed 45-minute mock blocks mirroring official NTA sectional clocks.',
      'Stream-customised study plans aligned with target university course eligibility.',
    ],
    leadFacultyId: 'rohan-bhatia',
    faqs: [
      {
        question: 'Can I choose my specific CUET domain subjects?',
        answer:
          'Yes, students select up to four domain subjects alongside Language and General Test modules based on their target degree.',
      },
    ],
    popular: false,
    plateCode: 'IND-03',
  },
  {
    slug: 'other-indian-entrances',
    title: 'Other University Entrance Examinations (BITSAT, IPMAT & CLAT)',
    shortTitle: 'BITSAT / IPMAT / CLAT',
    category: 'Indian Competitive',
    subCategory: 'Specialist National Entrances',
    tagline: 'Focused aptitude, logical reasoning, and speed workshops for India’s premier autonomous universities.',
    shortDescription:
      'Bespoke tracks for BITSAT, IIM IPMAT, and CLAT Legal/Logical Reasoning with adaptive mock testing and interview prep.',
    overview:
      'Beyond JEE, NEET, and CUET, India’s top private and autonomous institutions evaluate reading speed, quantitative agility, and legal/logical reasoning. Our specialist tracks prepare students for BITS Pilani, IIM Integrated Management programs, and National Law Universities.',
    prepFormat: 'Hybrid Seminars · Track-Specific Mocks',
    modes: ['Hybrid', 'Live Online', 'Classroom'],
    durationSample: '8 to 12 Months (Sample Batch Cycle)',
    cohortSizeSample: 'Max 22 Students per Track (Demo)',
    scheduleSample: '3 Sessions/Week + Adaptive Section Tests',
    keyBenefits: [
      'Track separation for BITSAT (Speed PCM + English/LR), IPMAT (Higher Math + Verbal), and CLAT (Passage-based Law & Logic)',
      'Personal interview (PI) and Written Ability Test (WAT) workshops for IIMs',
      'Adaptive computer test environment with question-skipping strategy',
    ],
    whoShouldEnrol: [
      'Students keeping BITS Pilani, IIM Indore/Rohtak, or NLUs as primary or parallel career targets.',
    ],
    curriculum: [
      {
        code: 'MOD 01',
        title: 'Quantitative Agility & Higher Mathematics',
        durationWeeks: 10,
        topics: ['Number Systems, Permutations & Probability', 'Data Sufficiency & Modern Math', 'Speed Arithmetic Drills'],
      },
      {
        code: 'MOD 02',
        title: 'Critical, Legal & Logical Reasoning',
        durationWeeks: 10,
        topics: ['Passage-Based Legal Principles (CLAT)', 'Inference, Assumption & Paradox Analysis', 'Logical Puzzles & Arrangements'],
      },
      {
        code: 'MOD 03',
        title: 'Mock Marathon & Personal Interview Studio',
        durationWeeks: 8,
        topics: ['20 Full-Length Track Simulations', 'Mock PI Panels with Senior Mentors'],
      },
    ],
    learningApproach: [
      'Diagnostic track selection counselling before cohort assignment.',
      'Timed reading stamina sessions for passage-heavy law and management papers.',
    ],
    leadFacultyId: 'rohan-bhatia',
    faqs: [
      {
        question: 'Can JEE aspirants pair BITSAT prep easily?',
        answer:
          'Yes, our BITSAT add-on focuses specifically on English Proficiency, Logical Reasoning, and 130-question speed pacing.',
      },
    ],
    popular: false,
    plateCode: 'IND-04',
  },
  {
    slug: 'digital-sat',
    title: 'Digital SAT Comprehensive Mastery',
    shortTitle: 'Digital SAT',
    category: 'International Entrance',
    subCategory: 'Undergraduate Admissions',
    tagline: 'Adaptive Bluebook-style preparation for 1500+ target scores in Reading, Writing, and Math.',
    shortDescription:
      'Small-group seminars mastering adaptive module transitions, Desmos calculator fluency, and evidence-based reading rhetoric.',
    overview:
      'The Digital SAT evaluates concise reasoning across two adaptive Reading & Writing and Math modules. Our curriculum trains students on question-type taxonomy, Desmos graphing workflows for algebraic speed, and rigorous error elimination to maximise Module 2 difficulty routing.',
    prepFormat: 'Live Online & Classroom · Adaptive Simulators',
    modes: ['Live Online', 'Classroom', 'Hybrid'],
    durationSample: '12 to 16 Weeks (Sample Cycle)',
    cohortSizeSample: 'Max 14 Students per Seminar (Demo)',
    scheduleSample: '3 Sessions/Week + 10 Adaptive Full-Length Tests',
    keyBenefits: [
      '10+ adaptive digital mock tests mirroring the official Bluebook interface',
      'Dedicated Desmos graphing calculator speed clinics for SAT Math',
      'Precision drills on Standard English Conventions, Rhetoric Synthesis & Craft/Structure',
      'Individual score-band roadmap targeting 1450–1560+ (illustrative goal)',
    ],
    whoShouldEnrol: [
      'Class X, XI, and XII students applying to universities in the US, Singapore, Europe, or India (Ashoka/Krea).',
      'Students retaking the SAT who need targeted Module 2 hard-question mastery.',
    ],
    curriculum: [
      {
        code: 'MOD 01',
        title: 'Reading & Writing Foundations',
        durationWeeks: 4,
        topics: ['Information & Ideas, Central Claims', 'Craft, Structure & Cross-Text Connections', 'Standard English Conventions & Punctuation'],
      },
      {
        code: 'MOD 02',
        title: 'SAT Math & Desmos Efficiency',
        durationWeeks: 4,
        topics: ['Heart of Algebra & Linear Systems', 'Advanced Math, Quadratics & Functions', 'Problem Solving, Data Analysis & Geometry'],
      },
      {
        code: 'MOD 03',
        title: 'Adaptive Strategy & Score Stabilisation',
        durationWeeks: 4,
        topics: ['Module 1 Accuracy Locks', 'Hard Module 2 Pacing Drills', 'Post-Mock Error Taxonomy Reviews'],
      },
    ],
    learningApproach: [
      'Every student maintains a digital error-classification log across 18 SAT sub-skills.',
      'Live annotation walkthroughs for dense scientific and literary passages.',
    ],
    leadFacultyId: 'elena-brooks',
    faqs: [
      {
        question: 'When is the ideal time to start Digital SAT preparation?',
        answer:
          'Most students achieve optimal balance starting in late Class X or early Class XI, completing testing before Grade XII admissions deadlines.',
      },
      {
        question: 'Do you cover the built-in Desmos calculator?',
        answer:
          'Yes, two dedicated workshops teach students how to solve systems, regressions, and inequalities visually in seconds.',
      },
    ],
    popular: true,
    plateCode: 'INT-01',
  },
  {
    slug: 'international-university-admission',
    title: 'International University Admission Preparation',
    shortTitle: 'Global Admission Prep',
    category: 'International Entrance',
    subCategory: 'Holistic Readiness',
    tagline: 'Coordinated preparation for Ivy League, Oxbridge, Russell Group, and top global STEM & Liberal Arts entry.',
    shortDescription:
      'Bridging academic profiles, research portfolios, admission interviews, and country-specific entrance benchmarks.',
    overview:
      'Top global universities evaluate more than test scores. This integrated readiness program combines academic writing, subject-specific admissions tests (such as Oxbridge/UK aptitude assessments), extracurricular narrative positioning, and mock interview panels.',
    prepFormat: '1:1 Mentorship & Boutique Workshops',
    modes: ['Hybrid', 'Live Online'],
    durationSample: '6 to 12 Months (Sample Cycle)',
    cohortSizeSample: '1:1 & Micro-Groups of 8 (Demo)',
    scheduleSample: 'Weekly Mentor Check-ins + Bi-Weekly Writing Labs',
    keyBenefits: [
      'Integrated academic profile roadmap from Grade X–XII',
      'Support for subject aptitude evaluations and portfolio curation',
      'Critical thinking and academic interview readiness panels',
      'Alignment between Indian curricula (CBSE/ISC/IB) and global admission rubrics',
    ],
    whoShouldEnrol: [
      'High-school applicants targeting selective universities across the US, UK, Canada, Singapore, and Australia.',
    ],
    curriculum: [
      {
        code: 'MOD 01',
        title: 'Academic Positioning & Shortlist Architecture',
        durationWeeks: 8,
        topics: ['Major Exploration & Curriculum Mapping', 'Reach / Match / Foundation University List'],
      },
      {
        code: 'MOD 02',
        title: 'Research Papers, Portfolios & Subject Readiness',
        durationWeeks: 12,
        topics: ['Independent Inquiry Abstracts', 'UK Personal Statement & Subject Aptitude Prep'],
      },
      {
        code: 'MOD 03',
        title: 'Interview & Admission Panel Preparation',
        durationWeeks: 8,
        topics: ['Alumni-Style Conversational Interviews', 'Academic Problem-Solving Interviews'],
      },
    ],
    learningApproach: [
      'Guided by admissions counsellors familiar with holistic US, UCAS UK, and Canadian rubrics.',
    ],
    leadFacultyId: 'vikram-kapoor',
    faqs: [
      {
        question: 'Does this include test coaching for SAT or IELTS?',
        answer:
          'This program focuses on overall academic readiness and university admissions; it pairs seamlessly with our Digital SAT and IELTS modules.',
      },
    ],
    popular: false,
    plateCode: 'INT-02',
  },
  {
    slug: 'standardised-test-prep',
    title: 'Standardised Test Preparation (ACT & AP Foundations)',
    shortTitle: 'ACT & AP Prep',
    category: 'International Entrance',
    subCategory: 'Global Standardised Testing',
    tagline: 'Structured coaching for ACT Science/Math/English and Advanced Placement (AP) credit exams.',
    shortDescription:
      'Targeted pacing strategies for ACT four-section endurance and subject-depth readiness for AP Calculus, Physics, and Economics.',
    overview:
      'Students seeking US college credit or preferring the ACT’s science-reasoning format benefit from dedicated pacing and conceptual instruction. Our faculty guide learners through AP Calculus AB/BC, AP Physics, AP Microeconomics/Macroeconomics, and full-length ACT simulations.',
    prepFormat: 'Live Online & Seminar Batches',
    modes: ['Live Online', 'Classroom'],
    durationSample: '10 to 16 Weeks (Sample Cycle)',
    cohortSizeSample: 'Max 12 Students per Cohort (Demo)',
    scheduleSample: '2–3 Sessions/Week + Diagnostic Tests',
    keyBenefits: [
      'ACT Science data-interpretation speed techniques',
      'AP Free-Response Question (FRQ) rubric grading and feedback',
      'Clear diagnostic comparison to choose between SAT and ACT',
    ],
    whoShouldEnrol: [
      'International school and CBSE/ISC students building rigorous STEM or Economics AP transcripts or taking the ACT.',
    ],
    curriculum: [
      {
        code: 'MOD 01',
        title: 'Diagnostic Calibration & Core Concepts',
        durationWeeks: 4,
        topics: ['SAT vs. ACT Baseline Assessment', 'Core Subject Framework Review'],
      },
      {
        code: 'MOD 02',
        title: 'ACT Section Timing & AP FRQ Mastery',
        durationWeeks: 6,
        topics: ['ACT Science Passage Triage', 'AP Rubric-Aligned Written Responses'],
      },
    ],
    learningApproach: [
      'Rubric-graded weekly free-response assignments with line-by-line examiner notes.',
    ],
    leadFacultyId: 'elena-brooks',
    faqs: [
      {
        question: 'Can you help us decide between SAT and ACT?',
        answer:
          'Yes, every student begins with a dual diagnostic comparison before committing to either exam.',
      },
    ],
    popular: false,
    plateCode: 'INT-03',
  },
  {
    slug: 'ielts-proficiency',
    title: 'IELTS Academic & General Training',
    shortTitle: 'IELTS Coaching',
    category: 'English Proficiency',
    subCategory: 'English Language Proficiency',
    tagline: 'Band 7.5–8.5 targeted coaching across Listening, Reading, Writing, and 1:1 Speaking simulations.',
    shortDescription:
      'Detailed essay band-descriptor feedback, live speaking mock interviews, and academic reading skimming mastery.',
    overview:
      'Whether applying for undergraduate/postgraduate degrees abroad or global skilled pathways, IELTS rewards structured coherence and precise lexical resource. Our certified trainers assess every Task 1 & Task 2 essay against official public band descriptors and conduct weekly recorded Speaking interviews.',
    prepFormat: 'Classroom & Live Online · 1:1 Speaking Labs',
    modes: ['Live Online', 'Classroom', 'Hybrid'],
    durationSample: '6 or 10 Weeks (Sample Batch Cycle)',
    cohortSizeSample: 'Max 12 Students per Studio (Demo)',
    scheduleSample: '4 Sessions/Week + Weekly 1:1 Speaking Mock',
    keyBenefits: [
      'Line-by-line evaluation of 16+ Writing Task 1 & Task 2 essays',
      'Individual 1:1 Speaking Part 1, 2 & 3 interviews with pronunciation & fluency feedback',
      'Reading True/False/Not Given and Matching Headings precision frameworks',
      'Computer-delivered and paper-based IELTS test familiarisation',
    ],
    whoShouldEnrol: [
      'Undergraduate and postgraduate applicants requiring Band 7.0+ for UK, Canada, Australia, or US universities.',
      'Professionals taking IELTS General Training for global relocation pathways.',
    ],
    curriculum: [
      {
        code: 'MOD 01',
        title: 'Listening & Academic Reading Mechanics',
        durationWeeks: 2,
        topics: ['Distractor Detection in Listening', 'Skimming, Scanning & Keyword Mapping', 'Inference & Heading Match Drills'],
      },
      {
        code: 'MOD 02',
        title: 'Writing Task 1 & Task 2 Architecture',
        durationWeeks: 3,
        topics: ['Data Trends, Maps & Process Diagrams (Academic)', 'Formal & Semi-Formal Letters (General)', 'Thesis Cohesion, Cohesive Devices & Complex Grammar'],
      },
      {
        code: 'MOD 03',
        title: 'Speaking Fluency & Full Mock Clinics',
        durationWeeks: 3,
        topics: ['Cue-Card Structuring in 60 Seconds', 'Abstract Discussion Depth in Part 3', '4 Full Timed IELTS Simulations'],
      },
    ],
    learningApproach: [
      'No memorised templates—trainers build natural academic phrasing tailored to your speaking cadence.',
      'Recorded speaking feedback highlights filler words, intonation, and lexical upgrades.',
    ],
    leadFacultyId: 'meera-deshmukh',
    faqs: [
      {
        question: 'Do you train for Computer-Delivered IELTS?',
        answer:
          'Yes, our practice portal mirrors the computer-delivered word counter, highlight tool, and sectional timing.',
      },
      {
        question: 'How many Writing tasks are evaluated?',
        answer:
          'Students receive individual written feedback on a minimum of 16 Task 1 and Task 2 submissions.',
      },
    ],
    popular: true,
    plateCode: 'ENG-01',
  },
  {
    slug: 'english-proficiency-suite',
    title: 'Other English Proficiency Examinations (TOEFL iBT & PTE Academic)',
    shortTitle: 'TOEFL iBT & PTE',
    category: 'English Proficiency',
    subCategory: 'English Language Proficiency',
    tagline: 'Integrated speaking-writing task mastery for TOEFL iBT and AI-scoring calibration for PTE Academic.',
    shortDescription:
      'Focused short-cycle programs tailored to TOEFL integrated academic lectures and PTE microphone/fluency scoring.',
    overview:
      'Different universities and visa jurisdictions prefer TOEFL iBT or PTE Academic. This module teaches note-taking synthesis for TOEFL’s integrated speaking and writing tasks alongside oral fluency, pitch, and repeat-sentence accuracy for PTE Academic.',
    prepFormat: 'Live Online & Lab Practice',
    modes: ['Live Online', 'Hybrid'],
    durationSample: '6 Weeks (Sample Cycle)',
    cohortSizeSample: 'Max 10 Students per Studio (Demo)',
    scheduleSample: '3 Sessions/Week + Lab Simulations',
    keyBenefits: [
      'Integrated academic note-taking frameworks for TOEFL Listening + Reading synthesis',
      'PTE Read-Aloud, Repeat Sentence, and Describe Image fluency calibration',
      'Timed microphone-readiness practice tests',
    ],
    whoShouldEnrol: [
      'Applicants targeting North American universities (TOEFL) or Australian/UK accelerated admissions (PTE Academic).',
    ],
    curriculum: [
      {
        code: 'MOD 01',
        title: 'Integrated Academic Comprehension',
        durationWeeks: 3,
        topics: ['Lecture Note-Taking & Summary Synthesis', 'Academic Discussion Writing Tasks'],
      },
      {
        code: 'MOD 02',
        title: 'Spoken Precision & Timed Simulations',
        durationWeeks: 3,
        topics: ['Pronunciation, Stress & Pacing Calibration', 'Full Mock Diagnostics'],
      },
    ],
    learningApproach: [
      'Individual diagnostic scoring on Day 1 to choose between IELTS, TOEFL, or PTE.',
    ],
    leadFacultyId: 'meera-deshmukh',
    faqs: [
      {
        question: 'Which test should I take: IELTS, TOEFL, or PTE?',
        answer:
          'Our trainers conduct a 30-minute diagnostic check and align your choice with your destination country and personal comfort with computer-based speaking.',
      },
    ],
    popular: false,
    plateCode: 'ENG-02',
  },
  {
    slug: 'university-application-guidance',
    title: 'University Application & Essay Guidance',
    shortTitle: 'Application Guidance',
    category: 'Study Abroad',
    subCategory: 'International Admissions',
    tagline: 'Authentic narrative development for Common App essays, UCAS Personal Statements, and graduate SOPs.',
    shortDescription:
      'Structured brainstorming, multi-draft editorial reviews, and deadline management for US, UK, Canadian, and Australian applications.',
    overview:
      'Admissions committees read thousands of technically qualified applications. We help students articulate an authentic intellectual voice—never using generic templates—across Common App personal essays, supplemental prompts, UCAS personal statements, and postgraduate Statements of Purpose.',
    prepFormat: '1:1 Editorial Mentorship',
    modes: ['Live Online', 'Classroom', 'Hybrid'],
    durationSample: '4 to 8 Months (Sample Admissions Cycle)',
    cohortSizeSample: '1:1 Dedicated Counsellor (Demo)',
    scheduleSample: 'Bi-Weekly Strategy & Editorial Reviews',
    keyBenefits: [
      'Deep narrative brainstorming to identify authentic academic themes',
      'Iterative line-by-line review of main essays, supplementals, and LOR briefs',
      'Complete Common App, UCAS, OUAC, and direct portal submission audits',
      'Scholarship essay and financial-aid documentation guidance',
    ],
    whoShouldEnrol: [
      'Grade XII students and final-year undergraduates preparing applications for Autumn/Spring international intakes.',
    ],
    curriculum: [
      {
        code: 'STAGE 01',
        title: 'Profile Discovery & University Shortlist',
        durationWeeks: 4,
        topics: ['Academic Audit & Fit Matrix', 'Balanced Reach, Target & Safe List'],
      },
      {
        code: 'STAGE 02',
        title: 'Essay Architecture & Iterative Drafting',
        durationWeeks: 10,
        topics: ['Personal Statement / Common App Core Story', 'University-Specific Why-Major Supplementals'],
      },
      {
        code: 'STAGE 03',
        title: 'Submission Audit & Offer Evaluation',
        durationWeeks: 6,
        topics: ['Portal Verification & Resume Polish', 'Scholarship & Offer Comparison'],
      },
    ],
    learningApproach: [
      'Strict academic integrity: counsellors mentor structure, clarity, and voice while every word remains authentically the student’s own.',
    ],
    leadFacultyId: 'vikram-kapoor',
    faqs: [
      {
        question: 'How many universities are covered in a standard guidance plan?',
        answer:
          'Students typically build a balanced portfolio of 8 to 12 universities across one or two destination countries.',
      },
    ],
    popular: false,
    plateCode: 'ABR-01',
  },
  {
    slug: 'study-abroad-entrance-prep',
    title: 'International Entrance & Profile Preparation',
    shortTitle: 'Abroad Entrance Prep',
    category: 'Study Abroad',
    subCategory: 'International Admissions',
    tagline: 'Coordinating Digital SAT, IELTS, and academic extracurriculars under a single coherent timeline.',
    shortDescription:
      'Unified schedule planning so testing milestones never collide with school exams or early-action application windows.',
    overview:
      'International applicants often struggle when test preparation and university applications run in disconnected silos. This coordinated track syncs SAT/IELTS readiness with summer academic projects, competitions, and early-action application calendars.',
    prepFormat: 'Integrated Mentorship + Test Labs',
    modes: ['Hybrid', 'Live Online'],
    durationSample: '9 to 15 Months (Sample Cycle)',
    cohortSizeSample: '1:1 Planning + Small Test Cohorts (Demo)',
    scheduleSample: 'Integrated Monthly Milestone Calendar',
    keyBenefits: [
      'Single master timeline covering school grades, SAT/IELTS, and applications',
      'Summer academic enrichment and subject project guidance',
      'Early Action (EA) and UCAS October/January deadline readiness',
    ],
    whoShouldEnrol: [
      'Class X and XI students planning 12–18 months ahead for international undergraduate admissions.',
    ],
    curriculum: [
      {
        code: 'STAGE 01',
        title: 'Baseline Testing & Academic Calendar',
        durationWeeks: 6,
        topics: ['SAT & English Proficiency Diagnostics', '18-Month Milestone Mapping'],
      },
      {
        code: 'STAGE 02',
        title: 'Test Execution & Subject Projects',
        durationWeeks: 20,
        topics: ['Targeted SAT / IELTS Completion', 'Guided Academic Portfolio Building'],
      },
    ],
    learningApproach: [
      'Monthly parent-student progress reviews to ensure stress-free deadline adherence.',
    ],
    leadFacultyId: 'ananya-sen',
    faqs: [
      {
        question: 'Are parents included in progress reviews?',
        answer:
          'Yes, structured parent briefings occur at every milestone to align finances, university choices, and testing timelines.',
      },
    ],
    popular: false,
    plateCode: 'ABR-02',
  },
  {
    slug: 'academic-counselling',
    title: 'Personalised Academic Counselling',
    shortTitle: 'Academic Counselling',
    category: 'Study Abroad',
    subCategory: 'Career & Stream Advisory',
    tagline: 'Objective guidance for stream selection, Indian vs. global pathways, and realistic degree mapping.',
    shortDescription:
      'One-on-one diagnostic sessions helping students and families compare career trajectories, curricula, and admissions realities.',
    overview:
      'Choosing between Indian competitive tracks and international degrees—or balancing both—requires clear, unbiased data. Our senior academic counsellors evaluate aptitude, academic transcripts, and family priorities to craft an actionable two-year education blueprint.',
    prepFormat: '1:1 Advisory Sessions (In-Person & Video)',
    modes: ['Classroom', 'Live Online'],
    durationSample: '2 to 4 Structured Sessions (Sample)',
    cohortSizeSample: '1:1 Student & Parent Advisory',
    scheduleSample: 'Flexible Weekday & Saturday Appointments',
    keyBenefits: [
      'Unbiased evaluation of Indian entrance tracks vs. study abroad pathways',
      'Subject combination review for CBSE, ISC, IB, and Cambridge A-Levels',
      'Scholarship and total cost-of-attendance planning frameworks',
    ],
    whoShouldEnrol: [
      'Class IX–XII students and parents seeking clarity before committing to intensive exam coaching or overseas applications.',
    ],
    curriculum: [
      {
        code: 'SESSION 01',
        title: 'Aptitude & Transcript Evaluation',
        durationWeeks: 1,
        topics: ['Academic Strengths Audit', 'Interest & Career Cluster Mapping'],
      },
      {
        code: 'SESSION 02',
        title: 'Pathway Blueprint & Exam Calendar',
        durationWeeks: 1,
        topics: ['Target Institution Benchmarks', 'Written Action Plan'],
      },
    ],
    learningApproach: [
      'Evidence-led advising grounded in official university entry criteria and curriculum fit.',
    ],
    leadFacultyId: 'ananya-sen',
    faqs: [
      {
        question: 'Can we book a single diagnostic counselling session first?',
        answer:
          'Yes. Use the Book Counselling button anywhere on this website to request an introductory advisory session.',
      },
    ],
    popular: false,
    plateCode: 'ABR-03',
  },
  {
    slug: 'international-admission-guidance',
    title: 'International Admission & Visa Guidance',
    shortTitle: 'Global Visa & Admits',
    category: 'Study Abroad',
    subCategory: 'Country-Specific Pathways',
    tagline: 'End-to-end admission processing, scholarship applications, and pre-departure visa preparation for USA, UK, Canada & Australia.',
    shortDescription:
      'Dedicated compliance checklists, financial documentation audits, and mock visa interviews after university offers arrive.',
    overview:
      'Receiving an offer letter is only half the journey. Our international admissions desk supports students from final offer comparison and deposit timelines through F-1, UK Student Route, Canadian Study Permit, and Australian Subclass 500 documentation and pre-departure orientation.',
    prepFormat: 'Dedicated Desk & 1:1 Visa Clinics',
    modes: ['Classroom', 'Live Online'],
    durationSample: 'Offer-to-Departure Cycle (Sample)',
    cohortSizeSample: '1:1 Dedicated Advisor',
    scheduleSample: 'Milestone-Driven Checklists',
    keyBenefits: [
      'Country-specific financial documentation and sponsorship verification guides',
      'Mock F-1 visa interviews and UK credibility interview prep',
      'Accommodation, health insurance, and pre-departure academic briefing',
    ],
    whoShouldEnrol: [
      'Students holding or awaiting conditional/unconditional offers from universities in the USA, UK, Canada, or Australia.',
    ],
    curriculum: [
      {
        code: 'PHASE 01',
        title: 'Offer Evaluation & Acceptance',
        durationWeeks: 3,
        topics: ['Tuition, Scholarship & Living Cost Comparison', 'CAS / I-20 / LOA Request Workflows'],
      },
      {
        code: 'PHASE 02',
        title: 'Visa Filing & Pre-Departure Orientation',
        durationWeeks: 5,
        topics: ['Document Audit & Mock Interviews', 'Academic Culture & Study Skills Readiness'],
      },
    ],
    learningApproach: [
      'Checklist-driven accuracy so critical embassy and university deadlines are never missed.',
    ],
    leadFacultyId: 'vikram-kapoor',
    faqs: [
      {
        question: 'Do you assist with scholarship and assistantship essays?',
        answer:
          'Yes, merit-scholarship applications and financial documentation reviews are integrated into the offer stage.',
      },
    ],
    popular: false,
    plateCode: 'ABR-04',
  },
];
