'use client';

import { Suspense } from 'react';
import { motion } from 'framer-motion';
import { modules } from '@/data/courses';
import { Search, Filter } from 'lucide-react';
import { useState } from 'react';
import dynamic from 'next/dynamic';

// Lazy load ModuleCard
const ModuleCard = dynamic(() => import('@/components/ModuleCard').then(mod => ({ default: mod.ModuleCard })), {
  loading: () => (
    <div className="h-64 bg-white/5 rounded-2xl border border-white/10 animate-pulse" />
  ),
});

export default function ModulesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const filteredModules = modules.filter((module) =>
    module.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    module.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Learning <span className="text-gradient">Modules</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Choose your path and start building real-world skills with our comprehensive, 
            hands-on learning modules designed by industry experts.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search modules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-urvan-300 focus:ring-2 focus:ring-urvan-300/20 transition-all"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level === 'All' ? null : level)}
                className={`px-4 py-3 rounded-xl font-medium transition-all ${
                  (level === 'All' && !selectedLevel) || selectedLevel === level
                    ? 'bg-urvan-500/30 text-urvan-200 border border-urvan-300/30'
                    : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 text-center">
            <p className="font-display text-2xl font-bold text-white">{modules.length}</p>
            <p className="text-gray-400 text-sm">Modules</p>
          </div>
          <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 text-center">
            <p className="font-display text-2xl font-bold text-white">
              {modules.reduce((acc, m) => acc + m.courses.length, 0)}
            </p>
            <p className="text-gray-400 text-sm">Courses</p>
          </div>
          <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 text-center">
            <p className="font-display text-2xl font-bold text-white">
              {modules.reduce((acc, m) => acc + m.totalStudents, 0).toLocaleString()}
            </p>
            <p className="text-gray-400 text-sm">Students</p>
          </div>
          <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 text-center">
            <p className="font-display text-2xl font-bold text-white">
              {(modules.reduce((acc, m) => acc + m.rating, 0) / modules.length).toFixed(1)}
            </p>
            <p className="text-gray-400 text-sm">Avg Rating</p>
          </div>
        </motion.div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module, index) => (
            <Suspense key={module.id} fallback={<div className="h-64 bg-white/5 rounded-2xl border border-white/10 animate-pulse" />}>
              <ModuleCard module={module} index={index} />
            </Suspense>
          ))}
        </div>

        {filteredModules.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-400">No modules found matching your search.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}


