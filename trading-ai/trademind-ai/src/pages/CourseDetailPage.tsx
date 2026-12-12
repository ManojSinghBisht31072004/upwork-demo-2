import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Play,
  Video,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {useAppState} from '@/context/AppContext';
import {COURSES} from '@/data/coursesData';

export default function CourseDetailPage() {
  const {id} = useParams<{id: string}>();
  const course = COURSES.find((c) => c.id === id || c.slug === id);

  const {
    enrolledCourseIds,
    savedCourseIds,
    completedLessonIds,
    quizScores,
    enrollInCourse,
    toggleSavedCourse,
    toggleLessonComplete,
    recordQuizScore,
  } = useAppState();

  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  useEffect(() => {
    setActiveLessonIndex(0);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setIsPlayingPreview(false);
  }, [id]);

  if (!course) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-10">
          <h1 className="font-display text-2xl font-bold text-white">Course Not Found</h1>
          <p className="mt-2 text-sm text-slate-400">
            The requested course module could not be found in the catalogue.
          </p>
          <Link
            to="/courses"
            className="mt-6 inline-block rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008]"
          >
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const activeLesson = course.lessons[activeLessonIndex] || course.lessons[0];
  const isEnrolled = enrolledCourseIds.includes(course.id);
  const isSaved = savedCourseIds.includes(course.id);
  const isLessonCompleted = completedLessonIds.includes(activeLesson.id);

  const completedCount = course.lessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const progressPct = Math.round((completedCount / course.lessons.length) * 100);

  const handleSelectLesson = (index: number) => {
    setActiveLessonIndex(index);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setIsPlayingPreview(false);
  };

  const handleSubmitQuiz = () => {
    if (activeLesson.quiz.length === 0) return;
    let correct = 0;
    activeLesson.quiz.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correct += 1;
      }
    });
    const pct = Math.round((correct / activeLesson.quiz.length) * 100);
    setQuizSubmitted(true);
    recordQuizScore(activeLesson.id, activeLesson.title, pct);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/courses"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-[#39F05A] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Course Catalogue</span>
      </Link>

      {/* Course Header */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
              <span className="text-[#39F05A]">{course.level}</span>
              <span aria-hidden="true">·</span>
              <span>{course.category}</span>
              <span aria-hidden="true">·</span>
              <span>{course.duration}</span>
              <span aria-hidden="true">·</span>
              <span>Instructor: {course.instructor}</span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              {course.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{course.overview}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => toggleSavedCourse(course.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                isSaved
                  ? 'border-[#39F05A]/60 bg-[#39F05A]/10 text-[#39F05A]'
                  : 'border-white/15 text-slate-200 hover:border-white/30'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'Saved' : 'Save Course'}</span>
            </button>

            <button
              type="button"
              onClick={() => enrollInCourse(course.id)}
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                isEnrolled
                  ? 'border border-[#39F05A]/40 bg-[#070D14] text-[#39F05A]'
                  : 'bg-[#39F05A] text-[#041008] hover:bg-[#2CD84C]'
              }`}
            >
              {isEnrolled ? 'Enrolled in Track' : 'Enroll Free'}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
            <span>
              Course Completion ({completedCount} of {course.lessons.length} lessons)
            </span>
            <span className="font-semibold text-[#39F05A]">{progressPct}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#39F05A] transition-all"
              style={{width: `${progressPct}%`}}
            />
          </div>
        </div>
      </div>

      {/* Main Lesson Workspace */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Lesson List & Outcomes */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-5">
            <h2 className="font-display text-base font-semibold text-white">
              Lesson Curriculum
            </h2>
            <div className="mt-4 space-y-2">
              {course.lessons.map((lesson, idx) => {
                const done = completedLessonIds.includes(lesson.id);
                const active = idx === activeLessonIndex;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleSelectLesson(idx)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-[#39F05A]/50 bg-[#070D14]'
                        : 'border-white/5 bg-[#070D14]/40 hover:border-white/15'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#39F05A]" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-white">
                        {idx + 1}. {lesson.title}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        {lesson.duration} · Video {lesson.videoDuration}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-5">
            <h2 className="font-display text-base font-semibold text-white">
              Learning Outcomes
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-300">
              {course.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39F05A]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Right: Video Placeholder, Reading Material & Quiz */}
        <div className="lg:col-span-8 space-y-6">
          {/* Interactive Video Lesson Placeholder */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1722]">
            <div className="relative aspect-video w-full bg-[#070D14] flex items-center justify-center">
              <img
                src={course.thumbnail}
                alt={activeLesson.title}
                className="h-full w-full object-cover opacity-35"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D14] via-[#070D14]/65 to-transparent" />

              <div className="relative z-10 max-w-lg px-6 text-center">
                <div className="mx-auto inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0D1722]/90 px-3 py-1.5 text-xs text-slate-300">
                  <Video className="h-3.5 w-3.5 text-[#16C8F5]" />
                  <span>
                    Video Module Placeholder · {activeLesson.videoDuration}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                  {activeLesson.title}
                </h2>
                <p className="mt-2 text-xs text-slate-300">{activeLesson.summary}</p>
                <button
                  type="button"
                  onClick={() => setIsPlayingPreview(!isPlayingPreview)}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors"
                >
                  <Play className="h-4 w-4" fill="currentColor" />
                  <span>
                    {isPlayingPreview ? 'Pause Lesson Preview' : 'Play Video Lesson'}
                  </span>
                </button>
                {isPlayingPreview && (
                  <p className="mt-3 text-xs text-[#39F05A]">
                    Interactive video walkthrough active — review the written study guide and
                    checkpoint quiz below.
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
              <div className="text-xs text-slate-400">
                Lesson {activeLessonIndex + 1} of {course.lessons.length}
              </div>
              <button
                type="button"
                onClick={() =>
                  toggleLessonComplete(course.id, activeLesson.id, activeLesson.title)
                }
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  isLessonCompleted
                    ? 'border border-[#39F05A]/40 bg-[#39F05A]/10 text-[#39F05A]'
                    : 'bg-[#39F05A] text-[#041008] hover:bg-[#2CD84C]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {isLessonCompleted ? 'Completed (Click to Undo)' : 'Mark Lesson Completed'}
                </span>
              </button>
            </div>
          </div>

          {/* Reading Material */}
          <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#16C8F5]">
              <BookOpen className="h-4 w-4" />
              <span>Lesson Reading Guide</span>
            </div>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300">
              {activeLesson.readingContent.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="text-sm font-semibold text-white">Key Takeaways</h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                {activeLesson.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39F05A]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lesson Quiz */}
          <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Lesson Knowledge Check
                </h3>
                <p className="text-xs text-slate-400">
                  Test your understanding before moving to the next module.
                </p>
              </div>
              {quizScores[activeLesson.id] !== undefined && (
                <span className="font-mono text-xs font-semibold text-[#39F05A] tabular-nums">
                  Best Score: {quizScores[activeLesson.id]}%
                </span>
              )}
            </div>

            <div className="mt-6 space-y-6">
              {activeLesson.quiz.map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-white/10 bg-[#070D14] p-5"
                  >
                    <p className="text-sm font-semibold text-white">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="mt-3 space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        let borderClass = 'border-white/10 hover:border-white/25';

                        if (quizSubmitted) {
                          if (isCorrect) {
                            borderClass = 'border-[#39F05A] bg-[#39F05A]/10';
                          } else if (isSelected && !isCorrect) {
                            borderClass = 'border-rose-500 bg-rose-500/10';
                          }
                        } else if (isSelected) {
                          borderClass = 'border-[#16C8F5] bg-[#16C8F5]/10';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              if (!quizSubmitted) {
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: optIdx,
                                }));
                              }
                            }}
                            className={`flex w-full items-center gap-3 rounded-lg border px-4 py-2.5 text-left text-xs text-slate-200 transition-colors ${borderClass}`}
                          >
                            <span className="font-mono text-slate-400">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="mt-3 text-xs leading-relaxed text-slate-300">
                        <span className="font-semibold text-[#39F05A]">Explanation: </span>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={
                  Object.keys(selectedAnswers).length < activeLesson.quiz.length ||
                  quizSubmitted
                }
                onClick={handleSubmitQuiz}
                className="rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
              >
                Check Answers
              </button>
              {quizSubmitted && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30"
                >
                  Retake Quiz
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
