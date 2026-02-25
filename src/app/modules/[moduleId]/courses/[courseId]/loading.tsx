export default function CourseLoading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 p-8">
      <div className="w-10 h-10 border-2 border-urvan-400 border-t-transparent rounded-full animate-spin" />
      <p className="text-gray-400 text-sm">Loading course...</p>
    </div>
  );
}
