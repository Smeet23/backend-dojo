"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { TodayLesson, TodayPayload, TodayQuestion } from "@/app/api/today/route";
import type { Question, Response } from "@/lib/types";
import type { GradeResult, WrittenQuestion } from "@/lib/ai-schemas";
import { addDays, daysBetween, dueIds, nextCard, pickLessons, seedMisses, sessionSize, streak } from "@/lib/daily";
import { updateDaily, useDaily } from "@/lib/daily-store";
import { grade, responseText } from "@/lib/quiz";
import { recordAnswer, useProgress } from "@/lib/progress";
import { postJson, useAiStatus } from "@/lib/ai-client";
import { QuestionView, emptyResponse, isComplete } from "@/components/quiz/QuestionView";
import { GradeFeedback, WhyWrong } from "@/components/quiz/AiAnswer";
import { Markdown } from "@/components/ai/Markdown";
import { ErrorNote } from "@/components/ai/AiGate";

type Step =
  | { kind: "review"; item: TodayQuestion; repeat?: boolean }
  | { kind: "guess"; lesson: TodayLesson; question: Question }
  | { kind: "read"; lesson: TodayLesson }
  | { kind: "check"; lesson: TodayLesson; question: Question; last: boolean }
  | { kind: "say"; lesson: TodayLesson }
  | { kind: "done" };

const btn = "min-h-12 w-full rounded-xl bg-accent px-4 text-base font-medium text-white disabled:opacity-40 dark:text-bg";
const ghost = "min-h-11 rounded-xl border border-border px-4 text-sm font-medium hover:bg-surface-2";

function buildSteps(data: TodayPayload, sayLesson: TodayLesson | null): Step[] {
  const steps: Step[] = data.review.map((item) => ({ kind: "review", item }));
  for (const lesson of data.lessons) {
    // Guess on a concept question (not an estimate); check with a scenario and an estimate.
    const guess = lesson.questions.find((q) => q.type === "mcq" || q.type === "multiple") ?? lesson.questions[0];
    const others = lesson.questions.filter((q) => q !== guess);
    const rank = (q: Question) => (q.type === "scenario" ? 0 : q.type === "number" ? 1 : 2);
    const rest = [...others].sort((a, b) => rank(a) - rank(b));
    if (guess) steps.push({ kind: "guess", lesson, question: guess });
    steps.push({ kind: "read", lesson });
    const checks = rest.slice(0, 2);
    checks.forEach((question, i) => steps.push({ kind: "check", lesson, question, last: i === checks.length - 1 }));
    if (checks.length === 0) steps.push({ kind: "check", lesson, question: guess, last: true });
  }
  if (sayLesson) steps.push({ kind: "say", lesson: sayLesson });
  steps.push({ kind: "done" });
  return steps;
}

function section(step: Step): string {
  if (step.kind === "review") return "Review";
  if (step.kind === "say") return "Say it";
  if (step.kind === "done") return "Done";
  return "Learn";
}

export function Today() {
  const { state, today, ready } = useDaily();
  const progress = useProgress();
  const size = sessionSize(state.minutes);
  const [data, setData] = useState<TodayPayload | null>(null);
  const [error, setError] = useState("");
  const [steps, setSteps] = useState<Step[] | null>(null);
  const [at, setAt] = useState(0);
  const [stats, setStats] = useState({ answered: 0, correct: 0 });
  const [round, setRound] = useState(0);

  const doneToday = state.days.includes(today);
  const planLessons = useMemo(() => {
    const p = state.plan;
    if (p && p.date === today && p.lessons.some((k) => !state.learned[k])) return p.lessons;
    return pickLessons(state.learned, size.lessons);
  }, [state.plan, state.learned, today, size.lessons]);
  const deck = useMemo(() => seedMisses(state.deck, Object.keys(progress.misses), today), [state.deck, progress.misses, today]);
  const due = useMemo(() => dueIds(deck, today).slice(0, size.review), [deck, today, size.review]);
  const fillFrom = useMemo(() => Object.entries(progress.lessons).filter(([, l]) => l.done).map(([k]) => k), [progress.lessons]);
  const requestKey = `${today}|${planLessons.join(",")}|${state.minutes}|${round}`;

  // Load today's cards once per day/plan; answering cards mid-session doesn't refetch.
  useEffect(() => {
    if (!ready || !today || steps) return;
    let live = true;
    postJson<TodayPayload>("/api/today", {
      due,
      lessons: planLessons,
      fillFrom: fillFrom.slice(0, 400),
      exclude: Object.keys(deck).slice(0, 6000),
      fillCount: Math.max(0, size.review - due.length),
    }).then((r) => {
      if (!live) return;
      if (r.ok) setData(r.data);
      else setError(r.error);
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, requestKey]);

  if (!ready || !today) return <p className="text-sm text-muted">Loading…</p>;

  const daysLeft = daysBetween(today, state.interviewDate);
  const run = streak(state.days, today);

  function start() {
    if (!data) return;
    // Practise out loud on something learned on an earlier day, so it's recall, not rereading.
    const earlier = Object.entries(state.learned)
      .filter(([, d]) => d < today)
      .sort(([, a], [, b]) => b.localeCompare(a))
      .map(([k]) => k);
    const sayKey = earlier[0] ?? data.lessons[0]?.key;
    const sayLesson = data.lessons.find((l) => l.key === sayKey) ?? (sayKey ? lessonStub(sayKey) : null);
    updateDaily((s) => ({ ...s, deck: seedMisses(s.deck, Object.keys(progress.misses), today), plan: { date: today, lessons: planLessons } }));
    setSteps(buildSteps(data, sayLesson));
    setAt(0);
    setStats({ answered: 0, correct: 0 });
  }

  function answered(q: Question, score: number) {
    recordAnswer(q.id, score);
    const correct = score === 1;
    updateDaily((s) => ({ ...s, deck: { ...s.deck, [q.id]: nextCard(s.deck[q.id], correct, today, s.interviewDate) } }));
    setStats((x) => ({ answered: x.answered + 1, correct: x.correct + (correct ? 1 : 0) }));
    // A missed review card comes back once more at the end of the review block.
    const step = steps![at];
    if (!correct && step.kind === "review" && !step.repeat) {
      setSteps((all) => {
        const list = [...all!];
        const end = list.findIndex((s, i) => i > at && s.kind !== "review");
        list.splice(end === -1 ? list.length : end, 0, { kind: "review", item: step.item, repeat: true });
        return list;
      });
    }
  }

  function next() {
    const step = steps![at];
    if (step.kind === "check" && step.last) updateDaily((s) => ({ ...s, learned: { ...s.learned, [step.lesson.key]: today } }));
    if (steps![at + 1]?.kind === "done") {
      updateDaily((s) => (s.days.includes(today) ? s : { ...s, days: [...s.days, today].slice(-400) }));
    }
    setAt(at + 1);
    window.scrollTo({ top: 0 });
  }

  function skipSection() {
    const current = section(steps![at]);
    let i = at;
    while (i < steps!.length - 1 && section(steps![i]) === current) i++;
    if (steps![i].kind === "done") updateDaily((s) => (s.days.includes(today) ? s : { ...s, days: [...s.days, today].slice(-400) }));
    setAt(i);
  }

  function close() {
    setSteps(null);
    setData(null);
    setRound((n) => n + 1);
  }

  if (steps) {
    const step = steps[at];
    const pct = Math.round((at / (steps.length - 1)) * 100);
    return (
      <div>
        <div className="mb-4 flex items-center justify-between gap-3 text-sm">
          <button type="button" onClick={close} className="text-muted hover:text-text">✕ Close</button>
          <span className="font-medium">{section(step)}</span>
          {step.kind !== "done" ? (
            <button type="button" onClick={skipSection} className="text-muted hover:text-text">Skip {section(step).toLowerCase()} →</button>
          ) : (
            <span />
          )}
        </div>
        <div className="mb-5 h-2 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
        </div>

        {step.kind === "review" && (
          <QuestionCard
            key={`${at}-${step.item.question.id}`}
            label={`${step.item.courseTitle}${step.repeat ? " · second try" : ""}`}
            question={step.item.question}
            href={step.item.href}
            onAnswered={answered}
            onNext={next}
          />
        )}
        {step.kind === "guess" && (
          <QuestionCard
            key={`${at}-guess`}
            label={`${step.lesson.courseTitle} · ${step.lesson.title}`}
            intro="Guess first. You haven't learned this yet, and a wrong guess is fine: it makes the answer stick."
            question={step.question}
            href={step.lesson.href}
            onAnswered={answered}
            onNext={next}
          />
        )}
        {step.kind === "read" && <ReadCard lesson={step.lesson} onNext={next} />}
        {step.kind === "check" && (
          <QuestionCard
            key={`${at}-check`}
            label={`Check · ${step.lesson.title}`}
            question={step.question}
            href={step.lesson.href}
            onAnswered={answered}
            onNext={next}
          />
        )}
        {step.kind === "say" && <SayIt key={step.lesson.key} lesson={step.lesson} today={today} onNext={next} />}
        {step.kind === "done" && (
          <DoneCard stats={stats} streak={streak(state.days, today)} daysLeft={daysLeft} tomorrow={dueIds(state.deck, addDays(today, 1)).length} onClose={close} />
        )}
      </div>
    );
  }

  const reviewCount = data?.review.length ?? due.length;
  const minutes = Math.round(reviewCount * 0.6 + (data?.lessons.length ?? planLessons.length) * 7 + 5);

  return (
    <div>
      <p className="text-sm text-muted">{formatDay(today)}</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">Today</h1>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-border bg-surface p-3">
          <p className="text-2xl font-semibold">{daysLeft > 0 ? daysLeft : daysLeft === 0 ? "Today" : "—"}</p>
          <p className="text-xs text-muted">{daysLeft > 0 ? `day${daysLeft === 1 ? "" : "s"} to interviews` : daysLeft === 0 ? "interview day" : "set your next date"}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-3">
          <p className="text-2xl font-semibold">{run}</p>
          <p className="text-xs text-muted">day streak · one missed day is fine</p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-border bg-surface p-4">
        <p className="text-sm font-semibold">{doneToday ? "Done for today ✓ Want another round?" : `Today's session · about ${minutes} min`}</p>
        <ol className="mt-3 space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="mt-0.5 w-5 text-center">🔁</span>
            <span>
              <span className="font-medium">Review · {reviewCount} cards</span>
              <span className="block text-muted">Questions due on your schedule. Misses come back tomorrow, the rest after longer gaps.</span>
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-0.5 w-5 text-center">💡</span>
            <span>
              <span className="font-medium">Learn · {data ? data.lessons.map((l) => l.title).join(", ") || "crash list finished" : `${planLessons.length} lessons`}</span>
              <span className="block text-muted">Guess first, read the interview answer, then check yourself.</span>
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-0.5 w-5 text-center">🎙️</span>
            <span>
              <span className="font-medium">Say it · one interview question</span>
              <span className="block text-muted">Answer from memory, graded. Tap the mic on your keyboard to speak it.</span>
            </span>
          </li>
        </ol>
        {error && <ErrorNote error={error} />}
        <button type="button" onClick={start} disabled={!data} className={`${btn} mt-5`}>
          {data ? (doneToday ? "Start another round" : "Start") : "Getting your cards…"}
        </button>
      </div>

      <details className="mt-5 rounded-xl border border-border bg-surface p-4 text-sm">
        <summary className="cursor-pointer font-medium">Settings</summary>
        <label className="mt-3 flex items-center justify-between gap-3">
          <span>Interview date</span>
          <input
            type="date"
            value={state.interviewDate}
            onChange={(e) => e.target.value && updateDaily((s) => ({ ...s, interviewDate: e.target.value }))}
            className="rounded-lg border border-border bg-surface px-2 py-1.5 text-base"
          />
        </label>
        <label className="mt-3 flex items-center justify-between gap-3">
          <span>Session length</span>
          <select
            value={state.minutes}
            onChange={(e) => updateDaily((s) => ({ ...s, minutes: Number(e.target.value), plan: null }))}
            className="rounded-lg border border-border bg-surface px-2 py-1.5 text-base"
          >
            <option value={15}>15 min</option>
            <option value={25}>20–25 min</option>
            <option value={30}>30 min</option>
          </select>
        </label>
        <p className="mt-3 text-muted">
          The schedule is saved on this device. Reviews are spaced so everything you&apos;ve learned comes back at least once more before
          the interview date. {Object.keys(state.deck).length} cards scheduled, {Object.keys(state.learned).length} crash-list lessons learned.
        </p>
      </details>

      <p className="mt-5 text-sm text-muted">
        Tip: add Grokstack to your Home Screen (Share → Add to Home Screen) and it opens straight to this page.{" "}
        <Link href="/review" className="text-accent">Old review queue →</Link>
      </p>
    </div>
  );
}

function formatDay(day: string) {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
}

/** A lesson learned on an earlier day: the "Say it" step only needs its key. */
function lessonStub(key: string): TodayLesson {
  const [courseId, slug] = key.split("/");
  const title = slug.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
  return { key, courseId, courseTitle: "", title, href: `/courses/${courseId}/${slug}`, answer: "", questions: [] };
}

function QuestionCard({
  label,
  intro,
  question,
  href,
  onAnswered,
  onNext,
}: {
  label: string;
  intro?: string;
  question: Question;
  href: string;
  onAnswered: (q: Question, score: number) => void;
  onNext: () => void;
}) {
  const [response, setResponse] = useState<Response>(() => emptyResponse(question));
  const [score, setScore] = useState<number | null>(null);
  const aiReady = useAiStatus() === "ready";

  function check() {
    const s = grade(question, response);
    setScore(s);
    onAnswered(question, s);
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <p className="text-xs text-muted">{label}</p>
      {intro && <p className="mt-2 rounded-lg bg-surface-2 px-3 py-2 text-sm">{intro}</p>}
      <p className="mt-3 mb-4 whitespace-pre-line text-base leading-relaxed">{question.prompt}</p>
      <QuestionView question={question} response={response} onChange={setResponse} checked={score !== null} />
      {score !== null && (
        <div className={`mt-4 rounded-lg px-3 py-3 text-sm ${score === 1 ? "bg-good-soft" : score > 0 ? "bg-warn-soft" : "bg-bad-soft"}`}>
          <p className="font-semibold">{score === 1 ? "✅ Correct" : score > 0 ? `⚠️ Partly right (${Math.round(score * 100)}%)` : "❌ Not quite"}</p>
          <p className="mt-1 leading-relaxed">{question.explanation}</p>
          <Link href={href} className="mt-1 inline-block font-medium text-accent">Open in the lesson →</Link>
          {score < 1 && aiReady && <WhyWrong question={question} given={responseText(question, response)} />}
        </div>
      )}
      <div className="sticky bottom-0 -mx-4 -mb-4 mt-5 rounded-b-2xl bg-surface px-4 pt-3 pb-4">
        {score === null ? (
          <button type="button" onClick={check} disabled={!isComplete(question, response)} className={btn}>Check</button>
        ) : (
          <button type="button" onClick={onNext} className={btn}>Continue</button>
        )}
      </div>
    </div>
  );
}

function ReadCard({ lesson, onNext }: { lesson: TodayLesson; onNext: () => void }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <p className="text-xs text-muted">{lesson.courseTitle}</p>
      <h2 className="mt-1 text-xl font-semibold">{lesson.title}</h2>
      <p className="mt-3 text-sm font-semibold">The interview answer</p>
      <div className="mt-2 text-[0.95rem] leading-relaxed">
        <Markdown>{lesson.answer || "Open the lesson for the full explanation."}</Markdown>
      </div>
      <p className="mt-4 text-sm text-muted">
        Read it once, then say it back to yourself without looking. Two quick checks come next.{" "}
        <Link href={lesson.href} className="font-medium text-accent">Full lesson →</Link>
      </p>
      <div className="sticky bottom-0 -mx-4 -mb-4 mt-5 rounded-b-2xl bg-surface px-4 pt-3 pb-4">
        <button type="button" onClick={onNext} className={btn}>I&apos;ve got it — check me</button>
      </div>
    </div>
  );
}

function SayIt({ lesson, today, onNext }: { lesson: TodayLesson; today: string; onNext: () => void }) {
  const ai = useAiStatus();
  const [question, setQuestion] = useState<WrittenQuestion | null>(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<GradeResult | null>(null);
  const [courseId, slug] = lesson.key.split("/");

  useEffect(() => {
    if (ai !== "ready") return;
    let live = true;
    postJson<{ questions: WrittenQuestion[] }>("/api/ai/written", { courseId, slug }).then((r) => {
      if (!live) return;
      if (!r.ok) return setError(r.error);
      const day = Number(today.slice(8, 10));
      setQuestion(r.data.questions[day % r.data.questions.length] ?? null);
    });
    return () => {
      live = false;
    };
  }, [ai, courseId, slug, today]);

  async function submit() {
    if (!question) return;
    setBusy(true);
    setError("");
    const r = await postJson<GradeResult>("/api/ai/written/grade", { courseId, slug, questionId: question.id, answer: text });
    setBusy(false);
    if (!r.ok) return setError(r.error);
    setResult(r.data);
    recordAnswer(question.id, r.data.score >= 80 ? 1 : r.data.score / 100);
  }

  if (ai !== "ready") {
    return (
      <div className="rounded-2xl border border-border bg-surface p-4">
        <p className="text-xs text-muted">Say it · {lesson.title}</p>
        <p className="mt-3 text-base leading-relaxed">
          Out loud, in about a minute: how would you answer &ldquo;Explain {lesson.title.toLowerCase()}&rdquo; in an interview? Then open the
          lesson and compare.
        </p>
        <p className="mt-3 text-sm text-muted">Unlock the site (the dot at the top) to get this graded.</p>
        <div className="mt-5 flex gap-3">
          <Link href={`${lesson.href}#interview-answer`} className={`${ghost} flex items-center`}>Compare</Link>
          <button type="button" onClick={onNext} className={btn}>Done</button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <p className="text-xs text-muted">Say it · {lesson.title}</p>
      {!question && !error && <p className="mt-3 text-sm text-muted">Picking a question…</p>}
      {question && <p className="mt-3 mb-4 whitespace-pre-line text-base leading-relaxed">{question.prompt}</p>}
      {question && !result && (
        <>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={7}
            maxLength={4000}
            placeholder="Answer as you would out loud. Tap the mic on your keyboard to dictate."
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-base leading-relaxed"
          />
          <button type="button" onClick={submit} disabled={busy || text.trim().length < 15} className={`${btn} mt-3`}>
            {busy ? "Grading…" : "Grade my answer"}
          </button>
        </>
      )}
      {result && <GradeFeedback result={result} />}
      {error && <ErrorNote error={error} />}
      <div className="mt-4">
        {result || error ? (
          <button type="button" onClick={onNext} className={btn}>Finish</button>
        ) : (
          <button type="button" onClick={onNext} className="text-sm text-muted hover:text-text">Skip for today</button>
        )}
      </div>
    </div>
  );
}

function DoneCard({
  stats,
  streak: run,
  daysLeft,
  tomorrow,
  onClose,
}: {
  stats: { answered: number; correct: number };
  streak: number;
  daysLeft: number;
  tomorrow: number;
  onClose: () => void;
}) {
  const pct = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : 0;
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 text-center">
      <p className="text-4xl">🎯</p>
      <h2 className="mt-2 text-2xl font-semibold">Session done</h2>
      <p className="mt-2 text-muted">
        {stats.answered} answered, {pct}% right first time. Streak: {run} day{run === 1 ? "" : "s"}.
      </p>
      <p className="mt-1 text-sm text-muted">
        {tomorrow} card{tomorrow === 1 ? "" : "s"} due tomorrow{daysLeft > 0 ? ` · ${daysLeft} days to interviews` : ""}.
      </p>
      <button type="button" onClick={onClose} className={`${btn} mt-5`}>Back to Today</button>
    </div>
  );
}
