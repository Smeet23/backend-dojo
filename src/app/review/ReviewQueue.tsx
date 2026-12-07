"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReviewGroup } from "@/app/api/questions/route";
import { postJson } from "@/lib/ai-client";
import { useProgress } from "@/lib/progress";
import { Quiz } from "@/components/quiz/Quiz";

const SIZE = 10;

/** Every question you've missed, across all courses, until you answer it right enough times. */
export function ReviewQueue() {
  const progress = useProgress();
  const missed = useMemo(() => Object.keys(progress.misses).sort(), [progress.misses]);
  const key = missed.join(",");
  const [groups, setGroups] = useState<ReviewGroup[] | null>(null);
  const [active, setActive] = useState<{ n: number; group: ReviewGroup } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (active) return; // don't reshuffle the list mid-round
    if (missed.length === 0) return;
    let live = true;
    postJson<ReviewGroup[]>("/api/questions", { ids: missed }).then((r) => {
      if (!live) return;
      if (r.ok) setGroups(r.data);
      else setError(r.error);
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, active]);

  const shown = missed.length === 0 ? [] : groups;
  if (error) return <p className="text-sm text-bad">{error}</p>;
  if (!shown) return <p className="text-sm text-muted">Loading your missed questions…</p>;
  if (shown.length === 0) {
    return (
      <p className="rounded-xl border border-border bg-surface p-4 text-sm text-muted">
        Nothing to review. Questions you miss in any quiz land here and stay until you answer them correctly.
      </p>
    );
  }

  if (active) {
    const start = () => {
      const g = active.group;
      // Most-missed first, then a random slice of the rest.
      const ordered = [...g.questions].sort((a, b) => (progress.misses[b.id] ?? 0) - (progress.misses[a.id] ?? 0) || Math.random() - 0.5);
      setActive({ n: active.n + 1, group: { ...g, questions: ordered.slice(0, SIZE) } });
    };
    return (
      <div>
        <button type="button" onClick={() => setActive(null)} className="mb-4 text-sm text-muted hover:text-text">← Review queue</button>
        <Quiz
          key={active.n}
          questions={active.group.questions}
          courseId={active.group.courseId}
          lectureSlugs={active.group.lectureSlugs}
          title={`Review · ${active.group.title}`}
          onRestart={start}
        />
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {shown.map((g) => (
        <li key={g.courseId}>
          <button
            type="button"
            onClick={() => {
              const ordered = [...g.questions].sort((a, b) => (progress.misses[b.id] ?? 0) - (progress.misses[a.id] ?? 0));
              setActive({ n: 1, group: { ...g, questions: ordered.slice(0, SIZE) } });
            }}
            className="flex w-full items-center justify-between rounded-xl border border-border bg-surface p-4 text-left hover:border-accent"
          >
            <span className="font-medium">{g.title}</span>
            <span className="text-sm text-muted">{g.questions.length} to review →</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
