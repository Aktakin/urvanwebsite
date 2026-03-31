import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCourseById } from '@/data/courses';
import { LAB1_INSTRUCTIONS } from '@/content/lab1-instructions';
import { LAB2_INSTRUCTIONS } from '@/content/lab2-instructions';
import { LAB3_SECTIONS, LAB3_INSTALL_PLATFORMS, LAB3_INSTALL_VERIFY } from '@/content/lab3-instructions';
import { LAB4_SECTIONS } from '@/content/lab4-instructions';
import { linkify } from '@/lib/linkify';
import { WiresharkInstallPicker } from '@/components/WiresharkInstallPicker';

type PageProps = {
  params: {
    moduleId: string;
    courseId: string;
    lessonId: string;
  };
};

export default function LessonPracticePage({ params }: PageProps) {
  const course = getCourseById(params.courseId);
  if (!course) return notFound();

  const lesson = course.lessons.find((item) => item.id === params.lessonId);
  if (!lesson) return notFound();
  const isCfabLessonOne = params.courseId === 'c-fab' && params.lessonId === 'c-fab-1';
  const isCfabLessonTwo = params.courseId === 'c-fab' && params.lessonId === 'c-fab-2';
  const isCfabLessonThree = params.courseId === 'c-fab' && params.lessonId === 'c-fab-3';
  const isCfabLessonFourToSeven =
    params.courseId === 'c-fab' &&
    (params.lessonId === 'c-fab-4' || params.lessonId === 'c-fab-5' || params.lessonId === 'c-fab-6' || params.lessonId === 'c-fab-7');
  const isCfabLessonSeven = params.courseId === 'c-fab' && params.lessonId === 'c-fab-7';
  const useAktVm = isCfabLessonOne || isCfabLessonTwo || isCfabLessonThree || isCfabLessonFourToSeven;
  const practiceHref = useAktVm
    ? `/akt-vm?courseId=${encodeURIComponent(params.courseId)}&lessonId=${encodeURIComponent(params.lessonId)}`
    : `/linux-lab?courseId=${encodeURIComponent(params.courseId)}&lessonId=${encodeURIComponent(params.lessonId)}`;
  const labTitle = useAktVm ? 'AKT Virtual Lab workspace' : 'Virtual Machine workspace';
  const tipText = useAktVm
    ? 'Tip: This AKT lab is a restricted environment. Follow the guided instructions below (they also appear as brief.txt inside the VM).'
    : 'Tip: Keep this page open in one tab and the Virtual Machine in another tab for easier step-by-step practice.';

  return (
    <div className="min-h-screen bg-white text-black pt-4 sm:pt-6 pb-12">
      <div className="max-w-3xl mx-auto px-6 pt-[30px] space-y-6">
        <div className="border-b border-black/10 pb-4">
          <p className="text-xs uppercase tracking-wide text-gray-600">
            {useAktVm ? 'AKT VM · Practice Lab' : 'Practice Lab'}
          </p>
          <h1 className="text-3xl font-semibold mt-1">{lesson.title}</h1>
          <p className="text-base text-gray-800 mt-2">
            {useAktVm
              ? 'Launch the AKT Virtual Machine to run this lesson’s simulation. Sign in with akt / 1234.'
              : `Launch the ${labTitle} to practice this lesson hands-on.`}
          </p>
        </div>

        {isCfabLessonOne && (
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Lab instructions</h2>
            <p className="text-sm text-gray-600">
              The same instructions appear inside the VM as <strong>brief.txt</strong> (Notes app or Folder Structure). Follow them step by step.
            </p>
            <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans leading-relaxed">
              {LAB1_INSTRUCTIONS}
            </pre>
          </div>
        )}

        {isCfabLessonTwo && (
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Lab instructions</h2>
            <p className="text-sm text-gray-600">
              The same instructions appear inside the VM as <strong>brief.txt</strong> (Notes app or Folder Structure). Follow them step by step.
            </p>
            <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans leading-relaxed">
              {LAB2_INSTRUCTIONS}
            </pre>
          </div>
        )}

        {isCfabLessonThree && (
          <div className="space-y-6">
            <p className="text-sm text-gray-600">
              Follow these instructions on your own machine. Use only your own network or an authorized lab. Do not capture traffic on public Wi-Fi or networks you do not control.
            </p>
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
          </div>
        )}

        {isCfabLessonSeven && (
          <div className="space-y-6">
            <p className="text-sm text-gray-600">
              Local lab only. Use your own machine, localhost, and fake credentials. Do not capture traffic you do not own or have permission to capture.
            </p>
            <div className="space-y-8 max-w-4xl">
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
          </div>
        )}

        <div className="text-sm">
          <Link href={`/modules/${params.moduleId}/courses/${params.courseId}`} className="text-blue-700 underline">
            Back to Course
          </Link>
        </div>

        <div className="border-t border-black/10 pt-6 mt-8 space-y-3">
          <Link
            href={practiceHref}
            className="inline-flex items-center px-5 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition-colors"
          >
            {useAktVm ? 'Open AKT VM' : 'Open Lab Video'}
          </Link>
          <p className="text-sm text-gray-700">
            {tipText}
          </p>
        </div>
      </div>
    </div>
  );
}
