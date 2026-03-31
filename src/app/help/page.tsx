import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Help & FAQ | UrvanCyber',
  description: 'How to use UrvanCyber: courses, labs, sign-in, and the dashboard.',
};

const sections = [
  {
    title: 'Getting started',
    body: (
      <>
        <p className="mb-3">
          Browse the full <Link href="/courses">course catalog</Link> or start from{' '}
          <Link href="/modules">learning modules</Link>. Create an account on{' '}
          <Link href="/signup">Sign up</Link>, then use <Link href="/signin">Sign in</Link> to return.
        </p>
        <p>
          After sign-in, your <Link href="/dashboard">dashboard</Link> shows enrolled courses and progress.
        </p>
      </>
    ),
  },
  {
    title: 'Accounts & sign-in (this deployment)',
    body: (
      <p>
        Authentication is handled in your browser: accounts and sessions are stored locally (see{' '}
        <Link href="/privacy">Privacy</Link>). There is no central server database in this demo-style
        build—use the same browser and device to keep your progress, or export/backup is not provided
        out of the box.
      </p>
    ),
  },
  {
    title: 'Lessons & course pages',
    body: (
      <p>
        Each course includes videos, labs, notes, quizzes, and assignments as labeled in the lesson
        list. Open a lesson from the course page to watch content, follow lab instructions, and mark
        progress from your dashboard when you complete items.
      </p>
    ),
  },
  {
    title: 'Practice environments',
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <Link href="/akt-vm">AKT VM</Link> — browser-based practice VM scenarios aligned with coursework.
        </li>
        <li>
          <Link href="/linux-lab">Linux terminal lab</Link> — command-line practice in the browser.
        </li>
        <li>
          <Link href="/aiask">AI study assistant</Link> — ask questions in context of your studies (usage
          limits depend on how the tool is configured in your deployment).
        </li>
      </ul>
    ),
  },
  {
    title: 'Admin & video uploads',
    body: (
      <p>
        Course maintainers can use <Link href="/admin/login">Admin login</Link> to manage uploads and
        content where that workflow is enabled for your environment.
      </p>
    ),
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen min-h-[100dvh] pb-16 pt-4 sm:pt-6">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">Help & FAQ</h1>
        <p className="text-gray-400 mb-10">
          How UrvanCyber fits together: real routes and features available on this site.
        </p>
        <div className="space-y-8">
          {sections.map((s) => (
            <section key={s.title} className="urvan-card p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold text-white mb-3">{s.title}</h2>
              <div className="text-gray-300 text-sm leading-relaxed [&_a]:text-urvan-200 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-urvan-100">
                {s.body}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-10 text-sm text-gray-500">
          More questions? See <Link href="/contact" className="text-urvan-200 hover:text-urvan-100">Contact</Link>.
        </p>
      </div>
    </div>
  );
}
