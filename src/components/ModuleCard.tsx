'use client';

import { memo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, Network, Cloud, Brain, GitBranch, Code, Users, Star } from 'lucide-react';
import { Module } from '@/types';

const iconMap: Record<string, any> = {
  Shield,
  Network,
  Cloud,
  Brain,
  GitBranch,
  Code,
};

const colorMap: Record<string, { gradient: string; glow: string; text: string }> = {
  'module-cybersecurity': {
    gradient: 'from-green-400 to-emerald-600',
    glow: 'shadow-green-500/25 hover:shadow-green-500/40',
    text: 'text-green-400',
  },
  'module-networking': {
    gradient: 'from-cyan-400 to-blue-500',
    glow: 'shadow-cyan-500/25 hover:shadow-cyan-500/40',
    text: 'text-cyan-400',
  },
  'module-cloud': {
    gradient: 'from-orange-400 to-red-500',
    glow: 'shadow-orange-500/25 hover:shadow-orange-500/40',
    text: 'text-orange-400',
  },
  'module-ai': {
    gradient: 'from-purple-400 to-pink-500',
    glow: 'shadow-purple-500/25 hover:shadow-purple-500/40',
    text: 'text-purple-400',
  },
  'module-devops': {
    gradient: 'from-yellow-400 to-amber-500',
    glow: 'shadow-yellow-500/25 hover:shadow-yellow-500/40',
    text: 'text-yellow-400',
  },
  'module-programming': {
    gradient: 'from-pink-400 to-rose-500',
    glow: 'shadow-pink-500/25 hover:shadow-pink-500/40',
    text: 'text-pink-400',
  },
};

interface ModuleCardProps {
  module: Module;
  index: number;
}

export const ModuleCard = memo(({ module, index }: ModuleCardProps) => {
  const Icon = iconMap[module.icon] || Shield;
  const colors = colorMap[module.colorClass] || colorMap['module-cybersecurity'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link href={`/modules/${module.id}`}>
        <motion.div
          whileHover={{ y: -8, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`relative group p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 shadow-xl ${colors.glow} cursor-pointer overflow-hidden`}
        >
          {/* Animated Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
          
          {/* Scan Line Effect */}
          <motion.div
            className={`absolute left-0 right-0 h-px bg-gradient-to-r from-transparent ${colors.text.replace('text-', 'via-')}/30 to-transparent`}
            initial={{ top: '-10%' }}
            animate={{ top: '110%' }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
              delay: index * 0.5,
            }}
          />

          {/* Icon */}
          <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${colors.gradient} p-0.5 mb-4`}>
            <div className="w-full h-full rounded-xl bg-black/60 flex items-center justify-center">
              <Icon className={`w-7 h-7 ${colors.text}`} />
            </div>
          </div>

          {/* Content */}
          <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-urvan-200 transition-colors">
            {module.title}
          </h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {module.description}
          </p>

          {/* Stats */}
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1 text-gray-400">
              <Users size={14} />
              <span>{module.totalStudents.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1 text-yellow-400">
              <Star size={14} fill="currentColor" />
              <span>{module.rating}</span>
            </div>
            <div className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors.text} bg-white/5`}>
              {module.courses.length} courses
            </div>
          </div>

          {/* Arrow Indicator */}
          <motion.div
            className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg className={`w-5 h-5 ${colors.text}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.div>
        </motion.div>
      </Link>
    </motion.div>
  );
});

ModuleCard.displayName = 'ModuleCard';


