'use client';

import { memo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, Network, Cloud, Brain, GitBranch, Code, Users, Star, ArrowUpRight } from 'lucide-react';
import { Module } from '@/types';

const iconMap: Record<string, typeof Shield> = {
  Shield,
  Network,
  Cloud,
  Brain,
  GitBranch,
  Code,
};

const colorMap: Record<
  string,
  { gradient: string; text: string; orb: string; railVia: string; railHover: string; iconRing: string }
> = {
  'module-cybersecurity': {
    gradient: 'from-green-400 to-emerald-600',
    text: 'text-emerald-400',
    orb: 'bg-emerald-400/[0.07] group-hover:bg-emerald-400/[0.11]',
    railVia: 'via-emerald-400/35',
    railHover: 'group-hover:via-emerald-300/55 group-hover:opacity-90',
    iconRing: 'from-emerald-400/50 to-emerald-600/40',
  },
  'module-networking': {
    gradient: 'from-cyan-400 to-blue-500',
    text: 'text-cyan-400',
    orb: 'bg-cyan-400/[0.07] group-hover:bg-cyan-400/[0.11]',
    railVia: 'via-cyan-400/35',
    railHover: 'group-hover:via-cyan-300/55 group-hover:opacity-90',
    iconRing: 'from-cyan-400/50 to-blue-500/40',
  },
  'module-cloud': {
    gradient: 'from-orange-400 to-red-500',
    text: 'text-orange-400',
    orb: 'bg-orange-400/[0.07] group-hover:bg-orange-400/[0.11]',
    railVia: 'via-orange-400/35',
    railHover: 'group-hover:via-orange-300/55 group-hover:opacity-90',
    iconRing: 'from-orange-400/50 to-red-500/40',
  },
  'module-ai': {
    gradient: 'from-purple-400 to-pink-500',
    text: 'text-purple-400',
    orb: 'bg-purple-400/[0.07] group-hover:bg-purple-400/[0.11]',
    railVia: 'via-purple-400/35',
    railHover: 'group-hover:via-fuchsia-300/50 group-hover:opacity-90',
    iconRing: 'from-purple-400/50 to-pink-500/40',
  },
  'module-devops': {
    gradient: 'from-yellow-400 to-amber-500',
    text: 'text-amber-400',
    orb: 'bg-amber-400/[0.07] group-hover:bg-amber-400/[0.11]',
    railVia: 'via-amber-400/35',
    railHover: 'group-hover:via-amber-300/55 group-hover:opacity-90',
    iconRing: 'from-amber-400/50 to-amber-600/40',
  },
  'module-programming': {
    gradient: 'from-pink-400 to-rose-500',
    text: 'text-pink-400',
    orb: 'bg-pink-400/[0.07] group-hover:bg-pink-400/[0.11]',
    railVia: 'via-pink-400/35',
    railHover: 'group-hover:via-rose-300/55 group-hover:opacity-90',
    iconRing: 'from-pink-400/50 to-rose-500/40',
  },
};

interface ModuleCardProps {
  module: Module;
  index: number;
}

export const ModuleCard = memo(({ module, index }: ModuleCardProps) => {
  const Icon = iconMap[module.icon] || Shield;
  const c = colorMap[module.colorClass] || colorMap['module-cybersecurity'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/modules/${module.id}`} className="block h-full min-w-0">
        <article
          className={`group relative flex h-full flex-col overflow-hidden urvan-card urvan-card--interactive p-5 sm:p-6`}
        >
          <div
            className={`pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full ${c.orb} blur-3xl transition-opacity duration-500`}
            aria-hidden
          />
          <div
            className={`absolute left-0 top-6 bottom-6 w-px bg-gradient-to-b from-transparent ${c.railVia} to-transparent opacity-35 ${c.railHover} transition-all duration-300`}
            aria-hidden
          />

          <div className="relative z-[2] flex flex-1 flex-col gap-4 pl-3 sm:pl-4">
            <div className="flex items-start justify-between gap-3">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-br ${c.iconRing} p-[1px]`}
              >
                <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-black/55">
                  <Icon className={`h-6 w-6 ${c.text}`} strokeWidth={1.75} />
                </div>
              </div>
              <span className="hidden items-center gap-1 text-xs font-medium text-gray-500 transition-colors group-hover:text-urvan-200/90 sm:inline-flex">
                Explore
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-urvan-100 sm:text-xl">
                {module.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-400">{module.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4 text-xs text-gray-500 sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Users className="h-3.5 w-3.5 shrink-0 text-gray-600" strokeWidth={1.75} />
                {module.totalStudents.toLocaleString()}
              </span>
              <span className="hidden h-3 w-px bg-white/10 sm:block" aria-hidden />
              <span className="inline-flex items-center gap-1.5 text-amber-200/80 tabular-nums">
                <Star className="h-3.5 w-3.5 shrink-0 fill-amber-400/90 text-amber-400/90" strokeWidth={0} />
                {module.rating}
              </span>
              <span className="hidden h-3 w-px bg-white/10 sm:block" aria-hidden />
              <span
                className={`rounded-md border border-white/[0.08] bg-black/25 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide ${c.text}`}
              >
                {module.courses.length} courses
              </span>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
});

ModuleCard.displayName = 'ModuleCard';
