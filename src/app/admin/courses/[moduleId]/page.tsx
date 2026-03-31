'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  BookOpen,
  ChevronRight,
  Video,
  CheckCircle,
  Clock,
  Shield,
  Network,
  Cloud,
  Brain,
  GitBranch,
  Code
} from 'lucide-react';
import { useAdminStore } from '@/store/adminStore';
import { useCourseStore } from '@/store/courseStore';
import { getModuleById } from '@/data/courses';

const iconMap: Record<string, any> = {
  Shield,
  Network,
  Cloud,
  Brain,
  GitBranch,
  Code,
};

const colorMap: Record<string, { color: string; bg: string; border: string; gradient: string }> = {
  'module-cybersecurity': { color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30', gradient: 'from-green-500 to-emerald-600' },
  'module-networking': { color: 'text-cyan-400', bg: 'bg-cyan-500/20', border: 'border-cyan-500/30', gradient: 'from-cyan-500 to-blue-600' },
  'module-cloud': { color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30', gradient: 'from-orange-500 to-red-600' },
  'module-ai': { color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30', gradient: 'from-purple-500 to-pink-600' },
  'module-devops': { color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30', gradient: 'from-yellow-500 to-amber-600' },
  'module-programming': { color: 'text-pink-400', bg: 'bg-pink-500/20', border: 'border-pink-500/30', gradient: 'from-pink-500 to-rose-600' },
};

export default function AdminModuleCoursesPage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = params.moduleId as string;
  const { isAdmin } = useAdminStore();
  const { uploadedVideos } = useCourseStore();

  const module = getModuleById(moduleId);

  useEffect(() => {
    if (!isAdmin) {
      router.push('/admin/login');
    }
  }, [isAdmin, router]);

  if (!isAdmin) {
    return null;
  }

  if (!module) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-white mb-4">Module Not Found</h1>
          <Link href="/admin/courses" className="text-urvan-200 hover:text-urvan-100">
            ← Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const Icon = iconMap[module.icon] || Shield;
  const colors = colorMap[module.colorClass] || colorMap['module-cybersecurity'];

  const totalLessons = module.courses.reduce((acc, course) => acc + course.lessons.length, 0);
  const uploadedCount = module.courses.reduce((acc, course) => {
    return acc + course.lessons.filter(lesson => {
      const key = `${course.id}-${lesson.id}`;
      return uploadedVideos[key];
    }).length;
  }, 0);

  return (
    <div className="min-h-screen pt-4 sm:pt-6 pb-16 px-3 sm:px-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href="/admin/courses"
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            <span>Back to All Courses</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${colors.gradient} p-0.5`}>
              <div className="w-full h-full rounded-xl bg-black/60 flex items-center justify-center">
                <Icon className={`w-8 h-8 ${colors.color}`} />
              </div>
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-white">{module.title}</h1>
              <p className="text-gray-400">Manage {module.courses.length} courses</p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          <div className={`p-4 ${colors.bg} rounded-xl ${colors.border} border`}>
            <p className={`text-2xl font-display font-bold ${colors.color}`}>{module.courses.length}</p>
            <p className="text-gray-400 text-sm">Courses</p>
          </div>
          <div className={`p-4 ${colors.bg} rounded-xl ${colors.border} border`}>
            <p className={`text-2xl font-display font-bold ${colors.color}`}>{totalLessons}</p>
            <p className="text-gray-400 text-sm">Total Lessons</p>
          </div>
          <div className={`p-4 ${colors.bg} rounded-xl ${colors.border} border`}>
            <p className={`text-2xl font-display font-bold ${colors.color}`}>{uploadedCount}/{totalLessons}</p>
            <p className="text-gray-400 text-sm">Videos Uploaded</p>
          </div>
        </motion.div>

        {/* Courses List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {module.courses.map((course, index) => {
            const courseUploadedCount = course.lessons.filter(lesson => {
              const key = `${course.id}-${lesson.id}`;
              return uploadedVideos[key];
            }).length;
            const isComplete = courseUploadedCount === course.lessons.length;
            const progress = (courseUploadedCount / course.lessons.length) * 100;

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Link href={`/admin/courses/${moduleId}/${course.id}`}>
                  <div className={`group urvan-card urvan-card--interactive cursor-pointer p-6 transition-colors hover:bg-white/[0.04] ${colors.border}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-display font-bold text-xl text-white group-hover:text-urvan-200 transition-colors">
                            {course.title}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            course.level === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                            course.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {course.level}
                          </span>
                          {isComplete && (
                            <span className="flex items-center space-x-1 text-green-400 text-sm">
                              <CheckCircle size={16} />
                              <span>Complete</span>
                            </span>
                          )}
                        </div>
                        <p className="text-gray-400 mb-4">{course.description}</p>

                        <div className="flex items-center space-x-6 text-sm text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Video size={16} />
                            <span>{course.lessons.filter(l => l.type === 'video').length} Videos</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock size={16} />
                            <span>{course.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <BookOpen size={16} />
                            <span>{course.lessons.length} Lessons</span>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-4 space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-400">Upload Progress</span>
                            <span className={colors.color}>{courseUploadedCount}/{course.lessons.length} videos</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full bg-gradient-to-r ${colors.gradient}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                            />
                          </div>
                        </div>
                      </div>

                      <ChevronRight className="w-6 h-6 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0 ml-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}




