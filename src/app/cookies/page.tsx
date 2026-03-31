import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cookie Policy | UrvanCyber',
  description: 'Cookies and similar storage used by UrvanCyber.',
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen min-h-[100dvh] pb-16 pt-4 sm:pt-6">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">Cookie Policy</h1>
        <p className="text-gray-500 text-sm mb-10">Last updated: March 2026 · UrvanCyber platform</p>
        <div className="urvan-card p-6 sm:p-8 space-y-6 text-gray-300 text-sm leading-relaxed">
          <section>
            <h2 className="font-display text-white font-semibold mb-2">Cookies and similar technologies</h2>
            <p className="mb-2">
              This application may use a small number of <strong className="text-gray-200">cookies</strong>{' '}
              that are typical for sites built with Next.js (for example session or preference cookies if
              enabled in your deployment).
            </p>
            <p>
              Much of the &quot;remember me&quot; behaviour for sign-in uses{' '}
              <strong className="text-gray-200">browser local storage</strong> rather than cookies—see{' '}
              <Link href="/privacy" className="text-urvan-200 hover:text-urvan-100 underline underline-offset-2">Privacy</Link>{' '}
              for details.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">Third-party embeds</h2>
            <p>
              Embedded media (such as video players) may set their own cookies when you interact with
              them. Use those providers&apos; cookie tools and policies where offered.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">Managing storage</h2>
            <p>
              You can clear cookies and site data from your browser settings. Doing so may sign you out
              and remove locally stored course progress in the default setup.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
