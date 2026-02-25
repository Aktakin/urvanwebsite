'use client';

import { useMemo, useState } from 'react';
import {
  MITM_TEST_QUESTIONS,
  MITM_QUESTIONS_PER_TEST,
  type MitmTestQuestion,
} from '@/content/mitm-test-questions';

function shuffle<T>(array: T[]): T[] {
  const out = [...array];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function pickRandom(questions: MitmTestQuestion[], n: number): MitmTestQuestion[] {
  return shuffle(questions).slice(0, n);
}

export function MitmTestQuiz() {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const questions = useMemo(
    () => pickRandom(MITM_TEST_QUESTIONS, MITM_QUESTIONS_PER_TEST),
    []
  );

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const correctCount = questions.filter(
    (q) => selected[q.id] === q.correctIndex
  ).length;
  const allAnswered = questions.every((q) => selected[q.id] !== undefined);

  return (
    <div className="space-y-8">
      <p className="text-sm text-gray-600">
        {questions.length} questions from the MITM notes and lab (different set each time). Choose one answer per question, then submit.
      </p>

      <div className="space-y-8">
        {questions.map((q, qIndex) => {
          const userChoice = selected[q.id];
          const isCorrect = userChoice === q.correctIndex;
          const showResult = submitted;

          return (
            <div
              key={q.id}
              className={`rounded-lg border p-5 ${
                showResult
                  ? isCorrect
                    ? 'border-green-600 bg-green-50/50'
                    : 'border-red-600 bg-red-50/50'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <h3 className="font-semibold text-gray-900 mb-3">
                {qIndex + 1}. {q.question}
              </h3>
              <div className="space-y-2">
                {q.options.map((opt, optIndex) => {
                  const isSelected = userChoice === optIndex;
                  const isCorrectOption = optIndex === q.correctIndex;
                  const showCorrect = showResult && isCorrectOption;
                  const showWrong = showResult && isSelected && !isCorrect;

                  return (
                    <label
                      key={optIndex}
                      className={`flex items-start gap-3 p-3 rounded-md border cursor-pointer ${
                        submitted
                          ? 'cursor-default'
                          : 'hover:bg-gray-50'
                      } ${
                        showCorrect
                          ? 'border-green-600 bg-green-100/50'
                          : showWrong
                            ? 'border-red-600 bg-red-100/50'
                            : isSelected
                              ? 'border-black bg-gray-100'
                              : 'border-gray-200'
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        checked={isSelected}
                        onChange={() => handleSelect(q.id, optIndex)}
                        disabled={submitted}
                        className="mt-1"
                      />
                      <span className="text-base text-gray-900">{opt}</span>
                      {showResult && isCorrectOption && (
                        <span className="ml-auto text-sm font-medium text-green-700">
                          Correct
                        </span>
                      )}
                      {showWrong && (
                        <span className="ml-auto text-sm font-medium text-red-700">
                          Your answer
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitted || !allAnswered}
          className="px-5 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {submitted ? 'Submitted' : 'Submit answers'}
        </button>
        {!allAnswered && !submitted && (
          <p className="text-sm text-gray-500">
            Answer all {questions.length} questions to submit.
          </p>
        )}
      </div>

      {submitted && (
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-5">
          <p className="text-lg font-semibold text-gray-900">
            Score: {correctCount} / {questions.length}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            {correctCount >= 4
              ? 'Well done. You show good understanding of MITM concepts.'
              : 'Review the Notes and Lab Instructions, then try the test again for a new set of questions.'}
          </p>
        </div>
      )}
    </div>
  );
}
