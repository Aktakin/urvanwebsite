import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | UrvanCyber',
  description: 'How UrvanCyber handles information in this web application.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen min-h-[100dvh] pb-16 pt-4 sm:pt-6">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-10">Last updated: March 2026 · UrvanCyber platform</p>
        <div className="urvan-card p-6 sm:p-8 space-y-6 text-gray-300 text-sm leading-relaxed">
          <section>
            <h2 className="font-display text-white font-semibold mb-2">1. What this site is</h2>
            <p>
              UrvanCyber is an online learning platform for cybersecurity and related topics. This policy
              describes how information is handled in the version of the app you are using.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">2. Data stored on your device</h2>
            <p className="mb-2">
              Sign-in and course progress use browser storage (including{' '}
              <strong className="text-gray-200">local storage</strong>) so the app can remember your
              session and enrolled courses without a separate login server in the default setup. That
              data stays on your device unless you clear site data or use another browser.
            </p>
            <p>
              Do not use shared or public computers for accounts you care about unless you sign out and
              clear site data when finished.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">3. Analytics and third parties</h2>
            <p>
              Embedded video or external tools (for example YouTube players or AI endpoints) may collect
              data under their own policies when you interact with them. Review those services&apos;
              privacy notices when applicable.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">4. Children</h2>
            <p>
              The platform is intended for learners who can lawfully enter into training agreements in
              their region. If you operate a cohort with minors, you are responsible for consent and
              safeguarding requirements in your jurisdiction.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">5. Changes</h2>
            <p>
              This policy may be updated when the product changes. Continued use after updates means you
              accept the revised policy.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">6. Contact</h2>
            <p>
              See <Link href="/contact" className="text-urvan-200 hover:text-urvan-100 underline underline-offset-2">Contact</Link>{' '}
              for how to reach operators of your deployment.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
