'use client';

import { memo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, Users, Star, BookOpen, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Course } from '@/types';

interface CourseCardProps {
  course: Course;
  index: number;
  moduleId: string;
  showSkills?: boolean;
}

const levelStyles: Record<string, { pill: string; dot: string }> = {
  Beginner: {
    pill: 'border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-300/95',
    dot: 'bg-emerald-400',
  },
  Intermediate: {
    pill: 'border-amber-500/25 bg-amber-500/[0.08] text-amber-200/95',
    dot: 'bg-amber-400',
  },
  Advanced: {
    pill: 'border-rose-500/25 bg-rose-500/[0.08] text-rose-300/95',
    dot: 'bg-rose-400',
  },
};

export const CourseCard = memo(({ course, index, moduleId, showSkills = true }: CourseCardProps) => {
  const level = levelStyles[course.level] || levelStyles.Beginner;
  const initials = course.instructor
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/modules/${moduleId}/courses/${course.id}`} className="block h-full">
        <motion.article
          className="group relative flex h-full min-w-0 flex-col overflow-hidden urvan-card urvan-card--interactive p-5 sm:p-6"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-urvan-400/[0.06] blur-3xl transition-opacity duration-500 group-hover:bg-urvan-400/[0.1]"
            aria-hidden
          />

          {/* Accent rail */}
          <div
            className="absolute left-0 top-6 bottom-6 w-px bg-gradient-to-b from-transparent via-urvan-400/40 to-transparent opacity-40 group-hover:via-urvan-300/60 group-hover:opacity-80 transition-all duration-300"
            aria-hidden
          />

          <div className="relative flex flex-1 flex-col gap-4 pl-3 sm:pl-4">
            {/* Header row */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${level.pill}`}
                >
                  <span className={`h-1 w-1 rounded-full ${level.dot}`} aria-hidden />
                  {course.level}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-gray-600" strokeWidth={1.75} />
                  {course.duration}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 transition-colors group-hover:text-urvan-200/90 md:hidden">
                Open
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-urvan-100 sm:text-xl">
                {course.title}
              </h3>
            </div>

            {showSkills && course.skills.length > 0 && (
              <ul className="flex flex-wrap gap-1.5" aria-label="Skills covered">
                {course.skills.slice(0, 4).map((skill) => (
                  <li
                    key={skill}
                    className="rounded border border-white/[0.08] bg-black/20 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-gray-400 transition-colors group-hover:border-white/12 group-hover:text-gray-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            )}

            {/* Metrics */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4 text-xs text-gray-500 sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <BookOpen className="h-3.5 w-3.5 shrink-0 text-gray-600" strokeWidth={1.75} />
                <span className="text-gray-400">{course.lessons.length}</span>
                <span className="hidden sm:inline">lessons</span>
              </span>
              <span className="hidden h-3 w-px bg-white/10 sm:block" aria-hidden />
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Users className="h-3.5 w-3.5 shrink-0 text-gray-600" strokeWidth={1.75} />
                {course.totalStudents.toLocaleString()}
                <span className="text-gray-500">enrolled</span>
              </span>
              <span className="hidden h-3 w-px bg-white/10 sm:block" aria-hidden />
              <span className="inline-flex items-center gap-1.5 text-amber-200/80 tabular-nums">
                <Star className="h-3.5 w-3.5 shrink-0 fill-amber-400/90 text-amber-400/90" strokeWidth={0} />
                {course.rating}
              </span>
            </div>

            {/* Instructor + CTA */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-urvan-500/30 to-urvan-700/40 font-mono text-[11px] font-semibold text-urvan-100"
                  aria-hidden
                >
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Instructor</p>
                  <p className="truncate text-sm font-medium text-gray-200">{course.instructor}</p>
                </div>
              </div>
              <span className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-urvan-200/90 transition-all duration-200 group-hover:border-urvan-400/25 group-hover:bg-urvan-500/10 md:inline-flex">
                View course
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
              </span>
            </div>
          </div>
        </motion.article>
      </Link>
    </motion.div>
  );
});

CourseCard.displayName = 'CourseCard';
