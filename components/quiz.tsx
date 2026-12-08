"use client";
import { useState } from "react";
import { CheckCircle2, ChevronRight } from "lucide-react";
type Q = {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
};
export function Quiz({ questions }: { questions: Q[] }) {
  const [index, setIndex] = useState(0),
    [answers, setAnswers] = useState<Record<string, string>>({}),
    [finished, setFinished] = useState(false);
  const q = questions[index];
  if (finished) {
    return (
      <div className="mt-8 rounded-2xl bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto text-brand" size={38} />
        <h2 className="mt-4 text-2xl font-semibold">Practice complete</h2>
        <p className="mt-2 text-muted">
          You answered {Object.keys(answers).length} of {questions.length}{" "}
          questions.
        </p>
        <button
          onClick={() => {
            setIndex(0);
            setAnswers({});
            setFinished(false);
          }}
          className="mt-5 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white"
        >
          Try again
        </button>
      </div>
    );
  }
  return (
    <div className="mt-8 mx-auto max-w-2xl rounded-2xl border border-black/5 bg-white p-6 sm:p-8">
      <div className="mb-6 flex justify-between text-xs text-muted">
        <span>
          Question {index + 1} / {questions.length}
        </span>
        <span>
          {Math.round(((index + 1) / questions.length) * 100)}% complete
        </span>
      </div>
      <h2 className="text-xl font-semibold leading-8">{q.prompt}</h2>
      <div className="mt-6 space-y-3">
        {q.options.map((o, i) => (
          <button
            key={o.id}
            onClick={() => setAnswers({ ...answers, [q.id]: o.id })}
            className={`w-full rounded-xl border p-4 text-left text-sm ${answers[q.id] === o.id ? "border-brand bg-brand-soft" : "border-black/10 hover:bg-paper"}`}
          >
            <span className="mr-3 text-xs text-muted">
              {String.fromCharCode(65 + i)}
            </span>
            {o.text}
          </button>
        ))}
      </div>
      <div className="mt-7 flex justify-between">
        <button
          disabled={!index}
          onClick={() => setIndex(index - 1)}
          className="rounded-xl border px-4 py-3 text-sm disabled:opacity-30"
        >
          Previous
        </button>
        <button
          disabled={!answers[q.id]}
          onClick={() =>
            index === questions.length - 1
              ? setFinished(true)
              : setIndex(index + 1)
          }
          className="flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white disabled:opacity-40"
        >
          {index === questions.length - 1 ? "Finish" : "Continue"}
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
