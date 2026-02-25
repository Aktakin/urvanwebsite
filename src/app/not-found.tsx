import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-bold text-white">404</h1>
      <p className="text-gray-400 text-center">This page could not be found.</p>
      <Link
        href="/"
        className="px-5 py-2.5 rounded-lg bg-urvan-500 text-white font-medium hover:bg-urvan-400 transition-colors"
      >
        Go home
      </Link>
    </div>
  );
}
