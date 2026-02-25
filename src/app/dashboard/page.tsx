'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Trophy, 
  Clock, 
  TrendingUp, 
  Play, 
  ChevronRight,
  Target,
  Flame,
  Calendar,
  Star
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { modules, getCourseByIdWithModule } from '@/data/courses';

export default function Dashboard() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/signin');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return null;
  }

  const enrolledCourseDetails = user.enrolledCourses.map((courseId) => {
    const result = getCourseByIdWithModule(courseId);
    if (result && result.course) {
      const completedLessons = user.completedLessons.filter((lessonId) =>
        result.course.lessons.some((l: any) => l.id === lessonId)
      ).length;
      const progress = Math.round((completedLessons / result.course.lessons.length) * 100);
      return { ...result, progress, completedLessons };
    }
    return null;
  }).filter(Boolean);

  const totalLessonsCompleted = user.completedLessons.length;
  const streakDays = 7; // Placeholder for streak feature

  const recommendedCourses = modules
    .flatMap((m) => m.courses.map((c) => ({ ...c, moduleId: m.id, moduleTitle: m.title })))
    .filter((c) => !user.enrolledCourses.includes(c.id))
    .slice(0, 3);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
            Welcome back, <span className="text-gradient">{user.name.split(' ')[0]}</span>!
          </h1>
          <p className="text-gray-400">Continue your learning journey where you left off.</p>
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
              <span className="text-gray-400 text-sm">Enrolled</span>
            </div>
            <p className="font-display text-2xl font-bold text-white">{user.enrolledCourses.length}</p>
            <p className="text-gray-500 text-sm">Courses</p>
          </div>

          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-green-400" />
              </div>
              <span className="text-gray-400 text-sm">Completed</span>
            </div>
            <p className="font-display text-2xl font-bold text-white">{totalLessonsCompleted}</p>
            <p className="text-gray-500 text-sm">Lessons</p>
          </div>

          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-400" />
              </div>
              <span className="text-gray-400 text-sm">Streak</span>
            </div>
            <p className="font-display text-2xl font-bold text-white">{streakDays}</p>
            <p className="text-gray-500 text-sm">Days</p>
          </div>

          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-gray-400 text-sm">Progress</span>
            </div>
            <p className="font-display text-2xl font-bold text-white">
              {enrolledCourseDetails.length > 0
                ? Math.round(
                    enrolledCourseDetails.reduce((acc, c: any) => acc + c.progress, 0) /
                      enrolledCourseDetails.length
                  )
                : 0}%
            </p>
            <p className="text-gray-500 text-sm">Average</p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-bold text-white">Continue Learning</h2>
                <Link
                  href="/modules"
                  className="text-urvan-200 hover:text-urvan-100 text-sm flex items-center space-x-1"
                >
                  <span>View all</span>
                  <ChevronRight size={16} />
                </Link>
              </div>

              {enrolledCourseDetails.length > 0 ? (
                <div className="space-y-4">
                  {enrolledCourseDetails.map((item: any, index) => (
                    <motion.div
                      key={item.course.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <Link href={`/modules/${item.module.id}/courses/${item.course.id}`}>
                        <div className="group p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-urvan-300/30 transition-all">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <span className="text-urvan-200 text-xs font-medium">{item.module.title}</span>
                              <h3 className="font-display font-semibold text-white text-lg group-hover:text-urvan-200 transition-colors">
                                {item.course.title}
                              </h3>
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="w-12 h-12 rounded-full bg-urvan-500/30 flex items-center justify-center text-urvan-200 group-hover:bg-urvan-500/50 transition-colors"
                            >
                              <Play size={20} fill="currentColor" />
                            </motion.button>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-400">
                                {item.completedLessons} of {item.course.lessons.length} lessons
                              </span>
                              <span className="text-urvan-200 font-medium">{item.progress}%</span>
                            </div>
                            <div className="progress-bar">
                              <motion.div
                                className="progress-bar-fill"
                                initial={{ width: 0 }}
                                animate={{ width: `${item.progress}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                              />
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-12 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                  <BookOpen className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                  <h3 className="font-display font-semibold text-white mb-2">No courses enrolled yet</h3>
                  <p className="text-gray-400 mb-6">Start your learning journey by enrolling in a course.</p>
                  <Link href="/modules">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-gradient-to-r from-urvan-400 to-urvan-500 text-white font-semibold rounded-lg"
                    >
                      Browse Courses
                    </motion.button>
                  </Link>
                </div>
              )}
            </motion.section>

            {/* Recommended Courses */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="font-display text-xl font-bold text-white mb-6">Recommended For You</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {recommendedCourses.map((course: any, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <Link href={`/modules/${course.moduleId}/courses/${course.id}`}>
                      <div className="group p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-urvan-300/30 transition-all h-full">
                        <span className="text-xs font-medium text-gray-400">{course.moduleTitle}</span>
                        <h3 className="font-display font-semibold text-white mb-2 group-hover:text-urvan-200 transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-gray-400 text-sm line-clamp-2 mb-4">{course.description}</p>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">{course.duration}</span>
                          <div className="flex items-center space-x-1 text-yellow-400">
                            <Star size={14} fill="currentColor" />
                            <span>{course.rating}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
            >
              <h3 className="font-display font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link href="/modules">
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="w-10 h-10 rounded-lg bg-urvan-500/20 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-urvan-300" />
                    </div>
                    <span className="text-gray-300 group-hover:text-white transition-colors">Browse Modules</span>
                  </div>
                </Link>
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors">View Certificates</span>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors">View Progress</span>
                </div>
              </div>
            </motion.div>

            {/* Learning Schedule */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
            >
              <div className="flex items-center space-x-2 mb-4">
                <Calendar className="w-5 h-5 text-urvan-300" />
                <h3 className="font-display font-semibold text-white">This Week</h3>
              </div>
              <div className="space-y-3">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                  const isActive = i < 5;
                  const isToday = i === new Date().getDay() - 1;
                  return (
                    <div key={day} className="flex items-center space-x-3">
                      <span className={`text-sm w-8 ${isToday ? 'text-urvan-200 font-bold' : 'text-gray-500'}`}>
                        {day}
                      </span>
                      <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                        {isActive && (
                          <motion.div
                            className="h-full bg-gradient-to-r from-urvan-400 to-urvan-300 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.random() * 60 + 40}%` }}
                            transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Achievement Banner */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="p-6 bg-gradient-to-br from-urvan-500/20 to-urvan-600/20 backdrop-blur-sm rounded-xl border border-urvan-300/20 relative overflow-hidden"
            >
              <motion.div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-urvan-400/20 blur-2xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <Trophy className="w-10 h-10 text-yellow-400 mb-3" />
              <h3 className="font-display font-semibold text-white mb-1">Keep it up!</h3>
              <p className="text-gray-300 text-sm">
                You&apos;re on a {streakDays}-day streak. Complete today&apos;s lesson to keep it going!
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}



