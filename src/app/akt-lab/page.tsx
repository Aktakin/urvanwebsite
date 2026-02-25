'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, CheckCircle2, ClipboardCheck, Shield } from 'lucide-react';

type Option = {
  id: string;
  label: string;
};

type Question = {
  id: string;
  prompt: string;
  options: Option[];
  answer: string;
  explanation: string;
};

const questions: Question[] = [
  {
    id: 'q5',
    prompt: 'Which career role is most directly focused on monitoring alerts and triaging suspicious activity?',
    options: [
      { id: 'a', label: 'SOC Analyst' },
      { id: 'b', label: 'Penetration Tester' },
      { id: 'c', label: 'Security Engineer' },
      { id: 'd', label: 'GRC Analyst' },
    ],
    answer: 'a',
    explanation:
      'SOC analysts focus on security monitoring, detection, and initial investigation workflows.',
  },
  {
    id: 'q6',
    prompt: 'What does confidentiality in the CIA triad primarily protect against?',
    options: [
      { id: 'a', label: 'System downtime' },
      { id: 'b', label: 'Unauthorized disclosure of information' },
      { id: 'c', label: 'Data corruption' },
      { id: 'd', label: 'Hardware failure' },
    ],
    answer: 'b',
    explanation: 'Confidentiality ensures that sensitive information is not disclosed to unauthorized parties.',
  },
  {
    id: 'q8',
    prompt: 'Which action is a best practice when you receive an unexpected attachment from a contact?',
    options: [
      { id: 'a', label: 'Open it immediately to see what it is' },
      { id: 'b', label: 'Verify with the sender via another channel before opening' },
      { id: 'c', label: 'Forward it to colleagues to get a second opinion' },
      { id: 'd', label: 'Disable antivirus so it does not block the file' },
    ],
    answer: 'b',
    explanation: 'Unexpected attachments can deliver malware; confirming with the sender through a different channel reduces risk.',
  },
  {
    id: 'q9',
    prompt: 'What does availability in the CIA triad refer to?',
    options: [
      { id: 'a', label: 'Keeping data secret' },
      { id: 'b', label: 'Ensuring systems and data are accessible when needed' },
      { id: 'c', label: 'Preventing data modification' },
      { id: 'd', label: 'Backing up data once a year' },
    ],
    answer: 'b',
    explanation: 'Availability means authorized users can access systems and data when they need them, including resilience to outages and attacks.',
  },
  {
    id: 'q10',
    prompt: 'A link in an email says "Click here to verify your account now or it will be closed." What should you do?',
    options: [
      { id: 'a', label: 'Click the link to verify quickly' },
      { id: 'b', label: 'Open the real site in your browser by typing the URL and check your account there' },
      { id: 'c', label: 'Forward the email to IT and wait for a reply' },
      { id: 'd', label: 'Reply to the email with your password' },
    ],
    answer: 'b',
    explanation: 'Urgency and embedded links are common in phishing; going directly to the real site avoids fake login pages.',
  },
  {
    id: 'q13',
    prompt: 'Why should you keep software and devices updated?',
    options: [
      { id: 'a', label: 'Updates are only for new features' },
      { id: 'b', label: 'Updates often include security fixes for known vulnerabilities' },
      { id: 'c', label: 'Updates slow down the device' },
      { id: 'd', label: 'It is not necessary if you have antivirus' },
    ],
    answer: 'b',
    explanation: 'Patches fix security holes that attackers exploit; delaying updates leaves systems exposed.',
  },
  {
    id: 'q14',
    prompt: 'What is malware?',
    options: [
      { id: 'a', label: 'Software that improves performance' },
      { id: 'b', label: 'Malicious software intended to harm or compromise systems or data' },
      { id: 'c', label: 'A type of hardware' },
      { id: 'd', label: 'A backup tool' },
    ],
    answer: 'b',
    explanation: 'Malware includes viruses, ransomware, spyware, and other code designed to damage or gain unauthorized access.',
  },
  {
    id: 'q15',
    prompt: 'Who is typically responsible for setting security policies in an organization?',
    options: [
      { id: 'a', label: 'Only the IT department' },
      { id: 'b', label: 'Leadership and designated roles, with input from security and IT' },
      { id: 'c', label: 'Individual employees only' },
      { id: 'd', label: 'External vendors only' },
    ],
    answer: 'b',
    explanation: 'Security policies are set at the organizational level with leadership ownership and cross-functional input.',
  },
  {
    id: 'q16',
    prompt: 'What should you do if you think you clicked a phishing link?',
    options: [
      { id: 'a', label: 'Do nothing and hope for the best' },
      { id: 'b', label: 'Change passwords for affected accounts, run a scan, and report to IT if at work' },
      { id: 'c', label: 'Click it again to see what happens' },
      { id: 'd', label: 'Share the link with others to warn them' },
    ],
    answer: 'b',
    explanation: 'Quick containment: change credentials, check the device for malware, and report so the organization can respond.',
  },
  {
    id: 'q17',
    prompt: 'What is the main goal of a phishing attack?',
    options: [
      { id: 'a', label: 'To make your computer faster' },
      { id: 'b', label: 'To steal credentials, money, or sensitive data by tricking you' },
      { id: 'c', label: 'To install legitimate software' },
      { id: 'd', label: 'To improve your email security' },
    ],
    answer: 'b',
    explanation: 'Phishing aims to deceive you into giving up passwords, payment details, or other valuable information.',
  },
  {
    id: 'q20',
    prompt: 'Why is it risky to use public Wi‑Fi without extra precautions?',
    options: [
      { id: 'a', label: 'It is always safe' },
      { id: 'b', label: 'Others on the same network may be able to intercept or view your traffic' },
      { id: 'c', label: 'It is slower than home Wi‑Fi' },
      { id: 'd', label: 'It uses more battery' },
    ],
    answer: 'b',
    explanation: 'Public Wi‑Fi is often unencrypted or poorly secured; use a VPN or avoid sensitive activities on such networks.',
  },
  {
    id: 'q21',
    prompt: 'What does "insider threat" mean?',
    options: [
      { id: 'a', label: 'A threat that only comes from the internet' },
      { id: 'b', label: 'Risk from people inside the organization (e.g. employees) who may misuse access' },
      { id: 'c', label: 'A type of firewall' },
      { id: 'd', label: 'A natural disaster' },
    ],
    answer: 'b',
    explanation: 'Insider threats involve individuals with legitimate access who intentionally or accidentally cause harm.',
  },
  {
    id: 'q22',
    prompt: 'What is two-factor authentication (2FA)?',
    options: [
      { id: 'a', label: 'Using two different passwords' },
      { id: 'b', label: 'Using two forms of verification (e.g. password plus code or biometric)' },
      { id: 'c', label: 'Logging in twice' },
      { id: 'd', label: 'Having two user accounts' },
    ],
    answer: 'b',
    explanation: '2FA adds a second factor (something you have or are) in addition to something you know (password).',
  },
  {
    id: 'q23',
    prompt: 'Why should you lock your screen when stepping away from your desk?',
    options: [
      { id: 'a', label: 'It has no security benefit' },
      { id: 'b', label: 'It prevents others from accessing your session and data while you are away' },
      { id: 'c', label: 'It speeds up the computer' },
      { id: 'd', label: 'It is only required in public places' },
    ],
    answer: 'b',
    explanation: 'Screen lock limits physical access to your open applications and data when you are not present.',
  },
  {
    id: 'q24',
    prompt: 'What is a data breach?',
    options: [
      { id: 'a', label: 'A planned system maintenance' },
      { id: 'b', label: 'Unauthorized access to or exposure of sensitive or confidential data' },
      { id: 'c', label: 'A type of backup' },
      { id: 'd', label: 'A security drill' },
    ],
    answer: 'b',
    explanation: 'A data breach occurs when data is accessed, copied, or disclosed without authorization.',
  },
  {
    id: 'q26',
    prompt: 'Which is a good practice for handling sensitive documents?',
    options: [
      { id: 'a', label: 'Emailing them to personal accounts to work from home' },
      { id: 'b', label: 'Using approved secure channels and only with those who need access' },
      { id: 'c', label: 'Posting them in public chat channels' },
      { id: 'd', label: 'Leaving printed copies on shared desks' },
    ],
    answer: 'b',
    explanation: 'Sensitive data should be shared only through approved, secure means and only with people who need it.',
  },
  {
    id: 'q27',
    prompt: 'What does encryption do?',
    options: [
      { id: 'a', label: 'Deletes data permanently' },
      { id: 'b', label: 'Scrambles data so only authorized parties with the key can read it' },
      { id: 'c', label: 'Compresses files only' },
      { id: 'd', label: 'Speeds up the network' },
    ],
    answer: 'b',
    explanation: 'Encryption converts data into a form that is unreadable without the correct decryption key.',
  },
  {
    id: 'q28',
    prompt: 'What is an incident in cybersecurity?',
    options: [
      { id: 'a', label: 'A scheduled upgrade' },
      { id: 'b', label: 'A security event that could or did harm systems, data, or operations' },
      { id: 'c', label: 'A new feature release' },
      { id: 'd', label: 'A routine backup' },
    ],
    answer: 'b',
    explanation: 'An incident is an event that compromises or threatens the confidentiality, integrity, or availability of assets.',
  },
  {
    id: 'q29',
    prompt: 'Why should you log out of accounts on shared or public computers?',
    options: [
      { id: 'a', label: 'It is not necessary' },
      { id: 'b', label: 'The next user could otherwise access your account and data' },
      { id: 'c', label: 'It makes the computer faster' },
      { id: 'd', label: 'Only when the computer is slow' },
    ],
    answer: 'b',
    explanation: 'Failing to log out leaves your session and data accessible to anyone who uses the device next.',
  },
  {
    id: 'q30',
    prompt: 'What is the role of a Security Operations Center (SOC)?',
    options: [
      { id: 'a', label: 'Only to develop new software' },
      { id: 'b', label: 'To monitor, detect, and respond to security threats 24/7' },
      { id: 'c', label: 'Only to manage HR' },
      { id: 'd', label: 'To handle marketing only' },
    ],
    answer: 'b',
    explanation: 'SOCs continuously monitor the environment, analyze alerts, and coordinate response to security incidents.',
  },
  // Twisted variants (same concepts, different wording/scenarios)
  {
    id: 'q31',
    prompt: 'How would you best define the field of cybersecurity in one sentence?',
    options: [
      { id: 'a', label: 'Breaking into networks without permission' },
      { id: 'b', label: 'Safeguarding digital systems, information, and services from harm or unauthorized access' },
      { id: 'c', label: 'Installing antivirus and forgetting about it' },
      { id: 'd', label: 'Managing social media privacy only' },
    ],
    answer: 'b',
    explanation: 'Cybersecurity encompasses protection of systems, data, and services from digital threats across people, process, and technology.',
  },
  {
    id: 'q32',
    prompt: 'An email says "Your package could not be delivered. Click here to reschedule or it will be returned." What is the safest approach?',
    options: [
      { id: 'a', label: 'Click the link to reschedule immediately' },
      { id: 'b', label: "Go to the carrier's official website yourself and check tracking there" },
      { id: 'c', label: 'Reply to the email with your address' },
      { id: 'd', label: 'Ignore it and do nothing' },
    ],
    answer: 'b',
    explanation: 'Phishing often uses urgency and fake links. Always go to the real site via your own search or bookmark, not the link in the email.',
  },
  {
    id: 'q33',
    prompt: 'In the CIA triad, "only authorized parties can access the information" describes which principle?',
    options: [
      { id: 'a', label: 'Integrity' },
      { id: 'b', label: 'Confidentiality' },
      { id: 'c', label: 'Availability' },
      { id: 'd', label: 'Authentication' },
    ],
    answer: 'b',
    explanation: 'Confidentiality is about restricting access so that only authorized users can view or use the information.',
  },
  {
    id: 'q34',
    prompt: 'Why do security experts recommend a second factor (e.g. app or SMS code) in addition to your password?',
    options: [
      { id: 'a', label: 'So you can skip the password' },
      { id: 'b', label: 'So that even if someone steals your password, they still cannot log in without the second factor' },
      { id: 'c', label: 'To make login faster' },
      { id: 'd', label: 'Only because regulations require it' },
    ],
    answer: 'b',
    explanation: 'A second factor ensures that password theft alone is not enough to access the account.',
  },
  {
    id: 'q35',
    prompt: 'Which password habit is considered secure?',
    options: [
      { id: 'a', label: 'Reusing one strong password on every site' },
      { id: 'b', label: 'A unique, long passphrase or password for each critical account' },
      { id: 'c', label: 'Short passwords that are easy to remember' },
      { id: 'd', label: 'Storing passwords in an unencrypted note on your phone' },
    ],
    answer: 'b',
    explanation: 'Unique, long passwords per account prevent one breach from compromising all your accounts.',
  },
  {
    id: 'q36',
    prompt: 'Someone calls claiming to be from IT and asks you to confirm your password to "verify your account." This is an example of:',
    options: [
      { id: 'a', label: 'Legitimate account verification' },
      { id: 'b', label: 'Social engineering—trying to trick you into giving away credentials' },
      { id: 'c', label: 'A firewall test' },
      { id: 'd', label: 'A backup procedure' },
    ],
    answer: 'b',
    explanation: 'Real IT will not ask for your password. This is social engineering to obtain credentials.',
  },
  {
    id: 'q37',
    prompt: 'Software that locks your files and demands payment to unlock them is best described as:',
    options: [
      { id: 'a', label: 'Antivirus' },
      { id: 'b', label: 'Ransomware' },
      { id: 'c', label: 'A backup tool' },
      { id: 'd', label: 'A performance optimizer' },
    ],
    answer: 'b',
    explanation: 'Ransomware encrypts or blocks access to data and demands payment (often in cryptocurrency) to restore it.',
  },
  {
    id: 'q38',
    prompt: 'What is the main function of a firewall on a network?',
    options: [
      { id: 'a', label: 'To increase internet speed' },
      { id: 'b', label: 'To allow or block traffic based on rules and reduce unauthorized access' },
      { id: 'c', label: 'To store encrypted backups' },
      { id: 'd', label: 'To manage user passwords' },
    ],
    answer: 'b',
    explanation: 'Firewalls filter traffic between networks to enforce security policy and block unwanted or malicious access.',
  },
  {
    id: 'q39',
    prompt: 'You notice unfamiliar logins on your bank account. What should you do first?',
    options: [
      { id: 'a', label: 'Wait and see if it happens again' },
      { id: 'b', label: 'Change your password, sign out other sessions, and contact the bank' },
      { id: 'c', label: 'Post about it on social media' },
      { id: 'd', label: 'Disable the account permanently without contacting the bank' },
    ],
    answer: 'b',
    explanation: 'Containment first: secure the account (password, sessions) and notify the institution.',
  },
  {
    id: 'q40',
    prompt: 'Which statement best reflects "least privilege"?',
    options: [
      { id: 'a', label: 'All users should have administrator rights' },
      { id: 'b', label: 'Users and programs should have only the minimum access required for their role' },
      { id: 'c', label: 'Access should be granted only once per year' },
      { id: 'd', label: 'No one should have any access' },
    ],
    answer: 'b',
    explanation: 'Least privilege limits the impact of compromise or mistake by granting only necessary access.',
  },
];

function shuffleQuestions<T>(array: T[]): T[] {
  const out = [...array];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const QUESTIONS_PER_TEST = 5;
const CFAB1_COURSE = 'c-fab';
const CFAB1_LESSON = 'c-fab-1';

export default function AktLabPage() {
  const params = useSearchParams();
  const lessonId = params.get('lessonId');
  const courseId = params.get('courseId');

  const isCfab1 = courseId === CFAB1_COURSE && lessonId === CFAB1_LESSON;
  const [displayQuestions] = useState<Question[]>(() =>
    isCfab1 ? shuffleQuestions([...questions]).slice(0, QUESTIONS_PER_TEST) : questions.slice(0, QUESTIONS_PER_TEST)
  );

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const total = displayQuestions.length;
  const score = useMemo(
    () => displayQuestions.filter((q) => answers[q.id] === q.answer).length,
    [displayQuestions, answers]
  );
  const allAnswered = displayQuestions.every((q) => Boolean(answers[q.id]));

  const handleSubmit = () => {
    if (!allAnswered) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-wide text-emerald-300 font-semibold">AKT Lab Platform</p>
          <h1 className="text-3xl font-display font-bold text-white mt-1 flex items-center gap-2">
            <Shield size={22} className="text-emerald-300" />
            Welcome to Cybersecurity - Knowledge Check
          </h1>
          <p className="text-sm text-gray-300 mt-2">
            This AKT lab tests practical understanding for lesson 1. Complete each question and submit to view score
            and explanations.
            {isCfab1 && (
              <span className="block mt-1 text-emerald-200/90">
                5 questions are drawn at random from a pool of 30 each time you take the test.
              </span>
            )}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Context: course <span className="text-gray-200">{courseId || 'n/a'}</span>, lesson{' '}
            <span className="text-gray-200">{lessonId || 'n/a'}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-6">
          {displayQuestions.map((q, index) => (
            <section key={q.id} className="space-y-3">
              <h2 className="text-base font-semibold text-white">
                {index + 1}. {q.prompt}
              </h2>
              <div className="space-y-2">
                {q.options.map((option) => (
                  <label
                    key={option.id}
                    className="flex items-start gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-sm text-gray-200"
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={answers[q.id] === option.id}
                      onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: option.id }))}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
              {submitted && (
                <div
                  className={`rounded-lg border px-3 py-2 text-sm ${
                    answers[q.id] === q.answer
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100'
                      : 'border-amber-400/30 bg-amber-500/10 text-amber-100'
                  }`}
                >
                  {answers[q.id] === q.answer ? (
                    <p className="inline-flex items-center gap-2">
                      <CheckCircle2 size={14} /> Correct. {q.explanation}
                    </p>
                  ) : (
                    <p className="inline-flex items-center gap-2">
                      <AlertCircle size={14} /> Not quite. {q.explanation}
                    </p>
                  )}
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-300 inline-flex items-center gap-2">
            <ClipboardCheck size={16} className="text-emerald-300" />
            {allAnswered ? 'Ready to submit.' : 'Answer all questions to submit.'}
          </p>
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className={`px-4 py-2 rounded-lg text-sm font-medium border ${
              allAnswered
                ? 'border-emerald-300/30 bg-emerald-500/20 text-emerald-100 hover:bg-emerald-500/30'
                : 'border-white/10 bg-white/5 text-gray-500 cursor-not-allowed'
            }`}
          >
            Submit AKT Test
          </button>
        </div>

        {submitted && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold text-white">Result</h3>
            <p className="text-sm text-gray-300 mt-2">
              You scored <span className="text-emerald-300 font-semibold">{score}</span> / {total}.
            </p>
            <p className="text-sm text-gray-400 mt-2">
              Target for lesson completion: at least 4/{total}. If below target, review Notes and Lab Instructions, then
              retake.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
