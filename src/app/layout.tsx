import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AppShell } from '@/components/AppShell';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#020817',
};

export const metadata: Metadata = {
  title: 'UrvanCyber - Cybersecurity Training Platform',
  description: 'Master cybersecurity skills with hands-on labs, real-world scenarios, and industry-aligned curriculum. From Linux basics to advanced exploitation.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
