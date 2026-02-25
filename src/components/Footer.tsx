'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Youtube, 
  Mail,
  Shield,
  Network,
  Cloud,
  Brain,
  Code,
  GitBranch
} from 'lucide-react';

export const Footer = () => {
  const modules = [
    { name: 'Cybersecurity', href: '/modules/cybersecurity', icon: Shield },
    { name: 'Networking', href: '/modules/networking', icon: Network },
    { name: 'Cloud Computing', href: '/modules/cloud', icon: Cloud },
    { name: 'AI & ML', href: '/modules/ai-ml', icon: Brain },
    { name: 'DevOps', href: '/modules/devops', icon: GitBranch },
    { name: 'Programming', href: '/modules/programming', icon: Code },
  ];

  const resources = [
    { name: 'Documentation', href: '#' },
    { name: 'Community', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Support', href: '#' },
  ];

  const legal = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ];

  const socials = [
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'GitHub', icon: Github, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' },
  ];

  return (
    <footer className="relative bg-black/40 backdrop-blur-xl border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-urvan-200 to-urvan-500 flex items-center justify-center">
                <span className="font-display font-bold text-white text-lg">U</span>
              </div>
              <span className="font-display font-bold text-xl text-white tracking-wider">
                URVAN<span className="text-urvan-200">TECH</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Empowering the next generation of tech professionals with hands-on, 
              practical learning in cybersecurity, cloud, AI, and more.
            </p>
            <div className="flex space-x-4">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-lg bg-white/5 hover:bg-urvan-500/20 flex items-center justify-center text-gray-400 hover:text-urvan-200 transition-colors"
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Modules */}
          <div>
            <h3 className="font-display font-semibold text-white mb-6">Modules</h3>
            <ul className="space-y-3">
              {modules.map((module) => {
                const Icon = module.icon;
                return (
                  <li key={module.name}>
                    <Link
                      href={module.href}
                      className="flex items-center space-x-2 text-gray-400 hover:text-urvan-200 transition-colors group"
                    >
                      <Icon size={16} className="group-hover:text-urvan-300 transition-colors" />
                      <span>{module.name}</span>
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
              Get the latest courses and tech insights delivered to your inbox.
            </p>
            <form className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-urvan-300 focus:ring-2 focus:ring-urvan-300/20 transition-all"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-gradient-to-r from-urvan-400 to-urvan-500 hover:from-urvan-300 hover:to-urvan-400 text-white font-semibold rounded-lg transition-all shadow-lg shadow-urvan-500/25"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} UrvanTech. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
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




