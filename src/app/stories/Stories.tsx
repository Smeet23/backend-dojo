"use client";

import { useState } from "react";
import Link from "next/link";
import type { StoryReview } from "@/lib/ai-schemas";
import { postJson, useAiStatus } from "@/lib/ai-client";
import { STORY_PROMPTS, type StoryPrompt } from "@/lib/stories";
import { useLocalDraft } from "@/lib/local-draft";
import { ErrorNote } from "@/components/ai/AiGate";

export function Stories() {
  return (
    <ol className="space-y-4">
      {STORY_PROMPTS.map((p) => (
        <Story key={p.id} prompt={p} />
      ))}
    </ol>
  );
}

function Story({ prompt }: { prompt: StoryPrompt }) {
  const [story, setStory] = useLocalDraft(`grokstack:story:${prompt.id}`);
  const [open, setOpen] = useState(false);
  const [review, setReview] = useState<StoryReview | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const ai = useAiStatus();
  const words = story.trim() ? story.trim().split(/\s+/).length : 0;

  async function critique() {
    setBusy(true);
    setError("");
    const res = await postJson<StoryReview>("/api/ai/story", { prompt: prompt.prompt, story });
    setBusy(false);
    if (!res.ok) return setError(res.error);
    setReview(res.data);
  }

  return (
    <li className="rounded-xl border border-border bg-surface p-4">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-start justify-between gap-3 text-left">
        <span className="font-medium">{prompt.prompt}</span>
        <span className="shrink-0 text-xs text-muted">{words > 0 ? `${words} words` : "empty"} {open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div className="mt-3">
          <p className="text-sm text-muted">{prompt.hint}</p>
          <textarea
            value={story}
            onChange={(e) => setStory(e.target.value)}
            rows={8}
            placeholder="Situation, task, what you did, result (with a number), what you learned…"
            className="mt-3 w-full rounded-lg border border-border bg-bg p-3 text-sm"
          />
          <p className="mt-1 text-xs text-muted">Saved in this browser. Aim for 150–250 words: about 90 seconds spoken.</p>
          {ai === "ready" ? (
            <button
              type="button"
              onClick={critique}
              disabled={busy || story.trim().length < 80}
              className="mt-3 min-h-11 w-full rounded-lg bg-accent px-4 text-sm font-medium text-white disabled:opacity-40 dark:text-bg"
            >
              {busy ? "Reading…" : "Critique this story"}
            </button>
          ) : (
            <p className="mt-3 text-sm text-muted">
              <Link href="/unlock" className="text-accent underline underline-offset-2">Unlock</Link> to get a critique.
            </p>
          )}
          {error && <ErrorNote error={error} />}
          {review && (
            <div className="mt-4 space-y-3 text-sm">
              <p className="text-2xl font-semibold">{review.score}<span className="text-sm text-muted">/100</span></p>
              {review.missing.length > 0 && (
                <div>
                  <p className="font-semibold">Missing or vague</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-warn">{review.missing.map((m) => <li key={m}>{m}</li>)}</ul>
                </div>
              )}
              {review.strengths.length > 0 && (
                <ul className="list-disc space-y-1 pl-5 text-good">{review.strengths.map((m) => <li key={m}>{m}</li>)}</ul>
              )}
              <div>
                <p className="font-semibold">They will ask</p>
                <ul className="mt-1 list-disc space-y-1 pl-5">{review.probes.map((m) => <li key={m}>{m}</li>)}</ul>
              </div>
              <div>
                <p className="font-semibold">Tighter version</p>
                <p className="mt-1 whitespace-pre-wrap rounded-lg bg-surface-2 p-3">{review.tightened}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </li>
  );
}
