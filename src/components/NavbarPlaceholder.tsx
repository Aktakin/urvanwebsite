'use client';

import Link from 'next/link';

/** Lightweight header shown while full Navbar loads. No framer-motion or stores. */
export function NavbarPlaceholder() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 border-b border-white/10 backdrop-blur-xl pt-[env(safe-area-inset-top,0px)]">
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between w-full min-w-0">
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-urvan-200 to-urvan-500 flex items-center justify-center">
            <span className="font-display font-bold text-white text-lg">U</span>
          </div>
          <span className="font-display font-bold text-base sm:text-xl tracking-wider text-white truncate">
            URVAN<span className="text-urvan-200">CYBER</span>
          </span>
        </Link>
        <div className="w-10 h-10 rounded-lg bg-white/5 animate-pulse" aria-hidden />
      </nav>
    </header>
  );
}
