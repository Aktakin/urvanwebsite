import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCourseById } from '@/data/courses';
import { MitmTestQuiz } from '@/components/MitmTestQuiz';

type PageProps = {
  params: {
    moduleId: string;
    courseId: string;
    lessonId: string;
  };
};

export default function LessonTestPage({ params }: PageProps) {
  const course = getCourseById(params.courseId);
  if (!course) return notFound();

  const lesson = course.lessons.find((item) => item.id === params.lessonId);
  if (!lesson) return notFound();

  const isCfabLessonOne = params.courseId === 'c-fab' && params.lessonId === 'c-fab-1';
  const isCfabLessonThree = params.courseId === 'c-fab' && params.lessonId === 'c-fab-3';
  const testHref = `/akt-lab?courseId=${encodeURIComponent(params.courseId)}&lessonId=${encodeURIComponent(params.lessonId)}`;

  return (
    <div className="min-h-screen bg-white text-black pt-4 sm:pt-6 pb-12">
      <div className="max-w-3xl mx-auto px-6 pt-[30px] space-y-6">
        <div className="border-b border-black/10 pb-4">
          <p className="text-xs uppercase tracking-wide text-gray-600">Lesson Test</p>
          <h1 className="text-3xl font-semibold mt-1">{lesson.title}</h1>
          <p className="text-base text-gray-800 mt-2">
            Validate your understanding with a focused test for this lesson.
          </p>
        </div>

        {isCfabLessonOne ? (
          <div className="space-y-3">
            <Link
              href={testHref}
              className="inline-flex items-center px-5 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition-colors"
            >
              Open Lesson Test
            </Link>
            <p className="text-sm text-gray-700">
              Complete the AKT test and aim for at least 4/5 to confirm lesson readiness.
            </p>
          </div>
        ) : isCfabLessonThree ? (
          <MitmTestQuiz />
        ) : (
          <div className="rounded-lg border border-black/10 bg-gray-50 p-4">
            <p className="text-sm text-gray-800">
              Test content for this lesson will be added next. For now, continue with Notes, Lab Instructions, and Lab Video.
            </p>
          </div>
        )}

        <div className="text-sm flex gap-4">
          <Link href={`/modules/${params.moduleId}/courses/${params.courseId}`} className="text-blue-700 underline">
            Back to Course
          </Link>
          <Link
            href={`/modules/${params.moduleId}/courses/${params.courseId}/lessons/${params.lessonId}/notes`}
            className="text-blue-700 underline"
          >
            Open Notes
          </Link>
        </div>
      </div>
    </div>
  );
}
