import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | UrvanCyber',
  description: 'Terms for using the UrvanCyber learning platform.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen min-h-[100dvh] pb-16 pt-4 sm:pt-6">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">Terms of Service</h1>
        <p className="text-gray-500 text-sm mb-10">Last updated: March 2026 · UrvanCyber platform</p>
        <div className="urvan-card p-6 sm:p-8 space-y-6 text-gray-300 text-sm leading-relaxed">
          <section>
            <h2 className="font-display text-white font-semibold mb-2">1. Agreement</h2>
            <p>
              By accessing UrvanCyber you agree to these terms. If you are using the platform through a
              school or employer, their rules may also apply.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">2. Educational use</h2>
            <p>
              Content and labs are for training. Apply techniques only on systems you are authorized to
              test. Unauthorized access to computer systems is illegal in most jurisdictions.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">3. Accounts</h2>
            <p>
              You are responsible for activity under your account. In the default deployment, credentials
              and progress may be stored locally in your browser; see{' '}
              <Link href="/privacy" className="text-urvan-200 hover:text-urvan-100 underline underline-offset-2">Privacy</Link>.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">4. Content and availability</h2>
            <p>
              Courses, videos, and features may change or be unavailable during maintenance. UrvanCyber is
              provided &quot;as is&quot; to the extent permitted by law.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">5. Limitation of liability</h2>
            <p>
              To the maximum extent permitted by law, UrvanCyber and its operators are not liable for
              indirect or consequential damages arising from use of the platform or reliance on its
              materials.
            </p>
          </section>
          <section>
            <h2 className="font-display text-white font-semibold mb-2">6. Contact</h2>
            <p>
              <Link href="/contact" className="text-urvan-200 hover:text-urvan-100 underline underline-offset-2">Contact</Link>{' '}
              for deployment-specific questions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
