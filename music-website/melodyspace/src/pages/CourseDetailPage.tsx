import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Clock,
  Play,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { SafeImage } from '@/src/components/SafeImage';
import { playChord } from '@/src/utils/audio';

export function CourseDetailPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const {
    courses,
    currentUser,
    enrollments,
    savedCourseIds,
    enrollInCourse,
    toggleSaveCourse,
  } = useApp();

  const [previewOpen, setPreviewOpen] = useState(false);

  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F8F5EF]">
        <Navbar />
        <main className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="font-serif text-3xl text-[#102D26]">Course not found</h1>
          <p className="mt-2 text-sm text-[#555E58]">
            The course you requested may have moved or been unpublished.
          </p>
          <Link
            to="/courses"
            className="mt-6 rounded-lg bg-[#102D26] px-5 py-2.5 text-sm font-medium text-[#F8F5EF]"
          >
            Browse Course Catalogue
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const enrollment = enrollments.find(
    (e) => e.courseId === course.id && e.studentId === currentUser.id
  );
  const isEnrolled = Boolean(enrollment);
  const isSaved = savedCourseIds.includes(course.id);
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const previewLesson =
    course.modules.flatMap((m) => m.lessons).find((l) => l.isPreview) ||
    course.modules[0]?.lessons[0];

  const handleEnrollOrStart = () => {
    if (!isEnrolled) {
      enrollInCourse(course.id);
    }
    navigate(`/learn/${course.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#202722]">
      <Navbar />

      <main className="flex-1">
        {/* Top Breadcrumb & Hero Banner */}
        <section className="border-b border-[#E5E0D6] bg-[#102D26] text-[#F8F5EF]">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#DCE7DD]/80 hover:text-[#F8F5EF] mb-6"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Course Catalogue
            </Link>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#DCE7DD]/85">
                  <span className="text-[#C47B50]">{course.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{course.level}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{course.durationHours} hours</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{totalLessons} lessons</span>
                </div>

                <h1 className="font-serif text-3xl font-medium tracking-tight text-[#F8F5EF] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                  {course.title}
                </h1>
                <p className="text-base leading-relaxed text-[#DCE7DD]/85 max-w-2xl">
                  {course.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-[#DCE7DD]">
                  <div className="flex items-center gap-2.5">
                    <SafeImage
                      src={course.instructorAvatar}
                      alt={course.instructorName}
                      className="h-9 w-9 rounded-full border border-[#F8F5EF]/30 object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#F8F5EF]">{course.instructorName}</p>
                      <p className="text-xs text-[#DCE7DD]/70">{course.instructorTitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 tabular-nums text-xs">
                    <Star className="h-4 w-4 fill-[#C47B50] text-[#C47B50]" />
                    <span className="font-semibold text-[#F8F5EF]">{course.rating.toFixed(1)}</span>
                    <span className="text-[#DCE7DD]/70">
                      ({course.reviewCount} reviews · {course.enrolledCount.toLocaleString()} students)
                    </span>
                  </div>
                </div>
              </div>

              {/* Cover Media & Enroll Action Panel */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#DCE7DD]/20 bg-[#F8F5EF] text-[#202722]">
                  <div className="relative aspect-[16/10] w-full bg-[#0A1E19]">
                    <SafeImage
                      src={course.thumbnail}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                    {previewLesson && (
                      <button
                        type="button"
                        onClick={() => setPreviewOpen(true)}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A1E19]/45 text-[#F8F5EF] transition-colors hover:bg-[#0A1E19]/60"
                      >
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C47B50] text-[#F8F5EF] shadow-lg">
                          <Play className="h-6 w-6 fill-current ml-0.5" />
                        </span>
                        <span className="mt-2.5 text-xs font-medium tracking-wide">
                          Watch Preview Lesson ({previewLesson.durationMinutes} min)
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="font-mono text-3xl font-semibold text-[#102D26] tabular-nums">
                          ${course.price}
                        </span>
                        <span className="ml-2 text-xs text-[#555E58]">lifetime access</span>
                      </div>
                      <span className="text-xs font-medium text-[#555E58]">
                        Included in Studio Pass
                      </span>
                    </div>

                    <div className="mt-5 flex gap-2.5">
                      <button
                        type="button"
                        onClick={handleEnrollOrStart}
                        className="flex-1 rounded-lg bg-[#102D26] px-5 py-3 text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#1A4238]"
                      >
                        {isEnrolled ? 'Continue Learning' : 'Enroll Now'}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaveCourse(course.id)}
                        aria-label={isSaved ? 'Remove from saved' : 'Save course'}
                        className={`flex h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
                          isSaved
                            ? 'border-[#C47B50] bg-[#C47B50] text-[#F8F5EF]'
                            : 'border-[#D8D1C5] bg-white text-[#102D26] hover:bg-[#EFEAE0]'
                        }`}
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <ul className="mt-5 space-y-2 border-t border-[#E5E0D6] pt-4 text-xs text-[#555E58]">
                      <li>Full curriculum ({totalLessons} structured HD video lessons)</li>
                      <li>Annotated PDF scores & practice backing tracks</li>
                      <li>Verified MelodySpace completion certificate</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Detail Content */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              {/* About & Learning Objectives */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#102D26]">
                  About this Course
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#202722]/90">
                  {course.description}
                </p>

                <div className="mt-8 rounded-xl border border-[#E5E0D6] bg-white p-6">
                  <h3 className="font-serif text-lg font-medium text-[#102D26]">
                    What You Will Master
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {course.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2.5 text-sm text-[#202722]/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C47B50]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Curriculum */}
              <div>
                <div className="flex items-baseline justify-between mb-4">
                  <h2 className="font-serif text-2xl font-medium text-[#102D26]">
                    Course Curriculum
                  </h2>
                  <span className="text-xs text-[#555E58] tabular-nums">
                    {course.modules.length} modules · {totalLessons} lessons · {course.durationHours} hrs
                  </span>
                </div>

                <div className="space-y-4">
                  {course.modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="overflow-hidden rounded-xl border border-[#E5E0D6] bg-white"
                    >
                      <div className="border-b border-[#EFEAE0] bg-[#F8F5EF]/70 px-5 py-3.5">
                        <h3 className="font-sans text-sm font-semibold text-[#102D26]">
                          {mod.title}
                        </h3>
                      </div>
                      <ul className="divide-y divide-[#EFEAE0]">
                        {mod.lessons.map((lesson) => (
                          <li
                            key={lesson.id}
                            className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
                          >
                            <div className="min-w-0">
                              <p className="font-medium text-[#202722]">{lesson.title}</p>
                              <p className="mt-0.5 text-xs text-[#555E58] line-clamp-1">
                                {lesson.description}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              {lesson.isPreview && (
                                <button
                                  type="button"
                                  onClick={() => setPreviewOpen(true)}
                                  className="text-xs font-medium text-[#C47B50] hover:underline"
                                >
                                  Preview
                                </button>
                              )}
                              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#555E58] tabular-nums">
                                <Clock className="h-3.5 w-3.5" />
                                {lesson.durationMinutes}m
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Student Reviews */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#102D26] mb-4">
                  Student Reviews
                </h2>
                {course.reviews.length === 0 ? (
                  <p className="rounded-xl border border-[#E5E0D6] bg-white p-6 text-sm text-[#555E58]">
                    Recently published cohort—be among the first students to share a review after completing Module 1.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {course.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded-xl border border-[#E5E0D6] bg-white p-5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-[#102D26]">{rev.studentName}</p>
                            <p className="text-xs text-[#555E58]">{rev.studentRole} · {rev.date}</p>
                          </div>
                          <div className="flex items-center gap-1 text-[#C47B50] text-xs font-mono">
                            <Star className="h-3.5 w-3.5 fill-current" />
                            <span>{rev.rating}.0</span>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#202722]/90">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Instructor Profile Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
                <p className="text-xs font-medium text-[#C47B50]">Your Instructor</p>
                <div className="mt-4 flex items-center gap-3.5">
                  <SafeImage
                    src={course.instructorAvatar}
                    alt={course.instructorName}
                    className="h-14 w-14 rounded-full object-cover border border-[#E5E0D6]"
                  />
                  <div>
                    <h3 className="font-serif text-lg font-medium text-[#102D26]">
                      {course.instructorName}
                    </h3>
                    <p className="text-xs text-[#555E58]">{course.instructorTitle}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#555E58]">
                  {course.instructorBio}
                </p>
                <div className="mt-5 border-t border-[#EFEAE0] pt-4 text-xs text-[#555E58] flex items-center justify-between tabular-nums">
                  <span>{course.enrolledCount.toLocaleString()} students taught</span>
                  <span>{course.rating.toFixed(1)} rating</span>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      {/* Preview Lesson Modal */}
      {previewOpen && previewLesson && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview: ${previewLesson.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1E19]/80 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#1A4238] bg-[#102D26] text-[#F8F5EF] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1A4238] px-5 py-4">
              <div>
                <p className="text-xs text-[#C47B50]">Free Lesson Preview</p>
                <h3 className="font-serif text-lg font-medium">{previewLesson.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#1A4238]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-xl border border-[#DCE7DD]/15 bg-[#0A1E19] p-6 text-center">
                <SafeImage
                  src={course.thumbnail}
                  alt={previewLesson.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-30"
                />
                <div className="relative z-10 space-y-3">
                  <p className="font-serif text-xl text-[#F8F5EF]">
                    {course.instructorName} · {previewLesson.durationMinutes} min HD Studio Lesson
                  </p>
                  <p className="mx-auto max-w-md text-xs text-[#DCE7DD]/90 leading-relaxed">
                    {previewLesson.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => playChord([261.63, 329.63, 392.0, 523.25])}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#C47B50] px-4 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#A86239]"
                  >
                    <Volume2 className="h-4 w-4" />
                    Audition Lesson Harmonic Example
                  </button>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="rounded-lg border border-[#DCE7DD]/25 px-4 py-2 text-sm text-[#DCE7DD]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewOpen(false);
                    handleEnrollOrStart();
                  }}
                  className="rounded-lg bg-[#C47B50] px-5 py-2 text-sm font-medium text-[#F8F5EF] hover:bg-[#A86239]"
                >
                  {isEnrolled ? 'Open Full Lesson Player' : 'Enroll & Unlock Full Course'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
