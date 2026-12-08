import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Globe, GraduationCap, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, SITE_CONFIG } from '@/src/config';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { useCounselling } from '@/src/components/Layout';
import { ImageFrame, MonogramPlate } from '@/src/components/EditorialPlate';
import { SectionHeading } from '@/src/components/SectionHeading';
import { ProgramCard } from '@/src/components/ProgramCard';
import { EnquiryForm } from '@/src/components/EnquiryForm';
import { PROGRAMS } from '@/src/data/programs';
import { FACULTY } from '@/src/data/faculty';
import { SAMPLE_EXAM_OUTCOMES, TRUST_INDICATORS } from '@/src/data/results';
import { SUCCESS_STORIES } from '@/src/data/stories';
import { BLOG_ARTICLES } from '@/src/data/blog';

const WHY_EDUVANT = [
  {
    code: '01',
    title: 'Small-Cohort Seminar Rigour',
    description:
      'Every classroom and live online cohort is capped so faculty inspect individual problem-solving steps rather than delivering anonymous mass lectures.',
  },
  {
    code: '02',
    title: 'Diagnostic Error-Log Pedagogy',
    description:
      'Weekly CBT, OMR, and adaptive digital mocks feed structured error notebooks, isolating conceptual gaps from timing traps.',
  },
  {
    code: '03',
    title: 'Dual Indian & Global Depth',
    description:
      'Dedicated subject chairs for JEE, NEET, and CUET work alongside Cambridge-certified IELTS trainers and US/UK/Canada admissions mentors.',
  },
  {
    code: '04',
    title: 'Ethical, Student-Authored Admissions',
    description:
      'Our study-abroad team mentors authentic essay storytelling, transparent shortlisting, and disciplined visa compliance—never generic templates.',
  },
];

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Baseline Diagnostic Audit',
    detail:
      'Every incoming scholar completes a calibrated subject and aptitude assessment to map foundational strengths before batch placement.',
  },
  {
    step: '02',
    title: 'First-Principles Concept Seminars',
    detail:
      'Faculty anchor each topic in core theory—NCERT precision for NEET/CUET, multi-concept derivations for JEE, and rhetoric logic for SAT/IELTS.',
  },
  {
    step: '03',
    title: 'Timed CBT, OMR & Adaptive Labs',
    detail:
      'Proctored exam simulations replicate official Bluebook, NTA CBT, and paper OMR environments with question-level pacing analytics.',
  },
  {
    step: '04',
    title: '1:1 Mentor Clinics & Parent Reviews',
    detail:
      'Bi-weekly office hours resolve lingering conceptual blocks while structured academic reports keep families aligned on milestones.',
  },
];

export function HomePage() {
  const { openCounselling } = useCounselling();

  usePageMeta({
    title: 'Eduvant Academy – Competitive Exam & Study Abroad Coaching',
    description:
      'Prepare for JEE, NEET, CUET, SAT, IELTS, and international university admissions with structured mentorship at Eduvant Academy.',
  });

  const popularPrograms = PROGRAMS.filter((p) => p.popular);
  const featuredFaculty = FACULTY.filter((f) => f.featuredOnHome);
  const featuredStories = SUCCESS_STORIES.filter((s) => s.featuredOnHome);
  const featuredArticles = BLOG_ARTICLES.filter((a) => a.featuredOnHome);

  return (
    <div>
      {/* 2. Hero Section */}
      <section className="border-b border-[#E4E0D8] bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                {SITE_CONFIG.tagline}
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#0F2342] [text-wrap:balance] sm:text-5xl lg:text-[3.5rem]">
                {SITE_CONFIG.heroHeadline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {SITE_CONFIG.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/programs"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0F2342] px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#18335E] whitespace-nowrap"
                >
                  <span>Explore Our Programs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => openCounselling()}
                  className="inline-flex items-center justify-center rounded-md border border-[#0F2342] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F2342] transition-colors hover:bg-[#F3F1EC] whitespace-nowrap"
                >
                  Book a Counselling Session
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#E4E0D8] pt-5 text-xs text-slate-600">
                <span>JEE Main &amp; Advanced</span>
                <span aria-hidden="true">·</span>
                <span>NEET UG</span>
                <span aria-hidden="true">·</span>
                <span>CUET</span>
                <span aria-hidden="true">·</span>
                <span>Digital SAT</span>
                <span aria-hidden="true">·</span>
                <span>IELTS</span>
                <span aria-hidden="true">·</span>
                <span>Global Admissions</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-lg border border-[#E4E0D8] bg-[#EAE6DD]">
                <img
                  src={SITE_CONFIG.images.heroLibrary}
                  alt="Students collaborating with an academic mentor inside the modern sunlit library at Eduvant Academy"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[300px] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3. Trust Indicators (4-column KPI strip below hero split) */}
          <div className="mt-12 border-t border-[#E4E0D8] pt-8">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">
                Illustrative Institutional Benchmarks (Sample Demo Figures)
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_INDICATORS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-[#E4E0D8] bg-white p-5"
                >
                  <p className="font-display text-3xl font-semibold text-[#0F2342] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#9A742B]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{metric.context}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Popular Examination Programs */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Flagship Tracks"
            title="Popular Examination Programs"
            subtitle="Structured academic cohorts designed around small-group conceptual teaching, timed mock testing, and individual mentor feedback."
            action={
              <Link
                to="/programs"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] hover:text-[#9A742B] whitespace-nowrap"
              >
                <span>View All 13 Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {popularPrograms.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Indian Competitive Exam Preparation */}
      <section className="border-y border-[#E4E0D8] bg-[#FAF9F6] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <ImageFrame
                src={SITE_CONFIG.images.indianClassroom}
                alt="Indian competitive examination classroom session for JEE, NEET, and CUET preparation"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="h-full"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                Indian Entrance Excellence
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F2342] [text-wrap:balance] sm:text-4xl">
                Focused Preparation for India’s Toughest Competitive Entrances
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                From engineering and medical national exams to central university and autonomous entrances, our Indian tracks align NCERT clarity with high-speed objective test discipline.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  {
                    title: 'JEE Main & Advanced',
                    desc: 'Multi-concept problem solving in Physics, Chemistry & Mathematics with weekly CBT analytics.',
                    to: '/programs/jee-main-advanced',
                  },
                  {
                    title: 'NEET UG Medical Track',
                    desc: 'Line-by-line NCERT Biology command paired with specialised Physics numerical labs.',
                    to: '/programs/neet-ug',
                  },
                  {
                    title: 'CUET (UG) & National Entrances',
                    desc: 'Domain subject mastery, English comprehension, and General Test reasoning alongside Class XII Boards.',
                    to: '/programs/cuet-ug',
                  },
                ].map((item) => (
                  <Link
                    key={item.title}
                    to={item.to}
                    className="group flex items-start justify-between gap-4 rounded-lg border border-[#E4E0D8] bg-white p-4 transition-colors hover:border-[#B68D40]"
                  >
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#0F2342] group-hover:text-[#9A742B]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#0F2342] transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. International Examination Preparation */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                Global Standardised &amp; Language Testing
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F2342] [text-wrap:balance] sm:text-4xl">
                International Entrance &amp; English Proficiency Mastery
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Interactive seminar instruction tailored to adaptive digital exams, analytical writing, and confident spoken fluency for global university benchmarks.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-5">
                  <BookOpen className="h-5 w-5 text-[#9A742B]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0F2342]">
                    Digital SAT &amp; ACT
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Adaptive Bluebook simulators, Desmos graphing clinics, and evidence-based reading strategy.
                  </p>
                  <Link
                    to="/programs/digital-sat"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2342] hover:text-[#9A742B]"
                  >
                    <span>Explore SAT Track</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-5">
                  <GraduationCap className="h-5 w-5 text-[#9A742B]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0F2342]">
                    IELTS, TOEFL &amp; PTE
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Weekly 1:1 Speaking mock panels and line-by-line Academic Writing band evaluations.
                  </p>
                  <Link
                    to="/programs/ielts-proficiency"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2342] hover:text-[#9A742B]"
                  >
                    <span>Explore IELTS Track</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageFrame
                src={SITE_CONFIG.images.facultySeminar}
                alt="Professor leading a small-group international test preparation seminar at Eduvant Academy"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Study Abroad Guidance */}
      <section className="border-y border-[#E4E0D8] bg-[#F3F1EC] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <ImageFrame
                src={SITE_CONFIG.images.studyAbroadCampus}
                alt="University students walking across an international campus quad"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="h-full"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                Global University Admissions
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F2342] [text-wrap:balance] sm:text-4xl">
                Guided Pathways to Top Universities in the USA, UK, Canada &amp; Australia
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                Beyond test scores, selective global admissions demand coherent academic storytelling, realistic university shortlists, and punctual visa preparation.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {['USA', 'UK', 'Canada', 'Australia'].map((country) => (
                  <div
                    key={country}
                    className="rounded-md border border-[#DFDBD0] bg-white px-4 py-3 text-center"
                  >
                    <Globe className="mx-auto h-4 w-4 text-[#9A742B]" aria-hidden="true" />
                    <p className="mt-1.5 text-sm font-semibold text-[#0F2342]">{country}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/study-abroad"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0F2342] px-5 py-3 text-sm font-semibold text-white hover:bg-[#18335E] whitespace-nowrap"
                >
                  <span>Explore Study Abroad Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => openCounselling('Academic Counselling')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#0F2342] bg-white px-5 py-3 text-sm font-semibold text-[#0F2342] hover:bg-[#FAF9F6] whitespace-nowrap"
                >
                  <span>Request Country Advisory</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Why Choose Eduvant Academy */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Institutional Standards"
            title="Why Scholars & Families Trust Eduvant Academy"
            subtitle="Built on transparent advising, disciplined batch caps, and measurable weekly feedback rather than mass-coaching volume."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WHY_EDUVANT.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-6"
              >
                <span className="font-mono text-xs font-medium text-[#9A742B]">
                  {pillar.code}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#0F2342]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Teaching Methodology */}
      <section className="bg-[#0F2342] py-16 text-[#FAF9F6] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Academic Pedagogy"
            title="Our Four-Stage Teaching Methodology"
            subtitle="A repeatable cycle connecting classroom clarity with independent exam execution."
            dark
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[#24416E] bg-[#142B4F] p-6"
              >
                <span className="font-mono text-sm font-medium text-[#E6CFA0]">
                  Stage {item.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Faculty Showcase */}
      <section className="bg-[#FAF9F6] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Academic Leadership"
            title="Learn from Subject Chairs & Admissions Mentors"
            subtitle="Dedicated educators combining research depth, national exam expertise, and international admissions fluency."
            action={
              <Link
                to="/faculty"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] hover:text-[#9A742B] whitespace-nowrap"
              >
                <span>Meet Full Faculty</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredFaculty.map((member) => (
              <article
                key={member.id}
                className="flex flex-col rounded-lg border border-[#E4E0D8] bg-white p-5"
              >
                <MonogramPlate
                  initials={member.initials}
                  subtitle={`${member.experienceYears} Years Experience`}
                  accent="navy"
                />
                <h3 className="mt-4 font-display text-xl font-semibold text-[#0F2342]">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#9A742B]">{member.role}</p>
                <p className="mt-2 text-xs text-slate-500">{member.credentials}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {member.specialisation}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Student Success Stories */}
      <section className="border-t border-[#E4E0D8] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Illustrative Student Voices (Demo)"
            title="Student Success Stories"
            subtitle="Sample journeys showing how diagnostic mentoring translates into calm exam performance and global offers."
            action={
              <Link
                to="/success-stories"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] hover:text-[#9A742B] whitespace-nowrap"
              >
                <span>View All Stories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {featuredStories.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-6"
              >
                <div>
                  <p className="text-xs font-medium text-[#9A742B]">
                    {story.track} · Sample Profile
                  </p>
                  <p className="mt-2 text-xs font-semibold text-[#0F2342]">
                    {story.outcomeHeadline}
                  </p>
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{story.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-[#E4E0D8] pt-4">
                  <p className="font-display text-base font-semibold text-[#0F2342]">
                    {story.studentName}
                  </p>
                  <p className="text-xs text-slate-500">{story.programTaken}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Results & Achievements */}
      <section className="border-y border-[#E4E0D8] bg-[#FAF9F6] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Illustrative Cohort Outcomes (Demo Data)"
            title="Results & Academic Milestones"
            subtitle="Sample student progressions across Indian competitive examinations and global admissions. All figures shown are illustrative prototype examples."
            action={
              <Link
                to="/results"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] hover:text-[#9A742B] whitespace-nowrap"
              >
                <span>Full Results Showcase</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-8 overflow-x-auto rounded-lg border border-[#E4E0D8] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#E4E0D8] bg-[#F3F1EC] text-xs font-semibold tracking-wider text-[#0F2342] uppercase">
                <tr>
                  <th className="px-6 py-3.5">Student (Sample)</th>
                  <th className="px-6 py-3.5">Examination</th>
                  <th className="px-6 py-3.5">Illustrative Score / Rank</th>
                  <th className="px-6 py-3.5">Target Progression</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EDE6]">
                {SAMPLE_EXAM_OUTCOMES.slice(0, 5).map((row) => (
                  <tr key={row.id} className="hover:bg-[#FAF9F6]">
                    <td className="px-6 py-4 font-medium text-[#0F2342]">
                      {row.studentName}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{row.exam}</td>
                    <td className="px-6 py-4 font-mono font-medium text-[#9A742B] tabular-nums">
                      {row.sampleScoreOrRank}
                    </td>
                    <td className="px-6 py-4 text-slate-700">{row.progression}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 13. Educational Resources */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Academic Insights"
            title="Latest Educational Resources"
            subtitle="Practical preparation blueprints, IELTS writing guides, and study-abroad strategy essays authored by Eduvant faculty."
            action={
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] hover:text-[#9A742B] whitespace-nowrap"
              >
                <span>Browse All Articles</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-6 transition-colors hover:border-[#B68D40]"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-[#9A742B]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#0F2342]">
                    <Link
                      to={`/blog/${article.slug}`}
                      className="hover:underline hover:decoration-[#B68D40] underline-offset-4"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E4E0D8] pt-4 text-xs text-slate-500">
                  <span>{article.author}</span>
                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#0F2342] group-hover:text-[#9A742B]"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Admission Enquiry CTA */}
      <section className="border-t border-[#E4E0D8] bg-[#F3F1EC] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 rounded-lg border border-[#E4E0D8] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                  Admissions &amp; Advisory
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F2342] [text-wrap:balance]">
                  Begin Your Structured Preparation Plan
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Submit an admission enquiry or request a 1:1 academic counselling consultation for upcoming cohorts in JEE, NEET, CUET, Digital SAT, IELTS, or Study Abroad.
                </p>

                <div className="mt-6 space-y-3 border-t border-[#E4E0D8] pt-6 text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B]" aria-hidden="true" />
                    <span>Diagnostic baseline review &amp; personalised batch recommendation</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B]" aria-hidden="true" />
                    <span>Direct parent-student syllabus and timeline briefing</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-md bg-[#FAF9F6] p-4 text-xs text-slate-600">
                Prefer instant messaging?{' '}
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0F2342] underline decoration-[#B68D40] underline-offset-4"
                >
                  Connect with Admissions on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm mode="admission" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
