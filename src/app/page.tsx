'use client';

import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  ChevronRight, 
  Shield, 
  Network, 
  Cloud, 
  Brain, 
  Code, 
  GitBranch,
  Play,
  Users,
  Award,
  Zap,
  Terminal
} from 'lucide-react';
import { courses } from '@/data/courses';
import dynamic from 'next/dynamic';

// Lazy load CourseCard for better code splitting
const CourseCard = dynamic(() => import('@/components/CourseCard').then(mod => ({ default: mod.CourseCard })), {
  loading: () => (
    <div className="h-64 urvan-card animate-pulse" />
  ),
});

const stats = [
  { label: 'Active Students', value: '12,500+', icon: Users },
  { label: 'Cybersecurity Courses', value: '9', icon: Play },
  { label: 'Hands-on Labs', value: '50+', icon: Award },
  { label: 'Job Placements', value: '85%', icon: Zap },
];

const features = [
  {
    icon: Terminal,
    title: 'Hands-on Labs',
    description: 'Practice in real cybersecurity environments with our virtual labs. No setup required.',
  },
  {
    icon: Award,
    title: 'Industry Certifications',
    description: 'Prepare for CompTIA Security+, CEH, CISSP, and more with our certification-aligned courses.',
  },
  {
    icon: Users,
    title: 'Expert Instructors',
    description: 'Learn from cybersecurity professionals with years of real-world penetration testing experience.',
  },
  {
    icon: Zap,
    title: 'Career Support',
    description: 'Get resume reviews, interview prep, and job placement assistance for security roles.',
  },
];

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative flex min-h-[calc(100svh-4rem-env(safe-area-inset-top,0px))] md:min-h-[calc(100svh-5rem-env(safe-area-inset-top,0px))] items-center justify-center overflow-hidden py-8 sm:py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-w-0">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-urvan-500/20 border border-urvan-300/30 rounded-full mb-6 sm:mb-8 max-w-full"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-urvan-200 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-urvan-300"></span>
              </span>
              <span className="text-urvan-200 text-xs sm:text-sm font-medium text-left">Now enrolling for 2026 cohorts</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 sm:mb-6 leading-[1.15] sm:leading-tight px-1"
            >
              Master<br />
              <span className="relative">
                <span className="text-gradient glow-text">Cybersecurity</span>
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                >
                  <path
                    d="M0 4 Q50 0 100 4 T200 4"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#33CCFF" />
                      <stop offset="100%" stopColor="#0D33B3" />
                    </linearGradient>
                  </defs>
                </motion.svg>
              </span><br />
              Skills
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.08 }}
              className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
            >
              Master cybersecurity skills with hands-on labs, real-world scenarios, and industry-aligned curriculum. 
              From Linux basics to advanced exploitation, build the expertise you need to protect digital systems.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.12 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/signup">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-8 py-4 bg-gradient-to-r from-urvan-400 to-urvan-500 hover:from-urvan-300 hover:to-urvan-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-urvan-500/30 hover:shadow-urvan-400/50 flex items-center space-x-2"
                >
                  <span>Start Learning Free</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              <Link href="/modules">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/30 text-white font-semibold rounded-xl transition-all duration-300 flex items-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>View All Courses</span>
                </motion.button>
              </Link>
            </motion.div>

            {/* Animated Terminal Preview */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-10 sm:mt-16 max-w-3xl mx-auto w-full min-w-0 px-0"
            >
              <div className="bg-black/60 backdrop-blur-xl rounded-xl sm:rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border-b border-white/10 min-w-0">
                  <div className="w-3 h-3 rounded-full bg-red-500 shrink-0" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500 shrink-0" />
                  <div className="w-3 h-3 rounded-full bg-green-500 shrink-0" />
                  <span className="ml-1 sm:ml-4 text-gray-400 text-xs sm:text-sm font-mono truncate">urvan@tech:~</span>
                </div>
                {/* Terminal Content */}
                <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm overflow-x-auto">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    <span className="text-green-400">$</span>
                    <span className="text-white ml-2">whoami</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="text-gray-400 mt-1"
                  >
                    future_tech_professional
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                    className="mt-3"
                  >
                    <span className="text-green-400">$</span>
                    <span className="text-white ml-2">./start_learning.sh --path=cybersecurity-courses</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                    className="text-urvan-200 mt-1"
                  >
                    ✓ Loading Cybersecurity Platform...
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3 }}
                    className="text-urvan-200"
                  >
                    ✓ Initializing Linux Basics Course...
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3.5 }}
                    className="text-green-400 mt-2"
                  >
                    🚀 Ready to begin your journey!
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 4 }}
                    className="mt-3 flex items-center"
                  >
                    <span className="text-green-400">$</span>
                    <span className="ml-2 w-2 h-5 bg-urvan-200 animate-pulse" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="urvan-card p-4 sm:p-6 text-center"
                >
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-urvan-500 mx-auto mb-2 sm:mb-3" />
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-xs sm:text-sm leading-snug">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Our Cybersecurity Courses
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Explore our comprehensive cybersecurity courses designed to take you from beginner to expert.
              Each course includes hands-on labs, real-world projects, and industry certifications.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 6).map((course, index) => (
              <Suspense key={course.id} fallback={<div className="h-64 urvan-card animate-pulse" />}>
                <CourseCard course={course} index={index} moduleId="cybersecurity" showSkills={false} />
              </Suspense>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
                <Link href="/courses">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold rounded-xl transition-all inline-flex items-center space-x-2"
                  >
                    <span>View All Courses</span>
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Learn With Us?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We&apos;re not just another online course platform. We&apos;re your partner in building a successful tech career.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group urvan-card urvan-card--interactive flex items-start gap-4 p-4 sm:p-6 min-w-0"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-urvan-400 to-urvan-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-semibold text-white text-lg mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative p-8 sm:p-12 bg-gradient-to-br from-urvan-500/20 to-urvan-600/20 rounded-3xl border border-urvan-300/20 overflow-hidden"
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-grid opacity-20" />
            <motion.div
              className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-urvan-400/20 blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            
            <div className="relative text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-gray-300 max-w-xl mx-auto mb-8">
                Join thousands of students who are building their tech careers with us. 
                Get instant access to all courses, labs, and community features.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-urvan-500 text-white font-bold rounded-xl hover:bg-urvan-600 transition-colors shadow-xl"
                  >
                    Create Free Account
                  </motion.button>
                </Link>
                <Link href="/courses">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
                  >
                    Browse Courses
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}


