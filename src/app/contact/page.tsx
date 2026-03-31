import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact | UrvanCyber',
  description: 'How to get help with UrvanCyber courses and this website.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen min-h-[100dvh] pb-16 pt-4 sm:pt-6">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">Contact</h1>
        <p className="text-gray-400 mb-8">
          This site is the UrvanCyber learning platform. Use the paths below—they match what is actually
          implemented here.
        </p>
        <div className="urvan-card p-6 sm:p-8 space-y-6 text-gray-300 text-sm leading-relaxed">
          <div>
            <h2 className="font-display text-white font-semibold mb-2">Account access</h2>
            <p>
              Sign in at <Link href="/signin" className="text-urvan-200 hover:text-urvan-100 underline underline-offset-2">/signin</Link>
              , or create an account at{' '}
              <Link href="/signup" className="text-urvan-200 hover:text-urvan-100 underline underline-offset-2">/signup</Link>
              . If you forgot which email you used, check the device and browser where you first
              registered—accounts are stored in that browser&apos;s storage for this deployment (see{' '}
              <Link href="/privacy" className="text-urvan-200 hover:text-urvan-100 underline underline-offset-2">Privacy</Link>).
            </p>
          </div>
          <div>
            <h2 className="font-display text-white font-semibold mb-2">Using the platform</h2>
            <p>
              Step-by-step help is on the{' '}
              <Link href="/help" className="text-urvan-200 hover:text-urvan-100 underline underline-offset-2">Help & FAQ</Link>{' '}
              page (courses, dashboard, AKT VM, Linux lab, AI assistant, admin).
            </p>
          </div>
          <div>
            <h2 className="font-display text-white font-semibold mb-2">Operator / cohort contact</h2>
            <p>
              For billing, cohort schedules, or organization-specific support, use the email or channel
              your school or employer gave you. This web app does not display a public support inbox
              until one is configured for your production deployment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
