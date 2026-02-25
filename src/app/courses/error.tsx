'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function CoursesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Courses page error:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 p-8">
      <h2 className="text-lg font-semibold text-white">Could not load courses</h2>
      <p className="text-sm text-gray-400 text-center max-w-md">
        Something went wrong loading the courses list. You can try again or go back home.
      </p>
      <div className="flex gap-3">
        <button
          onClick={() => reset()}
          className="px-4 py-2 rounded-lg bg-urvan-500 text-white text-sm font-medium hover:bg-urvan-400 transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="px-4 py-2 rounded-lg border border-white/20 text-slate-200 text-sm font-medium hover:bg-white/10 transition-colors"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
