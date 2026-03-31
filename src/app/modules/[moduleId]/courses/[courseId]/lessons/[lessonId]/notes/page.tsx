import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCourseById } from '@/data/courses';
import { buildLessonNotes } from '@/lib/lessonPages';

type PageProps = {
  params: {
    moduleId: string;
    courseId: string;
    lessonId: string;
  };
};

export default function LessonNotesPage({ params }: PageProps) {
  const course = getCourseById(params.courseId);
  if (!course) return notFound();

  const lesson = course.lessons.find((item) => item.id === params.lessonId);
  if (!lesson) return notFound();

  const sections = buildLessonNotes(lesson);

  return (
    <div className="min-h-screen bg-white text-black pt-4 sm:pt-6 pb-12">
      <div className="max-w-4xl mx-auto px-6 pt-[60px] space-y-6">
        <div className="border-b border-black/10 pb-4">
          <p className="text-xs uppercase tracking-wide text-gray-600">Lesson Notes</p>
          <h1 className="text-3xl font-semibold mt-1">{lesson.title}</h1>
          <p className="text-sm text-gray-700 mt-2">{lesson.description}</p>
          <div className="flex gap-3 mt-4 text-sm">
            <Link href={`/modules/${params.moduleId}/courses/${params.courseId}`} className="text-blue-700 underline">
              Back to Course
            </Link>
            <Link
              href={`/modules/${params.moduleId}/courses/${params.courseId}/lessons/${params.lessonId}/lab`}
              className="text-blue-700 underline"
            >
              Open Lab Instructions
            </Link>
          </div>
        </div>

        {sections.map((section) => (
          <section key={section.heading} className="space-y-2">
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            <p className="text-base leading-7 text-gray-900">{section.content}</p>
          </section>
        ))}

        <div className="border-t border-black/10 pt-6 mt-8">
          <Link
            href={`/modules/${params.moduleId}/courses/${params.courseId}/lessons/${params.lessonId}/test`}
            className="inline-flex items-center px-5 py-3 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 transition-colors"
          >
            Take Lesson Test
          </Link>
        </div>
      </div>
    </div>
  );
}
