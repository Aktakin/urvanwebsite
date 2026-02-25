'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  BookOpen,
  ChevronRight,
  Video,
  CheckCircle,
  Clock
} from 'lucide-react';
import { useAdminStore } from '@/store/adminStore';
import { useCourseStore } from '@/store/courseStore';
import { modules } from '@/data/courses';

const colorMap: Record<string, { color: string; bg: string; border: string }> = {
  'module-cybersecurity': { color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
  'module-networking': { color: 'text-cyan-400', bg: 'bg-cyan-500/20', border: 'border-cyan-500/30' },
  'module-cloud': { color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' },
  'module-ai': { color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30' },
  'module-devops': { color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
  'module-programming': { color: 'text-pink-400', bg: 'bg-pink-500/20', border: 'border-pink-500/30' },
};

export default function AdminCoursesPage() {
  const router = useRouter();
  const { isAdmin } = useAdminStore();
  const { uploadedVideos } = useCourseStore();

  useEffect(() => {
    if (!isAdmin) {
      router.push('/admin/login');
    }
  }, [isAdmin, router]);

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href="/admin"
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="font-display text-3xl font-bold text-white">All Courses</h1>
          <p className="text-gray-400">Select a module to manage its courses and videos</p>
        </motion.div>

        {/* Modules and Courses */}
        <div className="space-y-8">
          {modules.map((module, moduleIndex) => {
            const colors = colorMap[module.colorClass] || colorMap['module-cybersecurity'];
            
            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: moduleIndex * 0.1 }}
                className={`p-6 bg-white/5 backdrop-blur-sm rounded-2xl border ${colors.border}`}
              >
                {/* Module Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center`}>
                      <BookOpen className={`w-6 h-6 ${colors.color}`} />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl text-white">{module.title}</h2>
                      <p className="text-gray-400 text-sm">{module.courses.length} courses</p>
                    </div>
                  </div>
                  <Link href={`/admin/courses/${module.id}`}>
                    <button className={`px-4 py-2 ${colors.bg} ${colors.color} rounded-lg hover:opacity-80 transition-opacity flex items-center space-x-2`}>
                      <span>Manage All</span>
                      <ChevronRight size={16} />
                    </button>
                  </Link>
                </div>

                {/* Courses Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {module.courses.map((course, courseIndex) => {
                    const uploadedCount = course.lessons.filter(lesson => {
                      const key = `${course.id}-${lesson.id}`;
                      return uploadedVideos[key];
                    }).length;
                    const isComplete = uploadedCount === course.lessons.length;

                    return (
                      <motion.div
                        key={course.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: moduleIndex * 0.1 + courseIndex * 0.05 }}
                      >
                        <Link href={`/admin/courses/${module.id}/${course.id}`}>
                          <div className="group p-4 bg-black/30 rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-white group-hover:text-urvan-200 transition-colors truncate">
                                  {course.title}
                                </h3>
                                <p className="text-gray-400 text-sm">{course.level}</p>
                              </div>
                              {isComplete ? (
                                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                              ) : (
                                <div className={`w-5 h-5 rounded-full border-2 ${colors.border} flex-shrink-0`} />
                              )}
                            </div>

                            <div className="flex items-center space-x-4 text-sm">
                              <div className="flex items-center space-x-1 text-gray-400">
                                <Video size={14} />
                                <span>{uploadedCount}/{course.lessons.length}</span>
                              </div>
                              <div className="flex items-center space-x-1 text-gray-400">
                                <Clock size={14} />
                                <span>{course.duration}</span>
                              </div>
                            </div>

                            {/* Mini Progress */}
                            <div className="mt-3 h-1 bg-white/10 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${isComplete ? 'bg-green-500' : colors.bg.replace('/20', '')}`}
                                style={{ width: `${(uploadedCount / course.lessons.length) * 100}%` }}
                              />
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
