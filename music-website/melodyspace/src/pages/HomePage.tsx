import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Play,
  Star,
} from 'lucide-react';
import { APP_CONFIG } from '@/src/config';
import { useApp } from '@/src/context/AppContext';
import { INSTRUMENT_CATEGORIES, TESTIMONIALS } from '@/src/data/mockData';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { CourseCard } from '@/src/components/CourseCard';
import { SafeImage } from '@/src/components/SafeImage';

const INSTRUMENT_DESCRIPTIONS: Record<string, string> = {
  Piano: 'Classical touch, contemporary voicings, and expressive phrasing.',
  Guitar: 'Acoustic fingerstyle, fretboard fluency, and live rhythm.',
  Violin: 'Ergonomic bowing mechanics, pure intonation, and vibrato.',
  Drums: 'Internal pocket, dynamic ghost notes, and studio coordination.',
  'Vocal Training': 'Healthy breath support, resonance, and seamless register bridges.',
  'Music Theory': 'Functional harmony, chord progressions, and ear training.',
  'Music Production': 'Acoustic capture, DAW arrangement, mixing, and mastering.',
};

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose your instrument & learning path',
    description:
      'Browse conservatory-structured courses curated by performing artists across seven disciplines, from day-one fundamentals to advanced repertoire.',
  },
  {
    step: '02',
    title: 'Practice with interactive studio tools',
    description:
      'Follow multi-angle video lessons, annotate scores, and refine chords, intervals, and tempo inside the built-in Practice Room.',
  },
  {
    step: '03',
    title: 'Join live classes & earn feedback',
    description:
      'Reserve seats in small-group live studio sessions, submit recordings for personalized instructor notes, and earn verified certificates.',
  },
];

export function HomePage() {
  const { courses, users, showToast } = useApp();
  const navigate = useNavigate();
  const [annualBilling, setAnnualBilling] = useState(true);

  const publishedCourses = courses.filter((c) => c.status === 'published');
  const featuredCourses = publishedCourses.filter((c) => c.featured).slice(0, 4);
  const instructors = users.filter((u) => u.role === 'teacher').slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#202722]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section — Balanced 2-column editorial split */}
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6 lg:pr-6">
              <p className="text-sm font-medium text-[#C47B50]">
                {APP_CONFIG.tagline}
              </p>
              <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#102D26] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {APP_CONFIG.heroHeadline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#555E58] sm:text-lg">
                {APP_CONFIG.heroSubheading}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#102D26] px-6 py-3 text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#1A4238] whitespace-nowrap"
                >
                  Explore Courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/auth?mode=signup&role=teacher"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#102D26] bg-transparent px-6 py-3 text-sm font-medium text-[#102D26] transition-colors hover:bg-[#DCE7DD]/60 whitespace-nowrap"
                >
                  Become a Teacher
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E5E0D6] pt-6 text-xs text-[#555E58]">
                <span>Conservatory-trained faculty</span>
                <span aria-hidden="true">·</span>
                <span>Live small-group studio classes</span>
                <span aria-hidden="true">·</span>
                <span>Built-in Web Audio practice room</span>
              </div>
            </div>

            {/* Hero Editorial Photograph */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#E5E0D6] bg-[#102D26]">
                <SafeImage
                  src={APP_CONFIG.images.heroPiano}
                  alt="Music instructor guiding a piano student at an acoustic grand piano"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1E19]/85 via-[#0A1E19]/40 to-transparent p-6 text-[#F8F5EF]">
                  <p className="text-xs text-[#DCE7DD]/90">Featured Studio Discipline</p>
                  <div className="mt-1 flex items-center justify-between gap-4">
                    <p className="font-serif text-lg font-medium">
                      Expressive Piano Foundations with Elena Rostova
                    </p>
                    <Link
                      to="/courses/course-piano-expressive"
                      aria-label="Preview Expressive Piano Foundations"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C47B50] text-[#F8F5EF] hover:bg-[#A86239] transition-colors"
                    >
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column quantitative proof strip below hero split */}
          <div className="mt-10 grid grid-cols-2 gap-6 rounded-2xl border border-[#E5E0D6] bg-white px-6 py-6 sm:grid-cols-4 lg:px-8">
            <div>
              <p className="font-serif text-2xl font-medium text-[#102D26] sm:text-3xl tabular-nums">
                18,400+
              </p>
              <p className="mt-1 text-xs text-[#555E58]">Active students worldwide</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-medium text-[#102D26] sm:text-3xl tabular-nums">
                120+
              </p>
              <p className="mt-1 text-xs text-[#555E58]">Performing artist faculty</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-medium text-[#102D26] sm:text-3xl tabular-nums">
                4.9 / 5
              </p>
              <p className="mt-1 text-xs text-[#555E58]">Average course rating (2,400 reviews)</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-medium text-[#102D26] sm:text-3xl tabular-nums">
                94%
              </p>
              <p className="mt-1 text-xs text-[#555E58]">6-month student practice retention</p>
            </div>
          </div>
        </section>

        {/* Featured Courses Section */}
        <section className="border-t border-[#E5E0D6] bg-white/60 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-[#C47B50]">Curated Curriculum</p>
                <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#102D26] sm:text-4xl">
                  Featured Music Courses
                </h2>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102D26] hover:text-[#C47B50] transition-colors whitespace-nowrap"
              >
                View all {publishedCourses.length} courses
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} compact />
              ))}
            </div>
          </div>
        </section>

        {/* Popular Instruments & Online Mentorship Split */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm font-medium text-[#C47B50]">Seven Core Disciplines</p>
              <h2 className="font-serif text-3xl font-medium text-[#102D26] sm:text-4xl">
                Learn any instrument with structured guidance.
              </h2>
              <p className="text-sm leading-relaxed text-[#555E58]">
                Every instrument studio pairs multi-camera repertoire lessons with live weekly feedback, downloadable scores, and guided ear training.
              </p>

              <div className="overflow-hidden rounded-2xl border border-[#E5E0D6] bg-[#102D26]">
                <SafeImage
                  src={APP_CONFIG.images.onlineGuitar}
                  alt="Student practicing acoustic guitar in a live online session with a teacher"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="bg-[#102D26] px-5 py-4 text-[#F8F5EF]">
                  <p className="font-serif text-base font-medium">
                    Live 1-on-1 & Small-Group Acoustic Feedback
                  </p>
                  <p className="mt-1 text-xs text-[#DCE7DD]/80">
                    Connect from home with real-time hand-position and phrasing critiques.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {INSTRUMENT_CATEGORIES.map((instrument) => {
                  const count = publishedCourses.filter((c) => c.category === instrument).length;
                  return (
                    <button
                      key={instrument}
                      type="button"
                      onClick={() => navigate(`/courses?category=${encodeURIComponent(instrument)}`)}
                      className="group flex flex-col justify-between rounded-xl border border-[#E5E0D6] bg-white p-5 text-left transition-colors hover:border-[#102D26]"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-lg font-medium text-[#102D26] group-hover:text-[#C47B50] transition-colors">
                          {instrument}
                        </h3>
                        <span className="font-mono text-xs text-[#555E58] tabular-nums">
                          {count} {count === 1 ? 'course' : 'courses'}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#555E58]">
                        {INSTRUMENT_DESCRIPTIONS[instrument]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* How MelodySpace Works */}
        <section className="bg-[#102D26] py-16 text-[#F8F5EF] lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#C47B50]">The Studio Method</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#F8F5EF] sm:text-4xl">
                Designed for steady, musical progress every week.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {HOW_IT_WORKS.map((item) => (
                <div
                  key={item.step}
                  className="border-t border-[#DCE7DD]/25 pt-6"
                >
                  <p className="font-mono text-sm font-medium text-[#C47B50] tabular-nums">
                    {item.step}.
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-medium text-[#F8F5EF]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#DCE7DD]/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Professional Teachers */}
        <section id="instructors" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#C47B50]">Faculty</p>
              <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#102D26] sm:text-4xl">
                Learn from Performing Musicians
              </h2>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102D26] hover:text-[#C47B50] transition-colors"
            >
              Explore faculty courses
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {instructors.map((teacher) => (
              <div
                key={teacher.id}
                className="flex flex-col rounded-xl border border-[#E5E0D6] bg-white p-5"
              >
                <div className="flex items-center gap-3.5">
                  <SafeImage
                    src={teacher.avatar}
                    alt={teacher.name}
                    className="h-14 w-14 rounded-full object-cover border border-[#E5E0D6]"
                  />
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-medium text-[#102D26] truncate">
                      {teacher.name}
                    </h3>
                    <p className="text-xs text-[#C47B50] font-medium">
                      {teacher.instrumentFocus}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs font-medium text-[#202722]">{teacher.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#555E58] flex-1">
                  {teacher.bio}
                </p>
                <div className="mt-4 border-t border-[#EFEAE0] pt-3 text-xs text-[#555E58]">
                  {teacher.location}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Student Testimonials — Adjacent proof */}
        <section className="border-y border-[#E5E0D6] bg-[#DCE7DD]/35 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#C47B50]">Student Stories</p>
              <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#102D26] sm:text-4xl">
                Real milestones from our studio community
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-[#D8E2D9] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-[#C47B50] mb-4" aria-label="5 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#202722]">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="mt-6 border-t border-[#EFEAE0] pt-4">
                    <p className="font-serif text-base font-medium text-[#102D26]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#555E58]">
                      {item.role} · {item.instrument}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Membership Pricing Section */}
        <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#C47B50]">Membership</p>
              <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#102D26] sm:text-4xl">
                Transparent plans for every stage of learning
              </h2>
            </div>

            <div
              role="group"
              aria-label="Billing interval"
              className="inline-flex items-center rounded-lg border border-[#E5E0D6] bg-white p-1"
            >
              <button
                type="button"
                onClick={() => setAnnualBilling(false)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  !annualBilling
                    ? 'bg-[#102D26] text-[#F8F5EF]'
                    : 'text-[#555E58] hover:text-[#202722]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnualBilling(true)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  annualBilling
                    ? 'bg-[#102D26] text-[#F8F5EF]'
                    : 'text-[#555E58] hover:text-[#202722]'
                }`}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {APP_CONFIG.pricingPlans.map((plan) => {
              const price = annualBilling ? plan.annualPrice : plan.monthlyPrice;
              return (
                <div
                  key={plan.id}
                  className={`flex flex-col rounded-2xl border p-7 ${
                    plan.highlighted
                      ? 'border-[#102D26] bg-[#102D26] text-[#F8F5EF]'
                      : 'border-[#E5E0D6] bg-white text-[#202722]'
                  }`}
                >
                  <p
                    className={`text-xs font-medium ${
                      plan.highlighted ? 'text-[#C47B50]' : 'text-[#C47B50]'
                    }`}
                  >
                    {plan.audience}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium">
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      plan.highlighted ? 'text-[#DCE7DD]/80' : 'text-[#555E58]'
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-y border-current/15 py-5">
                    <span className="font-mono text-4xl font-semibold tabular-nums">
                      ${price}
                    </span>
                    <span
                      className={`text-xs ${
                        plan.highlighted ? 'text-[#DCE7DD]/75' : 'text-[#555E58]'
                      }`}
                    >
                      / month {annualBilling ? 'billed annually' : 'billed monthly'}
                    </span>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3 text-sm">
                    {plan.limits.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.highlighted ? 'text-[#C47B50]' : 'text-[#102D26]'
                          }`}
                        />
                        <span
                          className={
                            plan.highlighted ? 'text-[#F8F5EF]/90' : 'text-[#202722]/90'
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => {
                      showToast(`Selected ${plan.name} (${annualBilling ? 'Annual' : 'Monthly'}) — continuing to studio`);
                      navigate('/dashboard/student');
                    }}
                    className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      plan.highlighted
                        ? 'bg-[#C47B50] text-[#F8F5EF] hover:bg-[#A86239]'
                        : 'bg-[#102D26] text-[#F8F5EF] hover:bg-[#1A4238]'
                    }`}
                  >
                    Start 14-Day Free Trial
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
