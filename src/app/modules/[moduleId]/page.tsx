'use client';

import { Suspense } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Users, 
  Star, 
  Clock, 
  BookOpen,
  Shield,
  Network,
  Cloud,
  Brain,
  GitBranch,
  Code,
  CheckCircle
} from 'lucide-react';
import { getModuleById } from '@/data/courses';
import dynamic from 'next/dynamic';

// Lazy load CourseCard
const CourseCard = dynamic(() => import('@/components/CourseCard').then(mod => ({ default: mod.CourseCard })), {
  loading: () => (
    <div className="h-48 bg-white/5 rounded-xl border border-white/10 animate-pulse" />
  ),
});

const iconMap: Record<string, any> = {
  Shield,
  Network,
  Cloud,
  Brain,
  GitBranch,
  Code,
};

const colorMap: Record<string, { gradient: string; text: string; bg: string }> = {
  'module-cybersecurity': {
    gradient: 'from-green-400 to-emerald-600',
    text: 'text-green-400',
    bg: 'bg-green-500/10',
  },
  'module-networking': {
    gradient: 'from-cyan-400 to-blue-500',
    text: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  'module-cloud': {
    gradient: 'from-orange-400 to-red-500',
    text: 'text-orange-400',
    bg: 'bg-orange-500/10',
  },
  'module-ai': {
    gradient: 'from-purple-400 to-pink-500',
    text: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  'module-devops': {
    gradient: 'from-yellow-400 to-amber-500',
    text: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
  },
  'module-programming': {
    gradient: 'from-pink-400 to-rose-500',
    text: 'text-pink-400',
    bg: 'bg-pink-500/10',
  },
};

export default function ModulePage() {
  const params = useParams();
  const moduleId = params.moduleId as string;
  const module = getModuleById(moduleId);

  if (!module) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-white mb-4">Module Not Found</h1>
          <Link href="/modules" className="text-urvan-200 hover:text-urvan-100">
            ← Back to Modules
          </Link>
        </div>
      </div>
    );
  }

  const Icon = iconMap[module.icon] || Shield;
  const colors = colorMap[module.colorClass] || colorMap['module-cybersecurity'];

  const totalLessons = module.courses.reduce((acc, course) => acc + course.lessons.length, 0);
  const totalDuration = module.courses.reduce((acc, course) => {
    const weeks = parseInt(course.duration);
    return acc + weeks;
  }, 0);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href="/modules"
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Modules</span>
          </Link>
        </motion.div>

        {/* Module Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-start gap-8">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${colors.gradient} p-0.5 flex-shrink-0`}
            >
              <div className="w-full h-full rounded-2xl bg-black/60 flex items-center justify-center">
                <Icon className={`w-12 h-12 ${colors.text}`} />
              </div>
            </motion.div>

            {/* Info */}
            <div className="flex-1">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
              >
                {module.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-400 text-lg max-w-3xl mb-6"
              >
                {module.description}
              </motion.p>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <div className="flex items-center space-x-2 text-gray-300">
                  <BookOpen size={18} className={colors.text} />
                  <span>{module.courses.length} Courses</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <Clock size={18} className={colors.text} />
                  <span>{totalDuration} Weeks Total</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <Users size={18} className={colors.text} />
                  <span>{module.totalStudents.toLocaleString()} Students</span>
                </div>
                <div className="flex items-center space-x-2 text-yellow-400">
                  <Star size={18} fill="currentColor" />
                  <span>{module.rating} Rating</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Learning Path */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="font-display text-2xl font-bold text-white mb-6">Learning Path</h2>
          
          {/* Path Visualization */}
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-urvan-300/50 via-urvan-400/50 to-urvan-500/50" />
            
            <div className="grid gap-6">
              {module.courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className={`relative ${index % 2 === 0 ? 'lg:pr-[50%] lg:text-right' : 'lg:pl-[50%]'}`}
                >
                  {/* Node */}
                  <div className={`hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full ${colors.bg} border-2 ${colors.text.replace('text-', 'border-')} items-center justify-center z-10`}>
                    <span className="font-display font-bold">{index + 1}</span>
                  </div>
                  
                  <div className={`${index % 2 === 0 ? 'lg:mr-8' : 'lg:ml-8'}`}>
                    <Suspense fallback={<div className="h-48 bg-white/5 rounded-xl border border-white/10 animate-pulse" />}>
                      <CourseCard course={course} index={index} moduleId={moduleId} />
                    </Suspense>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* What You'll Learn */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
        >
          <h2 className="font-display text-2xl font-bold text-white mb-6">What You&apos;ll Learn</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {module.courses.flatMap((course) => course.skills).slice(0, 12).map((skill, index) => (
              <motion.div
                key={`${skill}-${index}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.05 }}
                className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg"
              >
                <CheckCircle className={`w-5 h-5 ${colors.text} flex-shrink-0`} />
                <span className="text-gray-300">{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}


