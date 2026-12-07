import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Download,
  LayoutDashboard,
  Music,
  Play,
  Search,
  User,
  Video,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '@/src/context/AppContext';
import { INSTRUMENT_CATEGORIES, WEEKLY_ACTIVITY_DATA } from '@/src/data/mockData';
import type { InstrumentCategory, LiveSession } from '@/src/types';
import { DashboardShell, type SidebarSectionItem } from '@/src/components/DashboardShell';
import { HorizontalTabs } from '@/src/components/HorizontalTabs';
import { CourseCard } from '@/src/components/CourseCard';
import { SafeImage } from '@/src/components/SafeImage';
import { LiveSessionModal } from '@/src/components/LiveSessionModal';
import { MessagingPanel } from '@/src/components/MessagingPanel';
import { VirtualPiano } from '@/src/components/practice/VirtualPiano';
import { ChordLibrary } from '@/src/components/practice/ChordLibrary';
import { TheoryExercises } from '@/src/components/practice/TheoryExercises';
import { PracticeTimer } from '@/src/components/practice/PracticeTimer';

const STUDENT_SECTIONS: SidebarSectionItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'learning', label: 'Learning', icon: BookOpen },
  { id: 'practice', label: 'Practice Room', icon: Music },
  { id: 'progress', label: 'Progress & Awards', icon: Award },
  { id: 'account', label: 'Account', icon: User },
];

export function StudentDashboard() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    currentUser,
    courses,
    enrollments,
    savedCourseIds,
    liveSessions,
    practiceLogs,
    bookLiveSession,
    updateCurrentUserProfile,
    showToast,
  } = useApp();

  const [activeSection, setActiveSection] = useState<string>(
    searchParams.get('section') || 'overview'
  );
  const [learningTab, setLearningTab] = useState('my-courses');
  const [practiceTab, setPracticeTab] = useState('piano');
  const [progressTab, setProgressTab] = useState('analytics');
  const [accountTab, setAccountTab] = useState('messages');
  const [browseQuery, setBrowseQuery] = useState('');
  const [activeLiveModal, setActiveLiveModal] = useState<LiveSession | null>(null);

  // Editable profile state
  const [profileName, setProfileName] = useState(currentUser.name);
  const [profileLocation, setProfileLocation] = useState(currentUser.location);
  const [profileBio, setProfileBio] = useState(currentUser.bio);
  const [profileInstrument, setProfileInstrument] = useState<InstrumentCategory>(
    currentUser.instrumentFocus
  );
  const [reminderEmail, setReminderEmail] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);

  useEffect(() => {
    const paramSec = searchParams.get('section');
    if (paramSec && STUDENT_SECTIONS.some((s) => s.id === paramSec)) {
      setActiveSection(paramSec);
    }
  }, [searchParams]);

  useEffect(() => {
    setProfileName(currentUser.name);
    setProfileLocation(currentUser.location);
    setProfileBio(currentUser.bio);
    setProfileInstrument(currentUser.instrumentFocus);
  }, [currentUser]);

  const myEnrollments = useMemo(
    () => enrollments.filter((e) => e.studentId === currentUser.id),
    [enrollments, currentUser.id]
  );

  const enrolledCourses = useMemo(
    () =>
      myEnrollments
        .map((enr) => {
          const course = courses.find((c) => c.id === enr.courseId);
          if (!course) return null;
          const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
          const pct =
            totalLessons > 0
              ? Math.round((enr.completedLessonIds.length / totalLessons) * 100)
              : 0;
          return { course, enrollment: enr, totalLessons, progressPct: pct };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null),
    [myEnrollments, courses]
  );

  const publishedCourses = courses.filter((c) => c.status === 'published');
  const savedCourses = publishedCourses.filter((c) => savedCourseIds.includes(c.id));
  const recommendedCourses = publishedCourses
    .filter((c) => !myEnrollments.some((e) => e.courseId === c.id))
    .slice(0, 3);

  const totalCompletedLessons = enrolledCourses.reduce(
    (sum, item) => sum + item.enrollment.completedLessonIds.length,
    0
  );
  const weeklyMinutes =
    WEEKLY_ACTIVITY_DATA.reduce((s, d) => s + d.minutes, 0) +
    practiceLogs.slice(0, 1).reduce((s, l) => s + l.durationMinutes, 0);

  const certificatesEarned = enrolledCourses.filter((e) => e.progressPct >= 50);

  const sectionTitleMap: Record<string, { title: string; subtitle: string }> = {
    overview: {
      title: `Welcome back, ${currentUser.name.split(' ')[0]}`,
      subtitle: `${currentUser.streakDays || 12}-day practice streak · Next live studio session coming up this week.`,
    },
    learning: {
      title: 'Learning Studio',
      subtitle: 'Continue enrolled courses, explore the catalogue, and reserve live studio classes.',
    },
    practice: {
      title: 'Interactive Practice Room',
      subtitle: 'Playable Web Audio piano, chord reference diagrams, ear training, and focused practice timer.',
    },
    progress: {
      title: 'Progress & Certificates',
      subtitle: 'Track your weekly study rhythm, earned achievements, and verified course certificates.',
    },
    account: {
      title: 'Messages & Account',
      subtitle: 'Direct instructor correspondence, profile details, and practice reminders.',
    },
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUserProfile({
      name: profileName,
      location: profileLocation,
      bio: profileBio,
      instrumentFocus: profileInstrument,
    });
  };

  return (
    <DashboardShell
      roleLabel="Student Workspace"
      sections={STUDENT_SECTIONS}
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      pageTitle={sectionTitleMap[activeSection].title}
      pageSubtitle={sectionTitleMap[activeSection].subtitle}
      headerAction={
        <button
          type="button"
          onClick={() => setActiveSection('practice')}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#102D26] px-3.5 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238] whitespace-nowrap"
        >
          <Music className="h-3.5 w-3.5 text-[#C47B50]" />
          Open Practice Room
        </button>
      }
    >
      {/* SECTION 1: OVERVIEW */}
      {activeSection === 'overview' && (
        <div className="space-y-8">
          {/* 4 Primary KPI Cards */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Enrolled Courses</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                {enrolledCourses.length}
              </p>
              <p className="mt-1 text-xs text-[#555E58]">{totalCompletedLessons} lessons completed</p>
            </div>
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Practice Streak</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#C47B50] tabular-nums">
                {currentUser.streakDays || 12} days
              </p>
              <p className="mt-1 text-xs text-[#555E58]">Daily target: {currentUser.dailyGoalMinutes || 30} min</p>
            </div>
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Weekly Practice</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                {weeklyMinutes} min
              </p>
              <p className="mt-1 text-xs text-[#555E58]">+18% vs last week</p>
            </div>
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Certificates</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                {certificatesEarned.length}
              </p>
              <p className="mt-1 text-xs text-[#555E58]">Ready in Progress tab</p>
            </div>
          </div>

          {/* Core Chart + Upcoming Live Class Split */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-6 lg:col-span-7">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-serif text-lg font-medium text-[#102D26]">
                    Weekly Learning Activity
                  </h2>
                  <p className="text-xs text-[#555E58]">Minutes practiced across instruments</p>
                </div>
                <span className="font-mono text-xs text-[#555E58] tabular-nums">Last 7 days</span>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={WEEKLY_ACTIVITY_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EFEAE0" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#555E58' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#555E58' }} axisLine={false} tickLine={false} width={32} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#102D26',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#F8F5EF',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="minutes" fill="#102D26" radius={[6, 6, 0, 0]} name="Minutes" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0D6] bg-white p-6 lg:col-span-5 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-lg font-medium text-[#102D26]">
                  Upcoming Live Classes
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setActiveSection('learning');
                    setLearningTab('live');
                  }}
                  className="text-xs font-medium text-[#C47B50] hover:underline"
                >
                  All sessions
                </button>
              </div>

              <div className="space-y-3 flex-1">
                {liveSessions.slice(0, 2).map((session) => {
                  const booked = session.bookedByStudentIds.includes(currentUser.id);
                  return (
                    <div
                      key={session.id}
                      className="rounded-lg border border-[#EFEAE0] bg-[#F8F5EF]/60 p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#102D26] leading-snug">
                            {session.title}
                          </p>
                          <p className="text-xs text-[#555E58] mt-0.5">
                            {session.instructorName} · {session.date} · {session.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="font-mono text-xs text-[#555E58] tabular-nums">
                          {session.seatsBooked}/{session.seatsTotal} seats
                        </span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => bookLiveSession(session.id)}
                            className="rounded-md border border-[#D8D1C5] bg-white px-2.5 py-1 text-xs font-medium text-[#202722] hover:border-[#102D26]"
                          >
                            {booked ? 'Reserved' : 'Reserve Seat'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveLiveModal(session)}
                            className="inline-flex items-center gap-1 rounded-md bg-[#102D26] px-2.5 py-1 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
                          >
                            <Video className="h-3 w-3" />
                            Join
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Current Enrolled Courses */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl font-medium text-[#102D26]">
                Continue Learning
              </h2>
              <button
                type="button"
                onClick={() => {
                  setActiveSection('learning');
                  setLearningTab('my-courses');
                }}
                className="text-xs font-medium text-[#C47B50] hover:underline"
              >
                View all enrolled
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {enrolledCourses.map(({ course, enrollment, totalLessons, progressPct }) => (
                <div
                  key={course.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#E5E0D6] bg-white"
                >
                  <div className="aspect-[16/9] w-full bg-[#102D26]">
                    <SafeImage
                      src={course.thumbnail}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs text-[#555E58]">
                      <span className="text-[#C47B50] font-medium">{course.category}</span> · Last active {enrollment.lastAccessedAt}
                    </p>
                    <h3 className="mt-1.5 font-serif text-base font-medium text-[#102D26] line-clamp-2">
                      {course.title}
                    </h3>
                    <div className="mt-4 space-y-1.5">
                      <div className="flex justify-between text-xs text-[#555E58] tabular-nums">
                        <span>
                          {enrollment.completedLessonIds.length}/{totalLessons} lessons
                        </span>
                        <span className="font-semibold text-[#102D26]">{progressPct}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                        <div
                          className="h-full rounded-full bg-[#102D26]"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate(`/learn/${course.id}`)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#102D26] px-4 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Resume Lesson
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Next Courses */}
          {recommendedCourses.length > 0 && (
            <div>
              <h2 className="font-serif text-xl font-medium text-[#102D26] mb-4">
                Recommended for Your Path
              </h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {recommendedCourses.map((c) => (
                  <CourseCard key={c.id} course={c} compact />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: LEARNING (Horizontal Tabs: My Courses | Browse | Live Classes | Saved) */}
      {activeSection === 'learning' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'my-courses', label: 'My Courses', count: enrolledCourses.length },
              { id: 'browse', label: 'Browse Courses', count: publishedCourses.length },
              { id: 'live', label: 'Live Classes', count: liveSessions.length },
              { id: 'saved', label: 'Saved Courses', count: savedCourses.length },
            ]}
            activeTab={learningTab}
            onChange={setLearningTab}
          />

          {learningTab === 'my-courses' && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {enrolledCourses.map(({ course, enrollment, totalLessons, progressPct }) => (
                <div key={course.id} className="rounded-xl border border-[#E5E0D6] bg-white overflow-hidden flex flex-col">
                  <SafeImage src={course.thumbnail} alt={course.title} className="aspect-[16/9] w-full object-cover" />
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs text-[#C47B50] font-medium">{course.category} · {course.level}</p>
                    <h3 className="mt-1 font-serif text-lg font-medium text-[#102D26]">{course.title}</h3>
                    <p className="mt-1 text-xs text-[#555E58]">{course.instructorName}</p>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-[#555E58] mb-1 tabular-nums">
                        <span>{enrollment.completedLessonIds.length} of {totalLessons} lessons</span>
                        <span className="font-semibold text-[#102D26]">{progressPct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#EFEAE0] overflow-hidden">
                        <div className="h-full bg-[#102D26]" style={{ width: `${progressPct}%` }} />
                      </div>
                    </div>
                    <Link
                      to={`/learn/${course.id}`}
                      className="mt-5 block rounded-lg bg-[#102D26] py-2 text-center text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
                    >
                      Open Lesson Player
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {learningTab === 'browse' && (
            <div className="space-y-5">
              <div className="relative max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555E58]" />
                <input
                  type="search"
                  value={browseQuery}
                  onChange={(e) => setBrowseQuery(e.target.value)}
                  placeholder="Filter courses by instrument or title..."
                  className="w-full rounded-lg border border-[#E5E0D6] bg-white py-2 pl-9 pr-3 text-sm focus:border-[#102D26] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {publishedCourses
                  .filter(
                    (c) =>
                      !browseQuery.trim() ||
                      c.title.toLowerCase().includes(browseQuery.toLowerCase()) ||
                      c.category.toLowerCase().includes(browseQuery.toLowerCase())
                  )
                  .map((c) => (
                    <CourseCard key={c.id} course={c} compact />
                  ))}
              </div>
            </div>
          )}

          {learningTab === 'live' && (
            <div className="space-y-4">
              {liveSessions.map((session) => {
                const booked = session.bookedByStudentIds.includes(currentUser.id);
                return (
                  <div
                    key={session.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5E0D6] bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#C47B50]">
                        {session.courseTitle} · {session.durationMinutes} min
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-medium text-[#102D26]">
                        {session.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#555E58] tabular-nums">
                        Instructor: {session.instructorName} · {session.date} at {session.time} · {session.seatsBooked}/{session.seatsTotal} seats filled
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => bookLiveSession(session.id)}
                        className={`rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${
                          booked
                            ? 'border-[#102D26] bg-[#DCE7DD] text-[#102D26]'
                            : 'border-[#E5E0D6] bg-white text-[#202722] hover:border-[#102D26]'
                        }`}
                      >
                        {booked ? 'Seat Reserved' : 'Reserve Seat'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveLiveModal(session)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#102D26] px-4 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
                      >
                        <Video className="h-3.5 w-3.5" />
                        Join Studio
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {learningTab === 'saved' && (
            savedCourses.length === 0 ? (
              <div className="rounded-xl border border-[#E5E0D6] bg-white p-10 text-center">
                <p className="font-serif text-lg text-[#102D26]">No saved courses yet</p>
                <p className="mt-1 text-xs text-[#555E58]">Bookmark any course in the catalog to revisit it here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {savedCourses.map((c) => (
                  <CourseCard key={c.id} course={c} compact />
                ))}
              </div>
            )
          )}
        </div>
      )}

      {/* SECTION 3: INTERACTIVE PRACTICE ROOM */}
      {activeSection === 'practice' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'piano', label: 'Virtual Piano' },
              { id: 'chords', label: 'Chord Library' },
              { id: 'theory', label: 'Music Theory' },
              { id: 'timer', label: 'Timer & Log' },
            ]}
            activeTab={practiceTab}
            onChange={setPracticeTab}
          />
          {practiceTab === 'piano' && <VirtualPiano />}
          {practiceTab === 'chords' && <ChordLibrary />}
          {practiceTab === 'theory' && <TheoryExercises />}
          {practiceTab === 'timer' && <PracticeTimer />}
        </div>
      )}

      {/* SECTION 4: PROGRESS & AWARDS */}
      {activeSection === 'progress' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'analytics', label: 'Learning Progress' },
              { id: 'certificates', label: 'Certificates', count: certificatesEarned.length },
              { id: 'achievements', label: 'Achievements' },
            ]}
            activeTab={progressTab}
            onChange={setProgressTab}
          />

          {progressTab === 'analytics' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
                <h2 className="font-serif text-lg font-medium text-[#102D26] mb-4">
                  Course Completion Breakdown
                </h2>
                <div className="space-y-4">
                  {enrolledCourses.map(({ course, progressPct, totalLessons, enrollment }) => (
                    <div key={course.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-[#202722]">{course.title}</span>
                        <span className="font-mono text-xs text-[#102D26] tabular-nums">
                          {enrollment.completedLessonIds.length}/{totalLessons} · {progressPct}%
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                        <div className="h-full rounded-full bg-[#102D26]" style={{ width: `${progressPct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {progressTab === 'certificates' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {certificatesEarned.length === 0 ? (
                <div className="rounded-xl border border-[#E5E0D6] bg-white p-8 text-sm text-[#555E58]">
                  Complete at least 50% of any enrolled course to unlock your MelodySpace Studio Certificate.
                </div>
              ) : (
                certificatesEarned.map(({ course, progressPct }) => (
                  <div
                    key={course.id}
                    className="rounded-2xl border-2 border-[#102D26] bg-[#F8F5EF] p-7 space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-[#D8D1C5] pb-3">
                      <span className="font-serif text-base font-semibold text-[#102D26]">
                        MelodySpace Conservatory
                      </span>
                      <span className="font-mono text-xs text-[#C47B50]">Verified · {progressPct}%</span>
                    </div>
                    <div>
                      <p className="text-xs text-[#555E58]">Certificate of Studio Achievement</p>
                      <h3 className="mt-1 font-serif text-2xl font-medium text-[#102D26]">
                        {currentUser.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#202722]">
                        has demonstrated musical mastery in <strong>{course.title}</strong> under the instruction of {course.instructorName}.
                      </p>
                    </div>
                    <div className="pt-3 flex items-center justify-between">
                      <span className="font-mono text-xs text-[#555E58]">ID: MS-2026-{course.id.slice(-4).toUpperCase()}</span>
                      <button
                        type="button"
                        onClick={() => showToast(`Downloaded PDF certificate for ${course.title}`)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#102D26] px-3.5 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download PDF
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {progressTab === 'achievements' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: '10-Day Practice Rhythm', desc: 'Logged focused studio practice for 10 consecutive days.', unlocked: true },
                { title: 'First Module Complete', desc: 'Finished every lesson and takeaway in Module 1.', unlocked: true },
                { title: 'Live Studio Debut', desc: 'Reserved a seat in an instructor-led small-group class.', unlocked: true },
                { title: 'Harmonic Ear Milestone', desc: 'Score 100% on the Music Theory Ear Training exercise.', unlocked: false },
                { title: 'Multi-Instrumentalist', desc: 'Enroll across two or more distinct instrument studios.', unlocked: enrolledCourses.length >= 2 },
              ].map((ach) => (
                <div
                  key={ach.title}
                  className={`rounded-xl border p-5 ${
                    ach.unlocked
                      ? 'border-[#102D26]/30 bg-white'
                      : 'border-[#E5E0D6] bg-[#F8F5EF]/60 opacity-70'
                  }`}
                >
                  <p className="text-xs font-medium text-[#C47B50]">
                    {ach.unlocked ? 'Unlocked' : 'In Progress'}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-medium text-[#102D26]">
                    {ach.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#555E58] leading-relaxed">{ach.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 5: ACCOUNT (Messages | Profile | Settings) */}
      {activeSection === 'account' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'messages', label: 'Messages' },
              { id: 'profile', label: 'Profile' },
              { id: 'settings', label: 'Settings' },
            ]}
            activeTab={accountTab}
            onChange={setAccountTab}
          />

          {accountTab === 'messages' && <MessagingPanel />}

          {accountTab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="max-w-2xl rounded-xl border border-[#E5E0D6] bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-medium text-[#102D26]">Student Profile</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="st-name" className="block text-xs font-medium text-[#555E58] mb-1">
                    Full Name
                  </label>
                  <input
                    id="st-name"
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="st-loc" className="block text-xs font-medium text-[#555E58] mb-1">
                    Location
                  </label>
                  <input
                    id="st-loc"
                    type="text"
                    value={profileLocation}
                    onChange={(e) => setProfileLocation(e.target.value)}
                    className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="st-inst" className="block text-xs font-medium text-[#555E58] mb-1">
                  Primary Instrument
                </label>
                <select
                  id="st-inst"
                  value={profileInstrument}
                  onChange={(e) => setProfileInstrument(e.target.value as InstrumentCategory)}
                  className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2 text-sm"
                >
                  {INSTRUMENT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="st-bio" className="block text-xs font-medium text-[#555E58] mb-1">
                  Musical Goals & Bio
                </label>
                <textarea
                  id="st-bio"
                  rows={4}
                  value={profileBio}
                  onChange={(e) => setProfileBio(e.target.value)}
                  className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#102D26] px-5 py-2.5 text-sm font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
              >
                Save Profile
              </button>
            </form>
          )}

          {accountTab === 'settings' && (
            <div className="max-w-2xl rounded-xl border border-[#E5E0D6] bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-medium text-[#102D26]">Studio Preferences</h2>
              <label className="flex items-center justify-between gap-4 border-b border-[#EFEAE0] pb-4">
                <div>
                  <p className="text-sm font-medium text-[#202722]">Daily practice reminder</p>
                  <p className="text-xs text-[#555E58]">Receive a quiet evening prompt when your daily practice goal is open.</p>
                </div>
                <input
                  type="checkbox"
                  checked={reminderEmail}
                  onChange={(e) => {
                    setReminderEmail(e.target.checked);
                    showToast('Notification preference updated');
                  }}
                  className="h-4 w-4 accent-[#102D26]"
                />
              </label>
              <label className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#202722]">Weekly live class schedule digest</p>
                  <p className="text-xs text-[#555E58]">Get notified when instructors open new masterclass seats.</p>
                </div>
                <input
                  type="checkbox"
                  checked={weeklyDigest}
                  onChange={(e) => {
                    setWeeklyDigest(e.target.checked);
                    showToast('Digest preference updated');
                  }}
                  className="h-4 w-4 accent-[#102D26]"
                />
              </label>
            </div>
          )}
        </div>
      )}

      <LiveSessionModal
        session={activeLiveModal}
        participantName={currentUser.name}
        onClose={() => setActiveLiveModal(null)}
      />
    </DashboardShell>
  );
}
