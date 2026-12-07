/**
 * The daily session: a spaced-review schedule aimed at an interview date, the crash list of
 * lessons worth learning first, and a forgiving streak. Pure functions, so they can be tested.
 * Dates are local calendar days as "YYYY-MM-DD".
 */

export type Card = {
  /** Day the question is next due. */
  due: string;
  /** Days between the last review and `due`. */
  interval: number;
  /** Correct answers in a row. */
  reps: number;
  lapses: number;
};

export type DailyState = {
  version: 1;
  interviewDate: string;
  minutes: number;
  /** Question id -> its review schedule. */
  deck: Record<string, Card>;
  /** "course/slug" -> day it was learned in a session. */
  learned: Record<string, string>;
  /** Days with a finished session, oldest first. */
  days: string[];
  /** Today's picks, kept so a reload shows the same session. */
  plan: { date: string; lessons: string[] } | null;
};

export const DEFAULT_INTERVIEW_DATE = "2026-12-21";

export const emptyDaily = (): DailyState => ({
  version: 1,
  interviewDate: DEFAULT_INTERVIEW_DATE,
  minutes: 25,
  deck: {},
  learned: {},
  days: [],
  plan: null,
});

const DAY = /^\d{4}-\d{2}-\d{2}$/;

export function toDay(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const parse = (day: string) => {
  const [y, m, d] = day.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};

export function addDays(day: string, n: number): string {
  const d = new Date(parse(day) + n * 86_400_000);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string): number {
  return Math.round((parse(to) - parse(from)) / 86_400_000);
}

/**
 * Schedules a question after an answer. A miss comes back tomorrow; each correct answer
 * roughly doubles the gap (2, 5, 12 days...). Before the interview the gap is capped at
 * half the days left, so everything you know gets at least one more look before the day.
 */
export function nextCard(card: Card | undefined, correct: boolean, today: string, interviewDate: string): Card {
  const reps = card?.reps ?? 0;
  const lapses = card?.lapses ?? 0;
  if (!correct) return { due: addDays(today, 1), interval: 1, reps: 0, lapses: lapses + 1 };
  const prev = card?.interval ?? 0;
  let interval = prev === 0 ? 2 : Math.max(prev + 1, Math.round(prev * 2.5));
  const left = daysBetween(today, interviewDate);
  interval = left > 0 ? Math.min(interval, Math.max(1, Math.floor(left / 2))) : Math.min(interval, 30);
  return { due: addDays(today, interval), interval, reps: reps + 1, lapses };
}

/** Questions due today or earlier: the most overdue first, then the most-missed. */
export function dueIds(deck: Record<string, Card>, today: string): string[] {
  return Object.entries(deck)
    .filter(([, c]) => c.due <= today)
    .sort(([, a], [, b]) => a.due.localeCompare(b.due) || b.lapses - a.lapses)
    .map(([id]) => id);
}

/** Adds questions missed elsewhere on the site (quizzes, review) to the deck, due today. */
export function seedMisses(deck: Record<string, Card>, missIds: string[], today: string): Record<string, Card> {
  const missing = missIds.filter((id) => !deck[id]);
  if (missing.length === 0) return deck;
  const next = { ...deck };
  for (const id of missing) next[id] = { due: today, interval: 0, reps: 0, lapses: 1 };
  return next;
}

/**
 * Session days in the current run. Missing a single day doesn't break it; two missed days
 * in a row do. Today counts once it's done, and doesn't break the run before then.
 */
export function streak(days: string[], today: string): number {
  const set = new Set(days);
  let day = set.has(today) ? today : addDays(today, -1);
  let count = 0;
  let gap = 0;
  while (gap < 2) {
    if (set.has(day)) {
      count++;
      gap = 0;
    } else gap++;
    day = addDays(day, -1);
    if (count === 0 && gap >= 2) break;
  }
  return count;
}

/** How long the session takes: review cards and new lessons per day. */
export function sessionSize(minutes: number): { review: number; lessons: number } {
  if (minutes <= 15) return { review: 8, lessons: 1 };
  if (minutes <= 25) return { review: 12, lessons: 2 };
  return { review: 16, lessons: 2 };
}

/**
 * Highest-value lessons for an AI engineer loop, in study order. Topics rotate
 * (design, LLMs, RAG, evals, agents) so each day mixes subjects instead of blocking them.
 */
export const CRASH_LIST: string[] = [
  "system-design-interviews/delivery-framework",
  "llm-fundamentals/prompt-vs-rag-vs-fine-tuning",
  "rag-fundamentals/rag-system-design",
  "system-design-interviews/genai-design-framework",
  "llm-fundamentals/kv-cache",
  "shipping-llm-apps/evals-fundamentals",
  "agents-mcp/the-agent-loop",
  "system-design-interviews/design-chatgpt",
  "rag-fundamentals/hybrid-search",
  "llm-fundamentals/llm-serving-and-latency",
  "shipping-llm-apps/error-analysis",
  "agents-mcp/why-mcp",
  "system-design-interviews/back-of-the-envelope",
  "rag-fundamentals/chunking-strategies",
  "shipping-llm-apps/automated-evaluators",
  "agents-mcp/prompt-injection-and-lethal-trifecta",
  "system-design-interviews/design-rag-assistant-with-acls",
  "llm-fundamentals/fine-tuning-with-lora",
  "rag-fundamentals/reranking",
  "shipping-llm-apps/streaming-llm-responses",
  "agents-mcp/context-engineering",
  "system-design-interviews/caching-at-scale",
  "rag-fundamentals/evaluating-rag-answers",
  "shipping-llm-apps/cutting-llm-cost",
  "system-design-interviews/design-ai-support-agent",
  "agents-mcp/mcp-primitives",
  "llm-fundamentals/hallucinations",
  "system-design-interviews/design-llm-gateway-and-batching",
  "rag-fundamentals/debugging-rag",
  "shipping-llm-apps/llm-gateway-routing-and-fallbacks",
  "agents-mcp/multi-agent-patterns",
  "system-design-interviews/rate-limiting",
];

/** The next lessons to learn: the first unlearned ones on the crash list. */
export function pickLessons(learned: Record<string, string>, n: number, list: string[] = CRASH_LIST): string[] {
  return list.filter((k) => !learned[k]).slice(0, n);
}

/** Validates a saved state; anything malformed falls back to defaults. */
export function parseDaily(raw: unknown): DailyState {
  const base = emptyDaily();
  const s = raw as Partial<DailyState> | null;
  if (!s || typeof s !== "object" || s.version !== 1) return base;
  const deck: Record<string, Card> = {};
  for (const [id, c] of Object.entries(s.deck ?? {})) {
    if (c && DAY.test(c.due) && Number.isFinite(c.interval) && Number.isFinite(c.reps) && Number.isFinite(c.lapses)) deck[id] = c;
  }
  const learned: Record<string, string> = {};
  for (const [k, d] of Object.entries(s.learned ?? {})) if (typeof d === "string" && DAY.test(d)) learned[k] = d;
  const plan =
    s.plan && DAY.test(s.plan.date) && Array.isArray(s.plan.lessons) && s.plan.lessons.every((l) => typeof l === "string") ? s.plan : null;
  return {
    version: 1,
    interviewDate: typeof s.interviewDate === "string" && DAY.test(s.interviewDate) ? s.interviewDate : base.interviewDate,
    minutes: [15, 25, 30].includes(Number(s.minutes)) ? Number(s.minutes) : base.minutes,
    deck,
    learned,
    days: Array.isArray(s.days) ? s.days.filter((d): d is string => typeof d === "string" && DAY.test(d)) : [],
    plan,
  };
}
