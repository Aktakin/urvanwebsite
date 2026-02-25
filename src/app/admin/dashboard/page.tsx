'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Shield, 
  LogOut, 
  BookOpen, 
  Video, 
  Users, 
  TrendingUp,
  ChevronRight,
  Upload,
  CheckCircle,
  Clock,
  PlayCircle
} from 'lucide-react';
import { useAdminStore } from '@/store/adminStore';
import { modules } from '@/data/courses';

export default function AdminDashboard() {
  const router = useRouter();
  const { isAdmin, adminLogout, courseVideos } = useAdminStore();

  useEffect(() => {
    if (!isAdmin) {
      router.push('/admin');
    }
  }, [isAdmin, router]);

  if (!isAdmin) {
    return null;
  }

  const handleLogout = () => {
    adminLogout();
    router.push('/admin');
  };

  // Calculate stats
  const totalCourses = modules.reduce((acc, m) => acc + m.courses.length, 0);
  const totalLessons = modules.reduce(
    (acc, m) => acc + m.courses.reduce((a, c) => a + c.lessons.length, 0),
    0
  );
  const uploadedVideos = Object.values(courseVideos).reduce(
    (acc, course) => acc + Object.keys(course).length,
    0
  );
  const totalStudents = modules.reduce((acc, m) => acc + m.totalStudents, 0);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-12"
        >
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-gray-400">Manage courses and upload video content</p>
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
                <PlayCircle className="w-5 h-5 text-purple-400" />
              </div>
            </div>
            <p className="font-display text-2xl font-bold text-white">{totalLessons}</p>
            <p className="text-gray-500 text-sm">Total Lessons</p>
          </div>

          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Video className="w-5 h-5 text-green-400" />
              </div>
            </div>
            <p className="font-display text-2xl font-bold text-white">{uploadedVideos}</p>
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/admin/courses">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-6 bg-gradient-to-br from-urvan-500/20 to-urvan-600/20 rounded-xl border border-urvan-300/20 cursor-pointer group"
              >
                <Upload className="w-8 h-8 text-urvan-300 mb-4" />
                <h3 className="font-display font-semibold text-white mb-2">Upload Videos</h3>
                <p className="text-gray-400 text-sm">Add video content to courses</p>
                <ChevronRight className="w-5 h-5 text-urvan-300 mt-4 group-hover:translate-x-2 transition-transform" />
              </motion.div>
            </Link>

            <Link href="/admin/courses">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-6 bg-gradient-to-br from-purple-500/20 to-pink-600/20 rounded-xl border border-purple-300/20 cursor-pointer group"
              >
                <BookOpen className="w-8 h-8 text-purple-300 mb-4" />
                <h3 className="font-display font-semibold text-white mb-2">Manage Courses</h3>
                <p className="text-gray-400 text-sm">View and edit all courses</p>
                <ChevronRight className="w-5 h-5 text-purple-300 mt-4 group-hover:translate-x-2 transition-transform" />
              </motion.div>
            </Link>

            <Link href="/modules">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-6 bg-gradient-to-br from-green-500/20 to-emerald-600/20 rounded-xl border border-green-300/20 cursor-pointer group"
              >
                <TrendingUp className="w-8 h-8 text-green-300 mb-4" />
                <h3 className="font-display font-semibold text-white mb-2">View Live Site</h3>
                <p className="text-gray-400 text-sm">Preview public modules</p>
                <ChevronRight className="w-5 h-5 text-green-300 mt-4 group-hover:translate-x-2 transition-transform" />
              </motion.div>
            </Link>
          </div>
        </motion.div>

        {/* Modules Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="font-display text-xl font-bold text-white mb-6">Modules Overview</h2>
          <div className="space-y-4">
            {modules.map((module, index) => {
              const moduleLessons = module.courses.reduce((acc, c) => acc + c.lessons.length, 0);
              const moduleUploaded = module.courses.reduce((acc, course) => {
                const uploaded = courseVideos[course.id] ? Object.keys(courseVideos[course.id]).length : 0;
                return acc + uploaded;
              }, 0);
              const progress = moduleLessons > 0 ? Math.round((moduleUploaded / moduleLessons) * 100) : 0;

              return (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Link href={`/admin/courses?module=${module.id}`}>
                    <div className="group p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-urvan-300/30 transition-all cursor-pointer">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-urvan-400 to-urvan-600 flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-display font-semibold text-white group-hover:text-urvan-200 transition-colors">
                              {module.title}
                            </h3>
                            <p className="text-gray-500 text-sm">{module.courses.length} courses</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-white font-medium">{moduleUploaded}/{moduleLessons}</p>
                            <p className="text-gray-500 text-sm">videos uploaded</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-urvan-300 group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                      <div className="progress-bar">
                        <motion.div
                          className="progress-bar-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                        />
                      </div>
                      <p className="text-gray-500 text-xs mt-2">{progress}% complete</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

