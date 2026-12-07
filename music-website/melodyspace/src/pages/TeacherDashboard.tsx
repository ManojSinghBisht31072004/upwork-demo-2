import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  DollarSign,
  Edit3,
  LayoutDashboard,
  Plus,
  Trash2,
  Upload,
  Users,
  Video,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { APP_CONFIG } from '@/src/config';
import { useApp } from '@/src/context/AppContext';
import { INSTRUMENT_CATEGORIES, TEACHER_EARNINGS_DATA } from '@/src/data/mockData';
import type {
  Course,
  CourseModule,
  DifficultyLevel,
  InstrumentCategory,
  LiveSession,
} from '@/src/types';
import { DashboardShell, type SidebarSectionItem } from '@/src/components/DashboardShell';
import { HorizontalTabs } from '@/src/components/HorizontalTabs';
import { SafeImage } from '@/src/components/SafeImage';
import { LiveSessionModal } from '@/src/components/LiveSessionModal';
import { MessagingPanel } from '@/src/components/MessagingPanel';

const TEACHER_SECTIONS: SidebarSectionItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'studio', label: 'Live Studio', icon: Calendar },
  { id: 'business', label: 'Business & Account', icon: DollarSign },
];

const ARTWORK_PRESETS = [
  { label: 'Piano Studio Photo', path: APP_CONFIG.images.heroPiano },
  { label: 'Guitar Mentorship Photo', path: APP_CONFIG.images.guitar },
  { label: 'Online Guitar Photo', path: APP_CONFIG.images.onlineGuitar },
  { label: 'Violin Studio Photo', path: APP_CONFIG.images.violin },
  { label: 'Drums Studio Photo', path: APP_CONFIG.images.drums },
  { label: 'Vocal & Mic Photo', path: APP_CONFIG.images.vocals },
  { label: 'Sheet Music & Theory Photo', path: APP_CONFIG.images.theory },
  { label: 'Home Production Photo', path: APP_CONFIG.images.production },
];

export function TeacherDashboard() {
  const {
    currentUser,
    users,
    courses,
    enrollments,
    liveSessions,
    assignments,
    createCourse,
    updateCourse,
    toggleCoursePublish,
    scheduleLiveSession,
    gradeAssignment,
    updateCurrentUserProfile,
    showToast,
  } = useApp();

  const [activeSection, setActiveSection] = useState('overview');
  const [coursesTab, setCoursesTab] = useState('my-courses');
  const [studentsTab, setStudentsTab] = useState('roster');
  const [studioTab, setStudioTab] = useState('sessions');
  const [businessTab, setBusinessTab] = useState('earnings');
  const [activeLiveModal, setActiveLiveModal] = useState<LiveSession | null>(null);

  // Course Builder / Editor State
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<InstrumentCategory>(currentUser.instrumentFocus);
  const [level, setLevel] = useState<DifficultyLevel>('Intermediate');
  const [price, setPrice] = useState(89);
  const [description, setDescription] = useState('');
  const [thumbnailPreview, setThumbnailPreview] = useState<string>(APP_CONFIG.images.heroPiano);
  const [modules, setModules] = useState<CourseModule[]>([
    {
      id: 'draft-mod-1',
      title: 'Module 1: Core Technique & Tone',
      lessons: [
        {
          id: 'draft-les-1',
          title: 'Foundational Posture & Musical Tone',
          durationMinutes: 15,
          isPreview: true,
          description: 'Establish relaxed, expressive mechanics from day one.',
          keyTakeaways: ['Focus on steady breath and unhurried tempo.'],
          resources: [
            { id: 'r-1', title: 'Module 1 Practice Score', type: 'PDF Sheet Music', size: '1.1 MB' },
          ],
        },
      ],
    },
  ]);

  // Live session scheduling state
  const [schedCourseId, setSchedCourseId] = useState(courses[0]?.id || '');
  const [schedTitle, setSchedTitle] = useState('');
  const [schedDate, setSchedDate] = useState('2026-12-16');
  const [schedTime, setSchedTime] = useState('18:00 UTC');
  const [schedDuration, setSchedDuration] = useState(60);
  const [schedSeats, setSchedSeats] = useState(16);

  // Assignment grading state
  const [gradingId, setGradingId] = useState<string | null>(null);
  const [gradeValue, setGradeValue] = useState('Distinction (94%)');
  const [feedbackValue, setFeedbackValue] = useState('');

  // Teacher Profile editing state
  const [bioDraft, setBioDraft] = useState(currentUser.bio);
  const [titleDraft, setTitleDraft] = useState(currentUser.title);

  // Instructor courses (fall back to Elena Rostova's courses if switched from another role)
  const teacherId = currentUser.role === 'teacher' ? currentUser.id : 'teacher-1';
  const myCourses = useMemo(
    () => courses.filter((c) => c.instructorId === teacherId),
    [courses, teacherId]
  );

  const totalLessonsCount = myCourses.reduce(
    (sum, c) => sum + c.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );
  const totalStudentsCount = myCourses.reduce((sum, c) => sum + c.enrolledCount, 0);
  const monthlyEarnings = TEACHER_EARNINGS_DATA[TEACHER_EARNINGS_DATA.length - 1].revenue;

  const enrolledStudentsList = useMemo(() => {
    const myCourseIds = new Set(myCourses.map((c) => c.id));
    return enrollments
      .filter((e) => myCourseIds.has(e.courseId))
      .map((e) => {
        const student = users.find((u) => u.id === e.studentId);
        const course = myCourses.find((c) => c.id === e.courseId);
        if (!student || !course) return null;
        const total = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
        const pct = total > 0 ? Math.round((e.completedLessonIds.length / total) * 100) : 0;
        return { student, course, enrollment: e, progressPct: pct };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [enrollments, myCourses, users]);

  const startEditCourse = (course: Course) => {
    setEditingCourseId(course.id);
    setTitle(course.title);
    setSubtitle(course.subtitle);
    setCategory(course.category);
    setLevel(course.level);
    setPrice(course.price);
    setDescription(course.description);
    setThumbnailPreview(course.thumbnail);
    setModules(course.modules);
    setActiveSection('courses');
    setCoursesTab('builder');
  };

  const resetBuilder = () => {
    setEditingCourseId(null);
    setTitle('');
    setSubtitle('');
    setDescription('');
    setPrice(89);
    setLevel('Intermediate');
    setThumbnailPreview(APP_CONFIG.images.heroPiano);
    setModules([
      {
        id: `mod-${Date.now()}`,
        title: 'Module 1: Foundations',
        lessons: [
          {
            id: `les-${Date.now()}`,
            title: 'Opening Warm-Up & Technique',
            durationMinutes: 14,
            isPreview: true,
            description: 'Introduce the foundational movement and listening cues.',
            keyTakeaways: ['Keep tempo relaxed and consistent.'],
            resources: [
              { id: `res-${Date.now()}`, title: 'Study Sheet PDF', type: 'PDF Sheet Music', size: '1.2 MB' },
            ],
          },
        ],
      },
    ]);
  };

  const handleThumbnailFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setThumbnailPreview(objectUrl);
    showToast(`Thumbnail preview loaded (${file.name})`);
  };

  const addModule = () => {
    setModules((prev) => [
      ...prev,
      {
        id: `mod-${Date.now()}`,
        title: `Module ${prev.length + 1}: New Section`,
        lessons: [
          {
            id: `les-${Date.now()}`,
            title: 'New Studio Lesson',
            durationMinutes: 15,
            description: 'Lesson overview and rehearsal notes.',
            keyTakeaways: ['Practice slowly before increasing tempo.'],
            resources: [],
          },
        ],
      },
    ]);
  };

  const addLessonToModule = (modId: string) => {
    setModules((prev) =>
      prev.map((m) =>
        m.id === modId
          ? {
              ...m,
              lessons: [
                ...m.lessons,
                {
                  id: `les-${Date.now()}`,
                  title: `Lesson ${m.lessons.length + 1}`,
                  durationMinutes: 12,
                  description: 'Guided musical demonstration and practice prompt.',
                  keyTakeaways: [],
                  resources: [],
                },
              ],
            }
          : m
      )
    );
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Please enter a course title');
      return;
    }
    const totalMins = modules.reduce(
      (s, m) => s + m.lessons.reduce((ls, l) => ls + l.durationMinutes, 0),
      0
    );
    const durationHours = Math.max(1, Math.round((totalMins / 60) * 10) / 10);

    if (editingCourseId) {
      updateCourse(editingCourseId, {
        title: title.trim(),
        subtitle: subtitle.trim() || 'Structured conservatory curriculum with studio feedback.',
        category,
        level,
        price,
        description: description.trim() || 'Complete musical curriculum built on MelodySpace.',
        thumbnail: thumbnailPreview,
        modules,
        durationHours,
      });
    } else {
      createCourse({
        title: title.trim(),
        subtitle: subtitle.trim() || 'Structured conservatory curriculum with studio feedback.',
        category,
        level,
        instructorId: teacherId,
        instructorName: currentUser.name,
        instructorTitle: currentUser.title,
        instructorAvatar: currentUser.avatar,
        instructorBio: currentUser.bio,
        thumbnail: thumbnailPreview,
        price,
        durationHours,
        status: 'published',
        description: description.trim() || 'Complete musical curriculum built on MelodySpace.',
        objectives: [
          'Build consistent technical fluency and warm tone.',
          'Perform structured repertoire with expressive phrasing.',
          'Practice effectively using downloadable scores and feedback.',
        ],
        modules,
      });
    }
    resetBuilder();
    setCoursesTab('my-courses');
  };

  const handleScheduleSession = (e: React.FormEvent) => {
    e.preventDefault();
    const targetCourse = courses.find((c) => c.id === schedCourseId) || myCourses[0] || courses[0];
    if (!schedTitle.trim() || !targetCourse) {
      showToast('Enter a session title to schedule');
      return;
    }
    scheduleLiveSession({
      title: schedTitle.trim(),
      courseId: targetCourse.id,
      courseTitle: targetCourse.title,
      instructorId: teacherId,
      instructorName: currentUser.name,
      date: schedDate,
      time: schedTime,
      durationMinutes: schedDuration,
      seatsTotal: schedSeats,
    });
    setSchedTitle('');
    setStudioTab('sessions');
  };

  const sectionMeta: Record<string, { title: string; subtitle: string }> = {
    overview: {
      title: 'Teacher Studio Overview',
      subtitle: 'Monitor enrollments, upcoming live classes, and monthly teaching revenue.',
    },
    courses: {
      title: 'Course Management',
      subtitle: 'Build new music courses, organize modules and lessons, and control publishing status.',
    },
    students: {
      title: 'Students & Assignments',
      subtitle: 'Track enrolled student progress and send personalized performance critiques.',
    },
    studio: {
      title: 'Live Studio & Schedule',
      subtitle: 'Schedule interactive live sessions and enter your teaching studio.',
    },
    business: {
      title: 'Earnings, Messages & Profile',
      subtitle: 'Review monthly payouts, answer student questions, and keep your faculty profile current.',
    },
  };

  return (
    <DashboardShell
      roleLabel="Teacher Studio"
      sections={TEACHER_SECTIONS}
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      pageTitle={sectionMeta[activeSection].title}
      pageSubtitle={sectionMeta[activeSection].subtitle}
      headerAction={
        <button
          type="button"
          onClick={() => {
            resetBuilder();
            setActiveSection('courses');
            setCoursesTab('builder');
          }}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#C47B50] px-3.5 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#A86239] whitespace-nowrap"
        >
          <Plus className="h-3.5 w-3.5" />
          New Course
        </button>
      }
    >
      {/* SECTION 1: OVERVIEW */}
      {activeSection === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Total Students</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                {totalStudentsCount.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-[#555E58]">+92 new this month</p>
            </div>
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Active Courses</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                {myCourses.filter((c) => c.status === 'published').length}
              </p>
              <p className="mt-1 text-xs text-[#555E58]">{myCourses.length} total courses</p>
            </div>
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Total Lessons</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                {totalLessonsCount}
              </p>
              <p className="mt-1 text-xs text-[#555E58]">4.9 average rating</p>
            </div>
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Monthly Earnings</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#C47B50] tabular-nums">
                ${monthlyEarnings.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-[#555E58]">+11.2% vs November</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-6 lg:col-span-7">
              <h2 className="font-serif text-lg font-medium text-[#102D26] mb-1">
                Monthly Revenue Performance
              </h2>
              <p className="text-xs text-[#555E58] mb-5">Course enrollments & studio membership share (USD)</p>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={TEACHER_EARNINGS_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EFEAE0" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#555E58' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#555E58' }} axisLine={false} tickLine={false} width={48} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#102D26',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#F8F5EF',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#102D26"
                      strokeWidth={2}
                      fill="#DCE7DD"
                      name="Revenue ($)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0D6] bg-white p-6 lg:col-span-5 space-y-4">
              <h2 className="font-serif text-lg font-medium text-[#102D26]">
                Recent Student Activity
              </h2>
              <ul className="divide-y divide-[#EFEAE0] text-sm">
                {assignments.map((asg) => (
                  <li key={asg.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[#102D26]">{asg.studentName}</span>
                      <span className="text-xs text-[#C47B50] capitalize">{asg.status}</span>
                    </div>
                    <p className="text-xs text-[#555E58] mt-0.5">{asg.title}</p>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setActiveSection('students');
                  setStudentsTab('assignments');
                }}
                className="w-full rounded-lg border border-[#102D26] py-2 text-xs font-medium text-[#102D26] hover:bg-[#102D26] hover:text-[#F8F5EF] transition-colors"
              >
                Review Pending Assignments
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: COURSES (My Courses | Create & Edit Course) */}
      {activeSection === 'courses' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'my-courses', label: 'My Courses', count: myCourses.length },
              {
                id: 'builder',
                label: editingCourseId ? 'Edit Course' : 'Create Course',
              },
            ]}
            activeTab={coursesTab}
            onChange={setCoursesTab}
          />

          {coursesTab === 'my-courses' && (
            <div className="space-y-4">
              {myCourses.map((course) => {
                const lessonCount = course.modules.reduce((s, m) => s + m.lessons.length, 0);
                return (
                  <div
                    key={course.id}
                    className="flex flex-col gap-4 rounded-xl border border-[#E5E0D6] bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <SafeImage
                      src={course.thumbnail}
                      alt={course.title}
                      className="h-24 w-full sm:w-40 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#555E58]">
                        <span className="font-medium text-[#C47B50]">{course.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{course.level}</span>
                        <span aria-hidden="true">·</span>
                        <span className="capitalize font-medium text-[#102D26]">
                          {course.status.replace('_', ' ')}
                        </span>
                      </div>
                      <h3 className="mt-1 font-serif text-lg font-medium text-[#102D26] truncate">
                        {course.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#555E58] tabular-nums">
                        {course.modules.length} modules · {lessonCount} lessons · {course.enrolledCount} students · ${course.price}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditCourse(course)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E0D6] px-3 py-2 text-xs font-medium text-[#202722] hover:border-[#102D26]"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCoursePublish(course.id)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-medium ${
                          course.status === 'published'
                            ? 'border border-[#102D26] text-[#102D26] hover:bg-[#F8F5EF]'
                            : 'bg-[#102D26] text-[#F8F5EF] hover:bg-[#1A4238]'
                        }`}
                      >
                        {course.status === 'published' ? 'Unpublish' : 'Publish'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {coursesTab === 'builder' && (
            <form onSubmit={handleSaveCourse} className="space-y-6 max-w-4xl">
              <div className="rounded-xl border border-[#E5E0D6] bg-white p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-medium text-[#102D26]">
                    {editingCourseId ? 'Edit Course Details' : 'Create a New Course'}
                  </h2>
                  {editingCourseId && (
                    <button
                      type="button"
                      onClick={resetBuilder}
                      className="text-xs font-medium text-[#C47B50] hover:underline"
                    >
                      Switch to New Course
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="c-title" className="block text-xs font-medium text-[#555E58] mb-1">
                      Course Title
                    </label>
                    <input
                      id="c-title"
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Impressionist Piano: Debussy & Ravel Colors"
                      className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-sub" className="block text-xs font-medium text-[#555E58] mb-1">
                      Short Subtitle
                    </label>
                    <input
                      id="c-sub"
                      type="text"
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                      placeholder="One-line outcome statement for students"
                      className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-cat" className="block text-xs font-medium text-[#555E58] mb-1">
                      Instrument Category
                    </label>
                    <select
                      id="c-cat"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as InstrumentCategory)}
                      className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm"
                    >
                      {INSTRUMENT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-level" className="block text-xs font-medium text-[#555E58] mb-1">
                      Difficulty Level
                    </label>
                    <select
                      id="c-level"
                      value={level}
                      onChange={(e) => setLevel(e.target.value as DifficultyLevel)}
                      className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-price" className="block text-xs font-medium text-[#555E58] mb-1">
                      Tuition Price (USD)
                    </label>
                    <input
                      id="c-price"
                      type="number"
                      min={19}
                      max={499}
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-thumb-preset" className="block text-xs font-medium text-[#555E58] mb-1">
                      Select Studio Cover or Upload Image
                    </label>
                    <div className="flex gap-2">
                      <select
                        id="c-thumb-preset"
                        value={ARTWORK_PRESETS.some((p) => p.path === thumbnailPreview) ? thumbnailPreview : ''}
                        onChange={(e) => e.target.value && setThumbnailPreview(e.target.value)}
                        className="flex-1 rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3 py-2 text-xs"
                      >
                        {ARTWORK_PRESETS.map((p) => (
                          <option key={p.path} value={p.path}>{p.label}</option>
                        ))}
                      </select>
                      <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#102D26] px-3 py-2 text-xs font-medium text-[#102D26] hover:bg-[#102D26] hover:text-[#F8F5EF] cursor-pointer whitespace-nowrap">
                        <Upload className="h-3.5 w-3.5" />
                        Upload
                        <input type="file" accept="image/*" onChange={handleThumbnailFile} className="sr-only" />
                      </label>
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="flex items-center gap-4">
                      <SafeImage
                        src={thumbnailPreview}
                        alt="Course thumbnail preview"
                        className="h-24 w-40 rounded-lg border border-[#E5E0D6] object-cover"
                      />
                      <div className="flex-1">
                        <label htmlFor="c-desc" className="block text-xs font-medium text-[#555E58] mb-1">
                          Course Description
                        </label>
                        <textarea
                          id="c-desc"
                          rows={3}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Describe the repertoire, pedagogical approach, and expected outcomes..."
                          className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modules & Lessons Organizer */}
              <div className="rounded-xl border border-[#E5E0D6] bg-white p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-medium text-[#102D26]">
                    Curriculum Modules & Lessons
                  </h3>
                  <button
                    type="button"
                    onClick={addModule}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#102D26] px-3 py-1.5 text-xs font-medium text-[#102D26] hover:bg-[#102D26] hover:text-[#F8F5EF]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Module
                  </button>
                </div>

                {modules.map((mod, mIdx) => (
                  <div key={mod.id} className="rounded-lg border border-[#E5E0D6] bg-[#F8F5EF]/60 p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={mod.title}
                        aria-label={`Module ${mIdx + 1} title`}
                        onChange={(e) =>
                          setModules((prev) =>
                            prev.map((m) => (m.id === mod.id ? { ...m, title: e.target.value } : m))
                          )
                        }
                        className="flex-1 rounded-md border border-[#E5E0D6] bg-white px-3 py-1.5 text-sm font-medium"
                      />
                      <button
                        type="button"
                        onClick={() => addLessonToModule(mod.id)}
                        className="rounded-md bg-[#102D26] px-3 py-1.5 text-xs font-medium text-[#F8F5EF] whitespace-nowrap"
                      >
                        + Lesson
                      </button>
                    </div>

                    <div className="space-y-2">
                      {mod.lessons.map((les) => (
                        <div key={les.id} className="flex flex-wrap items-center gap-2">
                          <input
                            type="text"
                            value={les.title}
                            aria-label="Lesson title"
                            onChange={(e) =>
                              setModules((prev) =>
                                prev.map((m) =>
                                  m.id === mod.id
                                    ? {
                                        ...m,
                                        lessons: m.lessons.map((l) =>
                                          l.id === les.id ? { ...l, title: e.target.value } : l
                                        ),
                                      }
                                    : m
                                )
                              )
                            }
                            className="flex-1 min-w-[200px] rounded-md border border-[#E5E0D6] bg-white px-3 py-1.5 text-xs"
                          />
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              min={3}
                              max={90}
                              value={les.durationMinutes}
                              aria-label="Duration minutes"
                              onChange={(e) =>
                                setModules((prev) =>
                                  prev.map((m) =>
                                    m.id === mod.id
                                      ? {
                                          ...m,
                                          lessons: m.lessons.map((l) =>
                                            l.id === les.id
                                              ? { ...l, durationMinutes: Number(e.target.value) }
                                              : l
                                          ),
                                        }
                                      : m
                                  )
                                )
                              }
                              className="w-16 rounded-md border border-[#E5E0D6] bg-white px-2 py-1.5 text-xs font-mono"
                            />
                            <span className="text-xs text-[#555E58]">min</span>
                          </div>
                          {mod.lessons.length > 1 && (
                            <button
                              type="button"
                              aria-label="Remove lesson"
                              onClick={() =>
                                setModules((prev) =>
                                  prev.map((m) =>
                                    m.id === mod.id
                                      ? { ...m, lessons: m.lessons.filter((l) => l.id !== les.id) }
                                      : m
                                  )
                                )
                              }
                              className="p-1.5 text-[#555E58] hover:text-[#9B3B2E]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    resetBuilder();
                    setCoursesTab('my-courses');
                  }}
                  className="rounded-lg border border-[#E5E0D6] bg-white px-5 py-2.5 text-sm font-medium text-[#202722]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#102D26] px-6 py-2.5 text-sm font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
                >
                  {editingCourseId ? 'Save Course Updates' : 'Publish Course'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* SECTION 3: STUDENTS (Roster | Assignments) */}
      {activeSection === 'students' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'roster', label: 'Enrolled Students', count: enrolledStudentsList.length },
              {
                id: 'assignments',
                label: 'Assignments',
                count: assignments.filter((a) => a.status === 'pending').length,
              },
            ]}
            activeTab={studentsTab}
            onChange={setStudentsTab}
          />

          {studentsTab === 'roster' && (
            <div className="overflow-x-auto rounded-xl border border-[#E5E0D6] bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#EFEAE0] bg-[#F8F5EF] text-xs text-[#555E58]">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Student</th>
                    <th className="px-5 py-3.5 font-medium">Course</th>
                    <th className="px-5 py-3.5 font-medium">Progress</th>
                    <th className="px-5 py-3.5 font-medium">Last Active</th>
                    <th className="px-5 py-3.5 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {enrolledStudentsList.map(({ student, course, enrollment, progressPct }) => (
                    <tr key={`${student.id}-${course.id}`} className="hover:bg-[#F8F5EF]/50">
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-[#102D26]">{student.name}</p>
                        <p className="text-xs text-[#555E58]">{student.location}</p>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#202722]">{course.title}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#EFEAE0]">
                            <div className="h-full bg-[#102D26]" style={{ width: `${progressPct}%` }} />
                          </div>
                          <span className="font-mono text-xs tabular-nums">{progressPct}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#555E58]">{enrollment.lastAccessedAt}</td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveSection('business');
                            setBusinessTab('messages');
                          }}
                          className="text-xs font-medium text-[#C47B50] hover:underline"
                        >
                          Message
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {studentsTab === 'assignments' && (
            <div className="space-y-4">
              {assignments.map((asg) => (
                <div key={asg.id} className="rounded-xl border border-[#E5E0D6] bg-white p-5 space-y-3">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs text-[#555E58]">
                        <span className="font-medium text-[#C47B50]">{asg.studentName}</span> · {asg.courseTitle} · {asg.submittedAt}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-medium text-[#102D26]">
                        {asg.title}
                      </h3>
                    </div>
                    <span className="text-xs font-medium capitalize text-[#102D26]">
                      {asg.status === 'reviewed' ? `Reviewed · ${asg.grade}` : 'Pending review'}
                    </span>
                  </div>

                  {asg.feedback && (
                    <p className="rounded-lg bg-[#F8F5EF] p-3 text-xs text-[#202722]">
                      <strong>Instructor feedback:</strong> {asg.feedback}
                    </p>
                  )}

                  {asg.status === 'pending' && (
                    gradingId === asg.id ? (
                      <div className="space-y-3 border-t border-[#EFEAE0] pt-3">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <input
                            type="text"
                            value={gradeValue}
                            onChange={(e) => setGradeValue(e.target.value)}
                            placeholder="Grade (e.g. Distinction 95%)"
                            className="rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            value={feedbackValue}
                            onChange={(e) => setFeedbackValue(e.target.value)}
                            placeholder="Write musical critique & phrasing notes..."
                            className="sm:col-span-2 rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3 py-2 text-xs"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              gradeAssignment(
                                asg.id,
                                gradeValue,
                                feedbackValue || 'Strong phrasing and steady pulse throughout.'
                              );
                              setGradingId(null);
                              setFeedbackValue('');
                            }}
                            className="rounded-lg bg-[#102D26] px-4 py-2 text-xs font-medium text-[#F8F5EF]"
                          >
                            Submit Feedback
                          </button>
                          <button
                            type="button"
                            onClick={() => setGradingId(null)}
                            className="rounded-lg border border-[#E5E0D6] px-4 py-2 text-xs text-[#555E58]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setGradingId(asg.id)}
                        className="rounded-lg bg-[#102D26] px-4 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
                      >
                        Review & Grade Submission
                      </button>
                    )
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: LIVE STUDIO (Upcoming Sessions | Schedule Session) */}
      {activeSection === 'studio' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'sessions', label: 'Upcoming Sessions', count: liveSessions.length },
              { id: 'schedule', label: 'Schedule New Session' },
            ]}
            activeTab={studioTab}
            onChange={setStudioTab}
          />

          {studioTab === 'sessions' && (
            <div className="space-y-4">
              {liveSessions.map((session) => (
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
                      {session.date} · {session.time} · {session.seatsBooked}/{session.seatsTotal} students booked
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveLiveModal(session)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#102D26] px-4 py-2.5 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238] whitespace-nowrap shrink-0"
                  >
                    <Video className="h-3.5 w-3.5" />
                    Launch Studio Room
                  </button>
                </div>
              ))}
            </div>
          )}

          {studioTab === 'schedule' && (
            <form
              onSubmit={handleScheduleSession}
              className="max-w-2xl rounded-xl border border-[#E5E0D6] bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-medium text-[#102D26]">
                Schedule a Live Studio Session
              </h2>
              <div>
                <label htmlFor="sc-course" className="block text-xs font-medium text-[#555E58] mb-1">
                  Course
                </label>
                <select
                  id="sc-course"
                  value={schedCourseId}
                  onChange={(e) => setSchedCourseId(e.target.value)}
                  className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="sc-title" className="block text-xs font-medium text-[#555E58] mb-1">
                  Session Topic
                </label>
                <input
                  id="sc-title"
                  type="text"
                  required
                  value={schedTitle}
                  onChange={(e) => setSchedTitle(e.target.value)}
                  placeholder="e.g. Live Pedal Workshop & Student Q&A"
                  className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sc-date" className="block text-xs font-medium text-[#555E58] mb-1">
                    Date
                  </label>
                  <input
                    id="sc-date"
                    type="date"
                    value={schedDate}
                    onChange={(e) => setSchedDate(e.target.value)}
                    className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="sc-time" className="block text-xs font-medium text-[#555E58] mb-1">
                    Start Time
                  </label>
                  <input
                    id="sc-time"
                    type="text"
                    value={schedTime}
                    onChange={(e) => setSchedTime(e.target.value)}
                    className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="sc-dur" className="block text-xs font-medium text-[#555E58] mb-1">
                    Duration (minutes)
                  </label>
                  <input
                    id="sc-dur"
                    type="number"
                    min={20}
                    max={120}
                    value={schedDuration}
                    onChange={(e) => setSchedDuration(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="sc-seats" className="block text-xs font-medium text-[#555E58] mb-1">
                    Seat Capacity
                  </label>
                  <input
                    id="sc-seats"
                    type="number"
                    min={1}
                    max={50}
                    value={schedSeats}
                    onChange={(e) => setSchedSeats(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#102D26] px-5 py-2.5 text-sm font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
              >
                Schedule Live Session
              </button>
            </form>
          )}
        </div>
      )}

      {/* SECTION 5: BUSINESS & ACCOUNT */}
      {activeSection === 'business' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'earnings', label: 'Earnings' },
              { id: 'messages', label: 'Messages' },
              { id: 'profile', label: 'Profile & Settings' },
            ]}
            activeTab={businessTab}
            onChange={setBusinessTab}
          />

          {businessTab === 'earnings' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
                  <p className="text-xs text-[#555E58]">December Payout</p>
                  <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                    $6,840
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
                  <p className="text-xs text-[#555E58]">6-Month Cumulative</p>
                  <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                    $30,900
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
                  <p className="text-xs text-[#555E58]">Faculty Revenue Share</p>
                  <p className="mt-2 font-serif text-3xl font-medium text-[#C47B50] tabular-nums">
                    80%
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
                <h3 className="font-serif text-lg font-medium text-[#102D26] mb-4">
                  Payout Ledger
                </h3>
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#EFEAE0] text-xs text-[#555E58]">
                    <tr>
                      <th className="pb-3 font-medium">Period</th>
                      <th className="pb-3 font-medium">New Students</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEAE0]">
                    {TEACHER_EARNINGS_DATA.slice().reverse().map((row, idx) => (
                      <tr key={row.month}>
                        <td className="py-3 font-medium text-[#102D26]">{row.month} 2026</td>
                        <td className="py-3 font-mono text-xs tabular-nums">{row.students}</td>
                        <td className="py-3 text-xs text-[#555E58]">
                          {idx === 0 ? 'Scheduled (Dec 31)' : 'Paid'}
                        </td>
                        <td className="py-3 text-right font-mono font-semibold text-[#102D26] tabular-nums">
                          ${row.revenue.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {businessTab === 'messages' && <MessagingPanel />}

          {businessTab === 'profile' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateCurrentUserProfile({ title: titleDraft, bio: bioDraft });
              }}
              className="max-w-2xl rounded-xl border border-[#E5E0D6] bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-medium text-[#102D26]">
                Instructor Profile
              </h2>
              <div>
                <label htmlFor="t-title" className="block text-xs font-medium text-[#555E58] mb-1">
                  Faculty Title
                </label>
                <input
                  id="t-title"
                  type="text"
                  value={titleDraft}
                  onChange={(e) => setTitleDraft(e.target.value)}
                  className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="t-bio" className="block text-xs font-medium text-[#555E58] mb-1">
                  Biography
                </label>
                <textarea
                  id="t-bio"
                  rows={4}
                  value={bioDraft}
                  onChange={(e) => setBioDraft(e.target.value)}
                  className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#102D26] px-5 py-2.5 text-sm font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
              >
                Save Faculty Profile
              </button>
            </form>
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
