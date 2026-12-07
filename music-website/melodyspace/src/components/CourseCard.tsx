import { Link } from 'react-router-dom';
import { Bookmark, Star } from 'lucide-react';
import type { Course } from '@/src/types';
import { useApp } from '@/src/context/AppContext';
import { SafeImage } from '@/src/components/SafeImage';

interface CourseCardProps {
  course: Course;
  compact?: boolean;
}

export function CourseCard({ course, compact = false }: CourseCardProps) {
  const { savedCourseIds, toggleSaveCourse } = useApp();
  const isSaved = savedCourseIds.includes(course.id);
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E0D6] bg-white transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102D26]">
        <Link to={`/courses/${course.id}`} className="block h-full w-full">
          <SafeImage
            src={course.thumbnail}
            alt={course.title}
            fallbackLabel={course.category}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleSaveCourse(course.id)}
          aria-label={isSaved ? `Remove ${course.title} from saved courses` : `Save ${course.title}`}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
            isSaved
              ? 'border-[#C47B50] bg-[#C47B50] text-[#F8F5EF]'
              : 'border-white/30 bg-[#102D26]/75 text-[#F8F5EF] hover:bg-[#102D26]'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className={`flex flex-1 flex-col ${compact ? 'p-4' : 'p-5'}`}>
        {/* Clean unboxed metadata kicker (zero pills) */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#555E58]">
          <span className="text-[#C47B50]">{course.category}</span>
          <span aria-hidden="true">·</span>
          <span>{course.level}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{course.durationHours} hrs</span>
        </div>

        <Link to={`/courses/${course.id}`} className="mt-2 block">
          <h3 className="font-serif text-lg font-medium leading-snug text-[#202722] transition-colors group-hover:text-[#102D26] line-clamp-2">
            {course.title}
          </h3>
        </Link>

        <div className="mt-3 flex items-center gap-2.5">
          <SafeImage
            src={course.instructorAvatar}
            alt={course.instructorName}
            className="h-7 w-7 rounded-full object-cover border border-[#E5E0D6]"
          />
          <span className="text-xs font-medium text-[#202722]/85 truncate">
            {course.instructorName}
          </span>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-[#EFEAE0] pt-3.5 text-xs text-[#555E58]">
            <div className="flex items-center gap-2 tabular-nums">
              <span className="inline-flex items-center gap-1 font-semibold text-[#202722]">
                <Star className="h-3.5 w-3.5 fill-[#C47B50] text-[#C47B50]" />
                {course.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{totalLessons} lessons</span>
            </div>
            <span className="font-mono text-sm font-semibold text-[#102D26] tabular-nums">
              ${course.price}
            </span>
          </div>

          <Link
            to={`/courses/${course.id}`}
            className="mt-3.5 flex w-full items-center justify-center rounded-lg border border-[#102D26] px-4 py-2 text-sm font-medium text-[#102D26] transition-colors hover:bg-[#102D26] hover:text-[#F8F5EF]"
          >
            View Course
          </Link>
        </div>
      </div>
    </article>
  );
}
