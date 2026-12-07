"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import type { AiReport, Scorecard } from "@/lib/ai-schemas";
import { postJson } from "@/lib/ai-client";
import { ROUNDS, ROUNDS_COURSE_ID, type Round } from "@/lib/rounds";
import { AiGate, ErrorNote } from "@/components/ai/AiGate";
import { ChatView } from "@/components/ai/ChatView";
import { PastReports, ScorecardView, type LectureOption } from "@/components/ai/Reports";

const KICKOFF = "Hi, I'm ready. Please start the interview.";

/** Lessons each round draws on, so scorecard gaps can link to them. */
type Props = { lessons: LectureOption[] };

export function RoundMock(props: Props) {
  return (
    <AiGate what="Mock interviews">
      <Rounds {...props} />
    </AiGate>
  );
}

function Rounds({ lessons }: Props) {
  const [round, setRound] = useState<Round>(ROUNDS[0]);
  const [phase, setPhase] = useState<"setup" | "live" | "done">("setup");
  const [scorecard, setScorecard] = useState<Scorecard | null>(null);
  const [scoring, setScoring] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(0);
  const chat = useChat({ transport: new DefaultChatTransport({ api: "/api/ai/interview" }) });

  const setup = {
    courseId: ROUNDS_COURSE_ID,
    lectureIds: [],
    mode: round.mode === "design" ? ("design" as const) : ("concepts" as const),
    round: round.id,
  };
  const send = (text: string) => chat.sendMessage({ text }, { body: setup });
  const answered = chat.messages.filter((m) => m.role === "user").length - 1;
  const busy = chat.status === "submitted" || chat.status === "streaming";

  function start(r: Round) {
    setRound(r);
    chat.setMessages([]);
    setScorecard(null);
    setError("");
    setPhase("live");
    chat.sendMessage(
      { text: KICKOFF },
      { body: { courseId: ROUNDS_COURSE_ID, lectureIds: [], mode: r.mode === "design" ? "design" : "concepts", round: r.id } },
    );
  }

  async function finish() {
    setScoring(true);
    setError("");
    const res = await postJson<AiReport>("/api/ai/interview/score", { ...setup, title: `${round.title} round`, messages: chat.messages });
    setScoring(false);
    if (!res.ok) return setError(res.error);
    if (res.data.kind === "interview") setScorecard(res.data.data);
    setPhase("done");
    setSaved((n) => n + 1);
  }

  return (
    <div>
      {phase === "setup" && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {ROUNDS.map((r) => (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => start(r)}
                className="flex h-full w-full flex-col rounded-xl border border-border bg-surface p-4 text-left transition-colors hover:border-accent"
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="font-medium">{r.title}</span>
                  <span className="shrink-0 text-xs text-muted">~{r.minutes} min</span>
                </span>
                <span className="mt-1 text-sm text-muted">{r.blurb}</span>
                <span className="mt-3 text-xs text-muted">Graded on: {r.focus.join(" · ")}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {phase !== "setup" && (
        <div className="rounded-xl border border-border bg-surface-2/40 p-3 sm:p-4">
          <p className="mb-3 text-xs text-muted">
            {round.title} · ~{round.minutes} min · answer as you would out loud; one question at a time.
          </p>
          <ChatView
            chat={chat}
            send={send}
            placeholder={phase === "done" ? "Interview finished" : "Your answer…"}
            hiddenUserTexts={[KICKOFF]}
            labels={{ user: "You", assistant: "Interviewer" }}
          />
          {phase === "live" && (
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={finish}
                disabled={scoring || busy || answered < 1}
                className="min-h-11 flex-1 rounded-lg bg-accent px-4 text-sm font-medium text-white disabled:opacity-40 dark:text-bg"
              >
                {scoring ? "Scoring… (10-30s)" : answered < 1 ? "Answer a question to finish" : `End & get scorecard (${answered} answered)`}
              </button>
              <button type="button" onClick={() => setPhase("setup")} disabled={scoring} className="min-h-11 rounded-lg border border-border px-4 text-sm">
                Cancel
              </button>
            </div>
          )}
          {error && <ErrorNote error={error} />}
        </div>
      )}

      {phase === "done" && scorecard && (
        <div className="mt-6 rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-3 text-lg font-semibold">Scorecard</h2>
          <ScorecardView data={scorecard} courseId={ROUNDS_COURSE_ID} lectures={lessons} />
          <button type="button" onClick={() => setPhase("setup")} className="mt-5 min-h-11 w-full rounded-lg bg-accent px-4 text-sm font-medium text-white dark:text-bg">
            Pick another round
          </button>
        </div>
      )}

      <PastReports courseId={ROUNDS_COURSE_ID} kind="interview" lectures={lessons} refresh={saved} />
    </div>
  );
}
