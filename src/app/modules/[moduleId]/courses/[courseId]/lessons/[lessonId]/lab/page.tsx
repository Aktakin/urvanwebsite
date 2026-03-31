import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCourseById } from '@/data/courses';
import { buildLessonLabInstructions } from '@/lib/lessonPages';
import { linkify } from '@/lib/linkify';
import { WiresharkInstallPicker } from '@/components/WiresharkInstallPicker';
import { LAB3_SECTIONS, LAB3_INSTALL_PLATFORMS, LAB3_INSTALL_VERIFY } from '@/content/lab3-instructions';
import { LAB4_SECTIONS } from '@/content/lab4-instructions';

type PageProps = {
  params: {
    moduleId: string;
    courseId: string;
    lessonId: string;
  };
};

export default function LessonLabInstructionsPage({ params }: PageProps) {
  const course = getCourseById(params.courseId);
  if (!course) return notFound();

  const lesson = course.lessons.find((item) => item.id === params.lessonId);
  if (!lesson) return notFound();

  const instructions = buildLessonLabInstructions(lesson);
  const isLesson3FullDoc = params.courseId === 'c-fab' && params.lessonId === 'c-fab-3';
  const isLesson7FullDoc = params.courseId === 'c-fab' && params.lessonId === 'c-fab-7';

  const labSubtitle =
    isLesson3FullDoc
      ? 'Passive observation lab. Use only your own computer and your own or authorized network. Do not capture traffic you do not have permission to capture.'
      : isLesson7FullDoc
        ? 'Local lab only. Use your own machine, localhost, and fake credentials. Do not capture traffic you do not own or have permission to capture.'
        : 'Follow these written lab steps in order. Run one command at a time and verify output before moving on.';

  return (
    <div className="min-h-screen bg-white text-black pt-4 sm:pt-6 pb-12">
      <div className="max-w-4xl mx-auto px-6 pt-[60px] space-y-6">
        <div className="border-b border-black/10 pb-4">
          <p className="text-xs uppercase tracking-wide text-gray-600">Lab Instructions</p>
          <h1 className="text-3xl font-semibold mt-1">{lesson.title}</h1>
          <p className="text-sm text-gray-700 mt-2">
            {labSubtitle}
          </p>
          <div className="flex gap-3 mt-4 text-sm flex-wrap items-center">
            <Link href={`/modules/${params.moduleId}/courses/${params.courseId}`} className="text-blue-700 underline">
              Back to Course
            </Link>
          </div>
        </div>

        {isLesson3FullDoc ? (
          <div className="space-y-8">
            {LAB3_SECTIONS.map((section) =>
              section.heading === 'How to Download and Install Wireshark' ? (
                <section key={section.heading} className="space-y-2">
                  <h2 className="text-xl font-semibold text-gray-900">{section.heading}</h2>
                  <WiresharkInstallPicker
                    intro={section.content}
                    platforms={LAB3_INSTALL_PLATFORMS}
                    verify={LAB3_INSTALL_VERIFY}
                  />
                </section>
              ) : (
                <section key={section.heading} className="space-y-2">
                  <h2 className="text-xl font-semibold text-gray-900">{section.heading}</h2>
                  <div className="text-base leading-7 text-gray-900">
                    {section.content.split(/\n\n+/).map((para, i) => {
                      const lines = para.trim().split('\n').filter((l) => l.trim());
                      const isBulletList = lines.length > 0 && lines.every((l) => l.trim().startsWith('•'));
                      if (isBulletList) {
                        return (
                          <ul key={i} className={i > 0 ? 'mt-4 list-disc pl-6 space-y-1' : 'list-disc pl-6 space-y-1'}>
                            {lines.map((line, j) => (
                              <li key={j}>{linkify(line.replace(/^•\s*/, '').trim())}</li>
                            ))}
                          </ul>
                        );
                      }
                      return (
                        <p key={i} className={i > 0 ? 'mt-4' : ''}>{linkify(para)}</p>
                      );
                    })}
                  </div>
                </section>
              )
            )}
          </div>
        ) : isLesson7FullDoc ? (
          <div className="space-y-8">
            {LAB4_SECTIONS.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="text-xl font-semibold text-gray-900">{section.heading}</h2>
                {section.isCode ? (
                  <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono text-gray-900 border border-gray-200">
                    {section.content}
                  </pre>
                ) : (
                  <div className="text-base leading-7 text-gray-900">
                    {section.content.split(/\n\n+/).map((para, i) => {
                      const lines = para.trim().split('\n').filter((l) => l.trim());
                      const isBulletList = lines.length > 0 && lines.every((l) => l.trim().startsWith('•'));
                      if (isBulletList) {
                        return (
                          <ul key={i} className={i > 0 ? 'mt-4 list-disc pl-6 space-y-1' : 'list-disc pl-6 space-y-1'}>
                            {lines.map((line, j) => (
                              <li key={j}>{linkify(line.replace(/^•\s*/, '').trim())}</li>
                            ))}
                          </ul>
                        );
                      }
                      return (
                        <p key={i} className={i > 0 ? 'mt-4' : ''}>{linkify(para)}</p>
                      );
                    })}
                  </div>
                )}
              </section>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {instructions.map((item) => (
              <section key={item.step} className="space-y-2">
                <h2 className="text-xl font-semibold">{item.step}</h2>
                <div className="text-base leading-7 text-gray-900">
                  {item.instruction.split(/\n\n+/).map((para, i) => (
                    <p key={i} className={i > 0 ? 'mt-4' : ''}>{para}</p>
                  ))}
                </div>
                <div className="rounded-md border border-black/10 bg-gray-50 p-3">
                  <p className="text-xs text-gray-600 mb-1">Command</p>
                  <code className="text-sm text-black break-all">{item.command}</code>
                </div>
                <p className="text-sm text-gray-800">
                  <span className="font-medium">Expected result:</span> {item.expected}
                </p>
              </section>
            ))}
          </div>
        )}

        <div className="border-t border-black/10 pt-6 mt-8">
          {(params.courseId === 'c-fab' && (params.lessonId === 'c-fab-1' || params.lessonId === 'c-fab-2' || params.lessonId === 'c-fab-3' || params.lessonId === 'c-fab-4' || params.lessonId === 'c-fab-5' || params.lessonId === 'c-fab-6' || params.lessonId === 'c-fab-7')) ? (
            <Link
              href={`/akt-vm?courseId=${encodeURIComponent(params.courseId)}&lessonId=${encodeURIComponent(params.lessonId)}`}
              className="inline-flex items-center px-5 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition-colors"
            >
              Open AKT VM
            </Link>
          ) : (
            <Link
              href={`/modules/${params.moduleId}/courses/${params.courseId}/lessons/${params.lessonId}/practice`}
              className="inline-flex items-center px-5 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition-colors"
            >
              Open Lab Video
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
