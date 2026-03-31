'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, LogOut, BookOpen, Home, GraduationCap, Shield, MessageSquare, TerminalSquare, ChevronDown, Monitor, AppWindow } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useAdminStore } from '@/store/adminStore';
import { useTheme } from '@/components/ThemeProvider';

type NavLink = {
  href: string;
  label: string;
  icon: typeof Home;
  children?: { href: string; label: string; icon: typeof TerminalSquare }[];
};

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [vmDropdownOpen, setVmDropdownOpen] = useState(false);
  const pathname = usePathname();
  const { user, isAuthenticated, signOut } = useAuthStore();
  const { isAdmin, adminLogout } = useAdminStore();
  const { theme } = useTheme();
  const forceSolidBackground = pathname?.includes('/lessons/');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: NavLink[] = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/courses', label: 'Courses', icon: BookOpen },
    {
      href: '#',
      label: 'VM',
      icon: Monitor,
      children: [
        { href: '/linux-lab', label: 'Launch Linux', icon: TerminalSquare },
        { href: '/akt-vm', label: 'Launch AKT', icon: AppWindow },
      ],
    },
    { href: '/dashboard', label: 'Dashboard', icon: GraduationCap },
    { href: '/aiask', label: 'AiAsk', icon: MessageSquare },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl pt-[env(safe-area-inset-top,0px)] ${
        isScrolled || forceSolidBackground
          ? 'bg-black/80 border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full min-w-0">
        <div className="flex items-center justify-between h-16 md:h-20 gap-2 min-w-0">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group min-w-0 shrink max-w-[calc(100vw-3.5rem)] sm:max-w-none">
            <motion.div
              className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-urvan-200 to-urvan-500 flex items-center justify-center"
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="font-display font-bold text-white text-lg">U</span>
              <div className="absolute inset-0 rounded-xl bg-urvan-200/50 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
            <span className="font-display font-bold text-base sm:text-xl tracking-wider text-white truncate">
              URVAN<span className="text-urvan-200">CYBER</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const hasChildren = link.children && link.children.length > 0;
              const isActive = hasChildren
                ? link.children?.some((c) => pathname === c.href)
                : pathname === link.href;

              if (hasChildren) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setVmDropdownOpen(true)}
                    onMouseLeave={() => setVmDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setVmDropdownOpen((o) => !o)}
                      className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                        isActive
                          ? 'text-urvan-200'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon size={18} />
                      <span>{link.label}</span>
                      <ChevronDown size={16} className={`transition-transform ${vmDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isActive && !vmDropdownOpen && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute inset-0 bg-urvan-500/20 rounded-lg border border-urvan-300/30 pointer-events-none"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <AnimatePresence>
                      {vmDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-1 py-1 min-w-[180px] rounded-lg backdrop-blur-xl shadow-xl z-[100] bg-black/95 border border-white/10"
                        >
                          {link.children!.map((child) => {
                            const ChildIcon = child.icon;
                            const childActive = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setVmDropdownOpen(false)}
                                className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium transition-colors first:rounded-t-lg last:rounded-b-lg ${
                                  childActive ? 'text-urvan-200 bg-urvan-500/20' : 'text-gray-300 hover:text-white hover:bg-white/10'
                                }`}
                              >
                                <ChildIcon size={16} />
                                <span>{child.label}</span>
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                    isActive
                      ? 'text-urvan-200'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={18} />
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-urvan-500/20 rounded-lg border border-urvan-300/30"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Admin Panel Link */}
            {isAdmin && (
              <Link
                href="/admin"
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors"
              >
                <Shield size={18} />
                <span className="font-medium text-sm">Admin</span>
              </Link>
            )}
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link
                  href="/dashboard"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-urvan-300 to-urvan-500 flex items-center justify-center">
                    <User size={16} className="text-white" />
                  </div>
                  <span className="text-white font-medium">{user?.name?.split(' ')[0]}</span>
                </Link>
                <button
                  onClick={signOut}
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/signin"
                  className="px-4 py-2 text-gray-300 hover:text-white font-medium transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="px-6 py-2 bg-gradient-to-r from-urvan-400 to-urvan-500 hover:from-urvan-300 hover:to-urvan-400 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-urvan-500/25 hover:shadow-urvan-400/40"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${theme === 'light' ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden backdrop-blur-xl border-b bg-black/95 border-white/10 max-h-[min(85dvh,calc(100dvh-4rem-env(safe-area-inset-top,0px)))] overflow-y-auto overscroll-contain"
          >
            <div className="px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const hasChildren = link.children && link.children.length > 0;
                const isActive = hasChildren
                  ? link.children?.some((c) => pathname === c.href)
                  : pathname === link.href;

                if (hasChildren) {
                  return (
                    <div key={link.label} className="space-y-1">
                      <div className="flex items-center space-x-3 px-4 py-2 text-gray-400 font-medium">
                        <Icon size={20} />
                        <span>{link.label}</span>
                      </div>
                      {link.children!.map((child) => {
                        const ChildIcon = child.icon;
                        const childActive = pathname === child.href;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center space-x-3 pl-10 pr-4 py-3 rounded-lg font-medium transition-colors ${
                              childActive
                                ? 'text-urvan-200 bg-urvan-500/20'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                          >
                            <ChildIcon size={18} />
                            <span>{child.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                      isActive
                        ? 'text-urvan-200 bg-urvan-500/20'
                        : theme === 'light'
                          ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-white/10 space-y-2">
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-red-500/15 text-red-400 font-medium"
                  >
                    <Shield size={20} />
                    <span>Admin</span>
                  </Link>
                )}
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center space-x-3 px-4 py-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-urvan-300 to-urvan-500 flex items-center justify-center">
                        <User size={20} className="text-white" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{user?.name}</p>
                        <p className="text-gray-500 text-sm">{user?.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        signOut();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut size={20} />
                      <span>Sign Out</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/signin"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full text-center px-4 py-3 rounded-lg text-white font-medium hover:bg-white/5 transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full text-center px-4 py-3 rounded-lg bg-gradient-to-r from-urvan-400 to-urvan-500 text-white font-semibold"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

