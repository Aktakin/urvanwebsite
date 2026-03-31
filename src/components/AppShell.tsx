'use client';

import dynamic from 'next/dynamic';
import { ThemeProvider } from '@/components/ThemeProvider';
import { NavbarPlaceholder } from '@/components/NavbarPlaceholder';

const Navbar = dynamic(
  () => import('@/components/Navbar').then((m) => ({ default: m.Navbar })),
  {
    loading: () => <NavbarPlaceholder />,
    ssr: false,
  }
);

const Footer = dynamic(() => import('@/components/Footer').then((m) => ({ default: m.Footer })), {
  ssr: false,
  loading: () => (
    <footer className="h-48 bg-white/[0.02] border-t border-white/10 animate-pulse" aria-hidden />
  ),
});

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <Navbar />
      <main className="relative z-10 min-h-screen min-h-[100dvh] w-full min-w-0 overflow-x-clip pt-[calc(4rem+env(safe-area-inset-top,0px))] md:pt-[calc(5rem+env(safe-area-inset-top,0px))] pb-[env(safe-area-inset-bottom,0px)]">
        {children}
      </main>
      <Footer />
    </ThemeProvider>
  );
}
