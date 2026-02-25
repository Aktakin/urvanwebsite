'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Shield, 
  BookOpen, 
  Video, 
  Users, 
  TrendingUp,
  LogOut,
  ChevronRight,
  Upload,
  CheckCircle,
  Clock
} from 'lucide-react';
import { useAdminStore } from '@/store/adminStore';
import { useCourseStore } from '@/store/courseStore';
import { modules } from '@/data/courses';

const iconMap: Record<string, { color: string; bg: string }> = {
  'module-cybersecurity': { color: 'text-green-400', bg: 'bg-green-500/20' },
  'module-networking': { color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
  'module-cloud': { color: 'text-orange-400', bg: 'bg-orange-500/20' },
  'module-ai': { color: 'text-purple-400', bg: 'bg-purple-500/20' },
  'module-devops': { color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  'module-programming': { color: 'text-pink-400', bg: 'bg-pink-500/20' },
};

export default function AdminDashboard() {
  const router = useRouter();
  const { isAdmin, adminLogout } = useAdminStore();
  const { uploadedVideos } = useCourseStore();

  useEffect(() => {
    if (!isAdmin) {
      router.push('/admin/login');
    }
  }, [isAdmin, router]);

  if (!isAdmin) {
    return null;
  }

  const totalCourses = modules.reduce((acc, m) => acc + m.courses.length, 0);
  const totalLessons = modules.reduce((acc, m) => 
    acc + m.courses.reduce((c, course) => c + course.lessons.length, 0), 0
  );
  const uploadedCount = Object.keys(uploadedVideos).length;
  const totalStudents = modules.reduce((acc, m) => acc + m.totalStudents, 0);

  const handleLogout = () => {
    adminLogout();
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-12"
        >
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-gray-400">Manage courses, videos, and content</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-urvan-500/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-urvan-300" />
              </div>
            </div>
            <p className="font-display text-2xl font-bold text-white">{totalCourses}</p>
            <p className="text-gray-500 text-sm">Total Courses</p>
          </div>

          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Video className="w-5 h-5 text-purple-400" />
              </div>
            </div>
            <p className="font-display text-2xl font-bold text-white">{totalLessons}</p>
            <p className="text-gray-500 text-sm">Total Lessons</p>
          </div>

          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Upload className="w-5 h-5 text-green-400" />
              </div>
            </div>
            <p className="font-display text-2xl font-bold text-white">{uploadedCount}</p>
            <p className="text-gray-500 text-sm">Videos Uploaded</p>
          </div>

          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-orange-400" />
              </div>
            </div>
            <p className="font-display text-2xl font-bold text-white">{totalStudents.toLocaleString()}</p>
            <p className="text-gray-500 text-sm">Total Students</p>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="font-display text-xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/admin/courses">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-gradient-to-br from-urvan-500/20 to-urvan-600/20 rounded-xl border border-urvan-300/20 cursor-pointer group"
              >
                <Video className="w-8 h-8 text-urvan-300 mb-3" />
                <h3 className="font-semibold text-white mb-1 group-hover:text-urvan-200 transition-colors">
                  Upload Videos
                </h3>
                <p className="text-gray-400 text-sm">Add video content to courses</p>
              </motion.div>
            </Link>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-gradient-to-br from-green-500/20 to-emerald-600/20 rounded-xl border border-green-300/20 cursor-pointer group"
            >
              <TrendingUp className="w-8 h-8 text-green-400 mb-3" />
              <h3 className="font-semibold text-white mb-1 group-hover:text-green-300 transition-colors">
                View Analytics
              </h3>
              <p className="text-gray-400 text-sm">Track student progress</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-gradient-to-br from-purple-500/20 to-pink-600/20 rounded-xl border border-purple-300/20 cursor-pointer group"
            >
              <Users className="w-8 h-8 text-purple-400 mb-3" />
              <h3 className="font-semibold text-white mb-1 group-hover:text-purple-300 transition-colors">
                Manage Users
              </h3>
              <p className="text-gray-400 text-sm">View and manage students</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Modules Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="font-display text-xl font-bold text-white mb-6">Course Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modules.map((module, index) => {
              const colors = iconMap[module.colorClass] || iconMap['module-cybersecurity'];
              const moduleVideoCount = module.courses.reduce((acc, course) => {
                return acc + course.lessons.filter(lesson => {
                  const key = `${course.id}-${lesson.id}`;
                  return uploadedVideos[key];
                }).length;
              }, 0);
              const moduleTotalLessons = module.courses.reduce((acc, course) => acc + course.lessons.length, 0);

              return (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                >
                  <Link href={`/admin/courses/${module.id}`}>
                    <div className="group p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center`}>
                          <BookOpen className={`w-6 h-6 ${colors.color}`} />
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </div>
                      
                      <h3 className="font-display font-semibold text-white mb-1 group-hover:text-urvan-200 transition-colors">
                        {module.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4">{module.courses.length} courses</p>
                      
                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">Videos Uploaded</span>
                          <span className={colors.color}>{moduleVideoCount}/{moduleTotalLessons}</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${colors.bg.replace('/20', '')}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${(moduleVideoCount / moduleTotalLessons) * 100}%` }}
                            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                          />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <h2 className="font-display text-xl font-bold text-white mb-6">Recent Uploads</h2>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden">
            {Object.entries(uploadedVideos).length > 0 ? (
              <div className="divide-y divide-white/5">
                {Object.entries(uploadedVideos).slice(0, 5).map(([key, video]) => (
                  <div key={key} className="p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{video.lessonId}</p>
                        <p className="text-gray-400 text-sm">{video.courseId}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-400 text-sm">
                      <Clock size={14} />
                      <span>{new Date(video.uploadedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <Video className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">No videos uploaded yet</p>
                <Link href="/admin/courses">
                  <button className="mt-4 px-4 py-2 bg-urvan-500/30 text-urvan-200 rounded-lg hover:bg-urvan-500/50 transition-colors">
                    Start Uploading
                  </button>
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
