'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Shield, BookOpen, LayoutGrid, LifeBuoy } from 'lucide-react';

export const Footer = () => {
  const learning = [
    { name: 'All modules', href: '/modules', icon: LayoutGrid },
    { name: 'Cybersecurity', href: '/modules/cybersecurity', icon: Shield },
    { name: 'Course catalog', href: '/courses', icon: BookOpen },
  ];

  const resources = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Sign in', href: '/signin' },
    { name: 'Create account', href: '/signup' },
    { name: 'AI study assistant', href: '/aiask' },
    { name: 'AKT VM', href: '/akt-vm' },
    { name: 'Linux terminal lab', href: '/linux-lab' },
    { name: 'Help & FAQ', href: '/help' },
    { name: 'Contact', href: '/contact' },
  ];

  const legal = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
  ];

  const quickLinks = [
    { name: 'Courses', icon: BookOpen, href: '/courses' },
    { name: 'Help', icon: LifeBuoy, href: '/help' },
    { name: 'Contact', icon: Mail, href: '/contact' },
  ];

  return (
    <footer className="relative bg-black/40 backdrop-blur-xl border-t border-white/5 pb-[max(1rem,env(safe-area-inset-bottom,0px))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-urvan-200 to-urvan-500 flex items-center justify-center">
                <span className="font-display font-bold text-white text-lg">U</span>
              </div>
              <span className="font-display font-bold text-xl text-white tracking-wider">
                URVAN<span className="text-urvan-200">CYBER</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Hands-on cybersecurity training: structured courses, browser labs, and progress on your dashboard.
              Additional module tracks may be added over time; the live catalog is always on{' '}
              <Link href="/modules" className="text-urvan-200/90 hover:text-urvan-100">
                Modules
              </Link>{' '}
              and{' '}
              <Link href="/courses" className="text-urvan-200/90 hover:text-urvan-100">
                Courses
              </Link>
              .
            </p>
            <div className="flex space-x-4">
              {quickLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    title={item.name}
                    className="w-10 h-10 rounded-lg bg-white/5 hover:bg-urvan-500/20 flex items-center justify-center text-gray-400 hover:text-urvan-200 transition-colors"
                  >
                    <Icon size={20} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Learning */}
          <div>
            <h3 className="font-display font-semibold text-white mb-6">Learning</h3>
            <ul className="space-y-3">
              {learning.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="flex items-center space-x-2 text-gray-400 hover:text-urvan-200 transition-colors group"
                    >
                      <Icon size={16} className="group-hover:text-urvan-300 transition-colors" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-display font-semibold text-white mb-6">Resources</h3>
            <ul className="space-y-3">
              {resources.map((resource) => (
                <li key={resource.name}>
                  <Link
                    href={resource.href}
                    className="text-gray-400 hover:text-urvan-200 transition-colors"
                  >
                    {resource.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-semibold text-white mb-6">Stay Updated</h3>
            <p className="text-gray-400 mb-4">
              This demo UI includes a newsletter field for layout only—it does not send email until you connect a
              provider. Use <Link href="/contact" className="text-urvan-200 hover:text-urvan-100">Contact</Link> for
              real outreach.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  disabled
                  aria-disabled="true"
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-urvan-300 focus:ring-2 focus:ring-urvan-300/20 transition-all opacity-60 cursor-not-allowed"
                />
              </div>
              <motion.button
                type="button"
                disabled
                whileHover={{ scale: 1 }}
                className="w-full py-3 bg-white/10 text-gray-500 font-semibold rounded-lg cursor-not-allowed"
              >
                Not connected
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} UrvanCyber. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legal.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
