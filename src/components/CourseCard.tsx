'use client';

import { memo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, Users, Star, BookOpen, ChevronRight } from 'lucide-react';
import { Course } from '@/types';

interface CourseCardProps {
  course: Course;
  index: number;
  moduleId: string;
  showSkills?: boolean;
}

const levelColors: Record<string, { bg: string; text: string }> = {
  Beginner: { bg: 'bg-green-500/20', text: 'text-green-400' },
  Intermediate: { bg: 'bg-yellow-500/20', text: 'text-yellow-400' },
  Advanced: { bg: 'bg-red-500/20', text: 'text-red-400' },
};

export const CourseCard = memo(({ course, index, moduleId, showSkills = true }: CourseCardProps) => {
  const levelStyle = levelColors[course.level] || levelColors.Beginner;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link href={`/modules/${moduleId}/courses/${course.id}`}>
        <motion.div
          whileHover={{ x: 8 }}
          className="group relative bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-urvan-300/30 p-6 transition-all duration-300 overflow-hidden"
        >
          {/* Progress Line Decoration */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-urvan-300 to-urvan-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Course Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${levelStyle.bg} ${levelStyle.text}`}>
                  {course.level}
                </span>
                <span className="flex items-center space-x-1 text-gray-400 text-sm">
                  <Clock size={14} />
                  <span>{course.duration}</span>
                </span>
              </div>
              
              <h3 className="font-display font-bold text-lg text-white group-hover:text-urvan-200 transition-colors mb-2">
                {course.title}
              </h3>
              
              <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                {course.description}
              </p>
              
              {showSkills && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {course.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-urvan-500/10 text-urvan-200 text-xs rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
              
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <div className="flex items-center space-x-1">
                  <BookOpen size={14} />
                  <span>{course.lessons.length} lessons</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users size={14} />
                  <span>{course.totalStudents.toLocaleString()} students</span>
                </div>
                <div className="flex items-center space-x-1 text-yellow-400">
                  <Star size={14} fill="currentColor" />
                  <span>{course.rating}</span>
                </div>
              </div>
            </div>
            
            {/* Arrow */}
            <motion.div
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-urvan-500/20 text-urvan-200 group-hover:bg-urvan-500/40 transition-colors"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronRight size={20} />
            </motion.div>
          </div>
          
          {/* Instructor */}
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-urvan-300 to-urvan-500" />
            <span className="text-sm text-gray-400">
              Instructor: <span className="text-white">{course.instructor}</span>
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
});

CourseCard.displayName = 'CourseCard';


