"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { DrillReview } from "@/lib/ai-schemas";
import { postJson, useAiStatus } from "@/lib/ai-client";
import { DRILLS, type Drill } from "@/lib/drills";
import { useLocalDraft } from "@/lib/local-draft";
import { ErrorNote } from "@/components/ai/AiGate";

export function Drills() {
  const [drill, setDrill] = useState<Drill | null>(null);
  if (drill) return <DrillView key={drill.id} drill={drill} onExit={() => setDrill(null)} />;
  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {DRILLS.map((d, i) => (
        <li key={d.id}>
          <button type="button" onClick={() => setDrill(d)} className="flex h-full w-full flex-col rounded-xl border border-border bg-surface p-4 text-left hover:border-accent">
            <span className="flex items-baseline justify-between gap-2">
              <span className="font-medium">{i + 1}. {d.title}</span>
              <span className="shrink-0 text-xs text-muted">{d.minutes} min</span>
            </span>
            <span className="mt-1 block text-xs text-muted">{d.seenAt}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}

function DrillView({ drill, onExit }: { drill: Drill; onExit: () => void }) {
  const [code, setCode] = useLocalDraft(`grokstack:drill:${drill.id}`);
  const [started, setStarted] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [review, setReview] = useState<DrillReview | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const ai = useAiStatus();

  useEffect(() => {
    if (started === null) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [started]);

  const elapsed = started === null ? 0 : Math.max(0, Math.floor((now - started) / 1000));
  const over = elapsed > drill.minutes * 60;

  async function submit() {
    setBusy(true);
    setError("");
    const res = await postJson<DrillReview>("/api/ai/drill", { drillId: drill.id, code, minutesUsed: Math.round(elapsed / 60) });
    setBusy(false);
    if (!res.ok) return setError(res.error);
    setReview(res.data);
  }

  return (
    <div>
      <button type="button" onClick={onExit} className="text-sm text-muted hover:text-text">← All drills</button>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight">{drill.title}</h2>
      <p className="mt-1 text-xs text-muted">{drill.seenAt} · {drill.minutes} minutes</p>
      <p className="mt-4">{drill.prompt}</p>
      <pre className="mt-3 overflow-x-auto rounded-lg bg-surface-2 p-3 text-sm"><code>{drill.signature}</code></pre>
      <p className="mt-4 text-sm font-medium">Tests</p>
      <pre className="mt-1 overflow-x-auto rounded-lg bg-surface-2 p-3 text-sm"><code>{drill.tests}</code></pre>

      <div className="mt-5 rounded-xl border border-border bg-surface p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm text-muted">Write it in your editor, run the tests, then paste it here.</p>
          {started === null ? (
            <button
              type="button"
              onClick={() => {
                setStarted(Date.now());
                setNow(Date.now());
              }}
              className="min-h-9 rounded-lg border border-border px-3 text-sm"
            >
              Start timer
            </button>
          ) : (
            <p className={`font-mono text-sm ${over ? "text-warn" : "text-muted"}`}>
              {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")} / {drill.minutes}:00
            </p>
          )}
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={14}
          spellCheck={false}
          placeholder="# paste your solution"
          className="mt-3 w-full rounded-lg border border-border bg-bg p-3 font-mono text-sm"
        />
        {ai === "ready" ? (
          <button
            type="button"
            onClick={submit}
            disabled={busy || code.trim().length < 40}
            className="mt-3 min-h-11 w-full rounded-lg bg-accent px-4 text-sm font-medium text-white disabled:opacity-40 dark:text-bg"
          >
            {busy ? "Reviewing… (10-30s)" : "Review my code"}
          </button>
        ) : (
          <p className="mt-3 text-sm text-muted">
            <Link href="/unlock" className="text-accent underline underline-offset-2">Unlock</Link> to get an AI review of your code.
          </p>
        )}
        {error && <ErrorNote error={error} />}
        {review && (
          <div className="mt-4 space-y-3 text-sm">
            <p>
              <span className="text-2xl font-semibold">{review.score}</span>
              <span className="text-muted">/100 · {review.verdict} · {review.complexity}</span>
            </p>
            {review.bugs.length > 0 && (
              <div>
                <p className="font-semibold">Bugs</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-bad">{review.bugs.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            )}
            {review.style.length > 0 && (
              <div>
                <p className="font-semibold">Interviewer notes</p>
                <ul className="mt-1 list-disc space-y-1 pl-5">{review.style.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            )}
            <p><span className="font-semibold">Next question:</span> {review.followUp}</p>
          </div>
        )}
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium">Follow-ups to prepare</p>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted">{drill.followUps.map((f) => <li key={f}>{f}</li>)}</ul>
        {drill.lesson && (
          <p className="mt-3 text-sm">
            Related: <Link href={drill.lesson.href} className="text-accent underline underline-offset-2">{drill.lesson.label}</Link>
          </p>
        )}
      </div>
    </div>
  );
}
