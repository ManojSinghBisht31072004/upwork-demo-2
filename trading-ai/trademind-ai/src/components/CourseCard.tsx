import {ArrowRight, Bookmark, Star} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useAppState} from '@/context/AppContext';
import type {Course} from '@/types';

interface CourseCardProps {
  course: Course;
  showProgress?: boolean;
}

export default function CourseCard({course, showProgress = false}: CourseCardProps) {
  const {savedCourseIds, toggleSavedCourse, completedLessonIds} = useAppState();
  const isSaved = savedCourseIds.includes(course.id);

  const completedInCourse = course.lessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const progressPct = Math.round((completedInCourse / course.lessons.length) * 100);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0D1722] transition-colors hover:border-[#39F05A]/40">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070D14]">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1722] via-transparent to-transparent opacity-80" />
        <button
          type="button"
          onClick={() => toggleSavedCourse(course.id)}
          aria-label={isSaved ? `Remove ${course.title} from saved courses` : `Save ${course.title}`}
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
            isSaved
              ? 'border-[#39F05A]/60 bg-[#070D14]/90 text-[#39F05A]'
              : 'border-white/15 bg-[#070D14]/80 text-slate-300 hover:text-white'
          }`}
        >
          <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
          <span
            className={
              course.level === 'Beginner'
                ? 'text-[#39F05A]'
                : course.level === 'Intermediate'
                ? 'text-[#16C8F5]'
                : 'text-amber-400'
            }
          >
            {course.level}
          </span>
          <span aria-hidden="true">·</span>
          <span>{course.duration}</span>
          <span aria-hidden="true">·</span>
          <span>{course.lessonsCount} modules</span>
        </div>

        <h3 className="mt-2 font-display text-lg font-semibold text-white">
          <Link
            to={`/courses/${course.id}`}
            className="hover:text-[#39F05A] transition-colors"
          >
            {course.title}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
          {course.shortDescription}
        </p>

        {showProgress && (
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs text-slate-400 tabular-nums">
              <span>Course Progress</span>
              <span className="text-slate-200">{progressPct}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#39F05A] transition-all"
                style={{width: `${progressPct}%`}}
              />
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
          <div className="flex items-center gap-1.5 text-slate-300 tabular-nums">
            <Star className="h-3.5 w-3.5 text-amber-400" fill="currentColor" />
            <span className="font-semibold text-white">{course.rating.toFixed(1)}</span>
            <span className="text-slate-500">({course.learnersCount})</span>
          </div>

          <Link
            to={`/courses/${course.id}`}
            className="inline-flex items-center gap-1 font-semibold text-[#39F05A] hover:text-[#2CD84C] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Course</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
