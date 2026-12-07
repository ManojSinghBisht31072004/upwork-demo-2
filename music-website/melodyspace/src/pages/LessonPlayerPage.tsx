import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
  Save,
  Volume2,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { HorizontalTabs } from '@/src/components/HorizontalTabs';
import { SafeImage } from '@/src/components/SafeImage';
import { playChord } from '@/src/utils/audio';

export function LessonPlayerPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const {
    courses,
    currentUser,
    enrollments,
    lessonNotes,
    toggleLessonComplete,
    setLastLessonVisited,
    saveLessonNote,
    showToast,
  } = useApp();

  const course = courses.find((c) => c.id === courseId);
  const allLessons = useMemo(
    () => (course ? course.modules.flatMap((m) => m.lessons) : []),
    [course]
  );

  const enrollment = enrollments.find(
    (e) => e.courseId === courseId && e.studentId === currentUser.id
  );

  const activeLesson =
    allLessons.find((l) => l.id === lessonId) ||
    allLessons.find((l) => l.id === enrollment?.lastLessonId) ||
    allLessons[0];

  const activeIndex = activeLesson ? allLessons.findIndex((l) => l.id === activeLesson.id) : 0;
  const prevLesson = activeIndex > 0 ? allLessons[activeIndex - 1] : null;
  const nextLesson = activeIndex < allLessons.length - 1 ? allLessons[activeIndex + 1] : null;

  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(42);
  const [speed, setSpeed] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');
  const [noteDraft, setNoteDraft] = useState('');

  const totalSec = (activeLesson?.durationMinutes || 12) * 60;

  useEffect(() => {
    if (activeLesson && course) {
      setLastLessonVisited(course.id, activeLesson.id);
      setNoteDraft(lessonNotes[activeLesson.id] || '');
      setProgressSec(0);
      setIsPlaying(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLesson?.id, course?.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setProgressSec((prev) => {
        if (prev + speed >= totalSec) {
          setIsPlaying(false);
          return totalSec;
        }
        return prev + speed;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying, speed, totalSec]);

  if (!course || !activeLesson) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F5EF] p-6 text-center">
        <h1 className="font-serif text-2xl text-[#102D26]">Lesson unavailable</h1>
        <Link
          to="/dashboard/student"
          className="mt-4 rounded-lg bg-[#102D26] px-4 py-2 text-sm text-[#F8F5EF]"
        >
          Return to Student Dashboard
        </Link>
      </div>
    );
  }

  const completedIds = enrollment?.completedLessonIds || [];
  const isCompleted = completedIds.includes(activeLesson.id);
  const courseProgressPct =
    allLessons.length > 0 ? Math.round((completedIds.length / allLessons.length) * 100) : 0;

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = Math.floor(s % 60);
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#202722]">
      {/* Clean distraction-free Lesson Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#1A4238] bg-[#102D26] px-4 text-[#F8F5EF] sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/dashboard/student"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7DD]/20 px-3 py-1.5 text-xs font-medium text-[#DCE7DD] hover:bg-[#1A4238] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Dashboard
          </Link>
          <div className="min-w-0 hidden sm:block">
            <p className="text-xs text-[#DCE7DD]/70 truncate">{course.title}</p>
            <p className="text-sm font-medium text-[#F8F5EF] truncate">{activeLesson.title}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden md:flex items-center gap-2.5 text-xs text-[#DCE7DD]">
            <span className="tabular-nums">{courseProgressPct}% complete</span>
            <div className="h-1.5 w-28 overflow-hidden rounded-full bg-[#0A1E19]">
              <div
                className="h-full rounded-full bg-[#C47B50]"
                style={{ width: `${courseProgressPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleLessonComplete(course.id, activeLesson.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              isCompleted
                ? 'bg-[#DCE7DD] text-[#102D26]'
                : 'bg-[#C47B50] text-[#F8F5EF] hover:bg-[#A86239]'
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            {isCompleted ? 'Completed' : 'Mark as Complete'}
          </button>
        </div>
      </header>

      {/* Main Split: Player + Notes on left, Curriculum Sidebar on right */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-8 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-8 space-y-6">
          {/* Interactive Simulated Video Lesson Player */}
          <div className="overflow-hidden rounded-2xl border border-[#1A4238] bg-[#0A1E19] text-[#F8F5EF]">
            <div className="relative aspect-video w-full overflow-hidden">
              <SafeImage
                src={course.thumbnail}
                alt={activeLesson.title}
                className={`h-full w-full object-cover transition-opacity duration-300 ${
                  isPlaying ? 'opacity-45' : 'opacity-35'
                }`}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-t from-[#0A1E19]/90 via-transparent to-[#0A1E19]/40">
                <p className="text-xs font-medium text-[#C47B50]">
                  Lesson {activeIndex + 1} of {allLessons.length} · {course.instructorName}
                </p>
                <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#F8F5EF] max-w-xl">
                  {activeLesson.title}
                </h1>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C47B50] px-6 py-3 text-sm font-medium text-[#F8F5EF] hover:bg-[#A86239] shadow-lg"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                    {isPlaying ? 'Pause Lesson' : 'Play Lesson'}
                  </button>
                  <button
                    type="button"
                    onClick={() => playChord([261.63, 329.63, 392.0, 523.25])}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7DD]/30 bg-[#102D26]/80 px-4 py-2.5 text-xs text-[#F8F5EF] hover:bg-[#102D26]"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#C47B50]" />
                    Play Harmonic Demo
                  </button>
                </div>
              </div>
            </div>

            {/* Scrubber & Playback Controls */}
            <div className="space-y-2.5 bg-[#102D26] px-5 py-3.5">
              <input
                type="range"
                aria-label="Lesson timeline"
                min={0}
                max={totalSec}
                value={progressSec}
                onChange={(e) => setProgressSec(Number(e.target.value))}
                className="w-full accent-[#C47B50]"
              />
              <div className="flex items-center justify-between text-xs text-[#DCE7DD]/85">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="hover:text-white font-medium"
                  >
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <span className="font-mono tabular-nums">
                    {formatTime(progressSec)} / {formatTime(totalSec)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor="playback-speed" className="text-[#DCE7DD]/70">
                    Speed
                  </label>
                  <select
                    id="playback-speed"
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                    className="rounded border border-[#DCE7DD]/20 bg-[#0A1E19] px-2 py-1 font-mono text-xs text-[#F8F5EF]"
                  >
                    <option value={0.75}>0.75x</option>
                    <option value={1}>1.0x</option>
                    <option value={1.25}>1.25x</option>
                    <option value={1.5}>1.5x</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Previous / Next Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={!prevLesson}
              onClick={() => prevLesson && navigate(`/learn/${course.id}/${prevLesson.id}`)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E0D6] bg-white px-4 py-2 text-xs font-medium text-[#202722] hover:border-[#102D26] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous Lesson
            </button>

            <button
              type="button"
              disabled={!nextLesson}
              onClick={() => nextLesson && navigate(`/learn/${course.id}/${nextLesson.id}`)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#102D26] px-4 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238] disabled:opacity-40"
            >
              Next Lesson
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Lesson Tabs: Overview | Lesson Notes | Resources */}
          <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
            <HorizontalTabs
              tabs={[
                { id: 'overview', label: 'Lesson Overview' },
                { id: 'notes', label: 'My Notes' },
                { id: 'resources', label: 'Resources', count: activeLesson.resources.length },
              ]}
              activeTab={activeTab}
              onChange={setActiveTab}
            />

            {activeTab === 'overview' && (
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-[#202722]/90">
                  {activeLesson.description}
                </p>
                {activeLesson.keyTakeaways.length > 0 && (
                  <div className="pt-2">
                    <h3 className="font-serif text-base font-medium text-[#102D26] mb-2.5">
                      Key Practice Takeaways
                    </h3>
                    <ul className="space-y-2 text-sm text-[#555E58]">
                      {activeLesson.keyTakeaways.map((tip) => (
                        <li key={tip} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C47B50]" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="space-y-3">
                <label htmlFor="lesson-note-area" className="block text-xs font-medium text-[#555E58]">
                  Personal timestamp notes for “{activeLesson.title}”
                </label>
                <textarea
                  id="lesson-note-area"
                  rows={6}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Write down fingerings, tempo markings, or bars to revisit during practice..."
                  className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] p-3.5 text-sm text-[#202722] focus:border-[#102D26] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => saveLessonNote(activeLesson.id, noteDraft)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#102D26] px-4 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save Lesson Notes
                </button>
              </div>
            )}

            {activeTab === 'resources' && (
              <ul className="divide-y divide-[#EFEAE0]">
                {activeLesson.resources.map((res) => (
                  <li key={res.id} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-[#202722]">{res.title}</p>
                      <p className="text-xs text-[#555E58]">
                        {res.type} · {res.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => showToast(`Downloading ${res.title} (${res.type})`)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E0D6] px-3 py-1.5 text-xs font-medium text-[#102D26] hover:border-[#102D26]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right: Course Curriculum Sidebar */}
        <aside className="lg:col-span-4">
          <div className="rounded-xl border border-[#E5E0D6] bg-white overflow-hidden sticky top-20">
            <div className="border-b border-[#EFEAE0] bg-[#F8F5EF]/70 px-5 py-4">
              <h2 className="font-serif text-lg font-medium text-[#102D26]">
                Course Curriculum
              </h2>
              <p className="mt-0.5 text-xs text-[#555E58] tabular-nums">
                {completedIds.length} of {allLessons.length} lessons completed ({courseProgressPct}%)
              </p>
            </div>

            <div className="max-h-[68vh] overflow-y-auto divide-y divide-[#EFEAE0]">
              {course.modules.map((mod) => (
                <div key={mod.id} className="p-4">
                  <p className="text-xs font-semibold text-[#102D26] mb-2.5">{mod.title}</p>
                  <ul className="space-y-1.5">
                    {mod.lessons.map((les) => {
                      const active = les.id === activeLesson.id;
                      const done = completedIds.includes(les.id);
                      return (
                        <li key={les.id}>
                          <button
                            type="button"
                            onClick={() => navigate(`/learn/${course.id}/${les.id}`)}
                            className={`flex w-full items-start justify-between gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${
                              active
                                ? 'bg-[#102D26] text-[#F8F5EF]'
                                : 'text-[#202722] hover:bg-[#F8F5EF]'
                            }`}
                          >
                            <span className="flex items-start gap-2 min-w-0">
                              <span
                                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                  done
                                    ? 'border-[#C47B50] bg-[#C47B50] text-white'
                                    : active
                                      ? 'border-[#DCE7DD]/40'
                                      : 'border-[#D8D1C5]'
                                }`}
                              >
                                {done && <Check className="h-2.5 w-2.5" />}
                              </span>
                              <span className="font-medium leading-snug">{les.title}</span>
                            </span>
                            <span
                              className={`font-mono tabular-nums shrink-0 ${
                                active ? 'text-[#DCE7DD]/80' : 'text-[#555E58]'
                              }`}
                            >
                              {les.durationMinutes}m
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
