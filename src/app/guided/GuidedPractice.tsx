"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { GuidedStepResult } from "@/lib/ai-schemas";
import { postJson } from "@/lib/ai-client";
import { stepsFor } from "@/lib/guided";
import { AiGate, ErrorNote } from "@/components/ai/AiGate";

export type GuidedProblem = { courseId: string; slug: string; title: string; summary: string; genai: boolean; optional: boolean };

export function GuidedPractice({ problems }: { problems: GuidedProblem[] }) {
  return (
    <AiGate what="Guided practice">
      <Practice problems={problems} />
    </AiGate>
  );
}

function Practice({ problems }: { problems: GuidedProblem[] }) {
  const [problem, setProblem] = useState<GuidedProblem | null>(null);
  if (!problem) {
    const groups: [string, GuidedProblem[]][] = [
      ["Classic problems", problems.filter((p) => !p.genai)],
      ["GenAI problems", problems.filter((p) => p.genai)],
    ];
    return (
      <div className="space-y-8">
        {groups.map(([label, list]) =>
          list.length === 0 ? null : (
            <section key={label}>
              <h2 className="text-lg font-semibold">{label}</h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {list.map((p) => (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onClick={() => setProblem(p)}
                      className="flex h-full w-full flex-col rounded-xl border border-border bg-surface p-4 text-left transition-colors hover:border-accent"
                    >
                      <span>
                        <span className="font-medium">{p.title}</span>
                        {p.optional && <span className="ml-2 rounded-full border border-border px-2 py-0.5 text-xs text-muted">Optional</span>}
                      </span>
                      <span className="mt-1 block text-sm text-muted">{p.summary}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ),
        )}
      </div>
    );
  }
  return <Stepper key={problem.slug} problem={problem} onExit={() => setProblem(null)} />;
}

function Stepper({ problem, onExit }: { problem: GuidedProblem; onExit: () => void }) {
  const steps = stepsFor(problem.slug, problem.genai);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>(() => steps.map(() => ""));
  const [results, setResults] = useState<(GuidedStepResult | null)[]>(() => steps.map(() => null));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(0);
  const step = steps[index];
  const result = results[index];

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  function goTo(i: number) {
    setIndex(i);
    setSeconds(0);
  }

  async function grade() {
    setBusy(true);
    setError("");
    const res = await postJson<GuidedStepResult>("/api/ai/guided", {
      courseId: problem.courseId,
      slug: problem.slug,
      stepId: step.id,
      answer: answers[index],
      earlier: steps.slice(0, index).map((s, i) => ({ step: s.title, answer: answers[i] })),
    });
    setBusy(false);
    if (!res.ok) return setError(res.error);
    setResults((r) => r.map((x, i) => (i === index ? res.data : x)));
  }

  const over = seconds > step.minutes * 60;
  const done = results.every(Boolean);
  const average = done ? Math.round(results.reduce((sum, r) => sum + (r?.score ?? 0), 0) / results.length) : null;

  return (
    <div>
      <button type="button" onClick={onExit} className="text-sm text-muted hover:text-text">← All problems</button>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight">{problem.title}</h2>
      <p className="mt-1 text-sm text-muted">
        {problem.summary} ·{" "}
        <Link href={`/courses/${problem.courseId}/${problem.slug}`} className="text-accent underline underline-offset-2">
          reference lesson
        </Link>{" "}
        (read it after you finish)
      </p>

      <ol className="mt-5 flex flex-wrap gap-2 text-xs">
        {steps.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => goTo(i)}
              className={`rounded-full border px-3 py-1 ${i === index ? "border-accent text-accent" : "border-border text-muted"}`}
            >
              {i + 1}. {s.title}
              {results[i] ? ` · ${results[i]!.score}` : ""}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-4 rounded-xl border border-border bg-surface p-4">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-medium">{step.title}</p>
          <p className={`font-mono text-xs ${over ? "text-warn" : "text-muted"}`}>
            {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")} / {step.minutes}:00
          </p>
        </div>
        <p className="mt-1 text-sm text-muted">{step.prompt}</p>
        <textarea
          value={answers[index]}
          onChange={(e) => setAnswers((a) => a.map((x, i) => (i === index ? e.target.value : x)))}
          rows={9}
          placeholder="Write what you would say or draw at this point in the interview…"
          className="mt-3 w-full rounded-lg border border-border bg-bg p-3 text-sm"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={grade}
            disabled={busy || answers[index].trim().length < 20}
            className="min-h-11 flex-1 rounded-lg bg-accent px-4 text-sm font-medium text-white disabled:opacity-40 dark:text-bg"
          >
            {busy ? "Grading…" : result ? "Grade again" : "Grade this step"}
          </button>
          {index < steps.length - 1 && (
            <button type="button" onClick={() => goTo(index + 1)} className="min-h-11 rounded-lg border border-border px-4 text-sm">
              Next step →
            </button>
          )}
        </div>
        {error && <ErrorNote error={error} />}
        {result && (
          <div className="mt-4 space-y-2 text-sm">
            <p className="text-2xl font-semibold">{result.score}<span className="text-sm text-muted">/100</span></p>
            {result.good.length > 0 && (
              <ul className="list-disc space-y-1 pl-5 text-good">{result.good.map((g) => <li key={g}>{g}</li>)}</ul>
            )}
            {result.missing.length > 0 && (
              <ul className="list-disc space-y-1 pl-5 text-warn">{result.missing.map((m) => <li key={m}>{m}</li>)}</ul>
            )}
            <p className="text-muted">{result.nextTime}</p>
          </div>
        )}
      </div>

      {average !== null && (
        <p className="mt-4 rounded-xl border border-border bg-surface p-4 text-sm">
          All steps graded. Average <span className="font-semibold">{average}/100</span>. Now read the{" "}
          <Link href={`/courses/${problem.courseId}/${problem.slug}`} className="text-accent underline underline-offset-2">reference lesson</Link>{" "}
          and compare your deep dives.
        </p>
      )}
    </div>
  );
}
