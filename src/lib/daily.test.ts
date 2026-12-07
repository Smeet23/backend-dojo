import { describe, expect, it } from "vitest";
import { CRASH_LIST, addDays, daysBetween, dueIds, emptyDaily, nextCard, parseDaily, pickLessons, seedMisses, streak } from "./daily";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Lecture } from "./types";

const courseModules = import.meta.glob<{ lectures: Lecture[] }>("../content/courses/*/lectures.ts", { eager: true });
const lessonText: Record<string, { id: string }[]> = JSON.parse(
  readFileSync(path.join(__dirname, "../content/generated/lesson-text.json"), "utf8"),
);

describe("dates", () => {
  it("adds days across month ends", () => {
    expect(addDays("2026-12-30", 3)).toBe("2027-01-02");
    expect(daysBetween("2026-12-07", "2026-12-21")).toBe(14);
  });
});

describe("nextCard", () => {
  const interview = "2026-12-21";
  it("brings a miss back tomorrow", () => {
    expect(nextCard({ due: "2026-12-07", interval: 5, reps: 2, lapses: 0 }, false, "2026-12-07", interview)).toEqual({
      due: "2026-12-08",
      interval: 1,
      reps: 0,
      lapses: 1,
    });
  });
  it("grows the gap on correct answers", () => {
    const a = nextCard(undefined, true, "2026-12-07", "2027-03-01");
    expect(a.interval).toBe(2);
    const b = nextCard(a, true, a.due, "2027-03-01");
    expect(b.interval).toBe(5);
    expect(nextCard(b, true, b.due, "2027-03-01").interval).toBe(13);
  });
  it("caps the gap at half the days left before the interview", () => {
    const c = nextCard({ due: "2026-12-15", interval: 6, reps: 3, lapses: 0 }, true, "2026-12-15", interview);
    expect(c.interval).toBe(3);
    expect(c.due <= interview).toBe(true);
    expect(nextCard(c, true, "2026-12-20", interview).interval).toBe(1);
  });
});

describe("deck", () => {
  it("lists due cards, most overdue first", () => {
    const deck = {
      a: { due: "2026-12-07", interval: 1, reps: 0, lapses: 0 },
      b: { due: "2026-12-05", interval: 1, reps: 0, lapses: 0 },
      c: { due: "2026-12-09", interval: 2, reps: 1, lapses: 0 },
    };
    expect(dueIds(deck, "2026-12-07")).toEqual(["b", "a"]);
  });
  it("seeds missed questions without touching scheduled ones", () => {
    const deck = { a: { due: "2026-12-10", interval: 3, reps: 1, lapses: 0 } };
    const next = seedMisses(deck, ["a", "b"], "2026-12-07");
    expect(next.a.due).toBe("2026-12-10");
    expect(next.b.due).toBe("2026-12-07");
  });
});

describe("streak", () => {
  it("survives one missed day but not two", () => {
    expect(streak(["2026-12-04", "2026-12-05", "2026-12-07"], "2026-12-07")).toBe(3);
    expect(streak(["2026-12-03", "2026-12-04", "2026-12-07"], "2026-12-07")).toBe(1);
  });
  it("keeps yesterday's run alive before today's session", () => {
    expect(streak(["2026-12-05", "2026-12-06"], "2026-12-07")).toBe(2);
    expect(streak([], "2026-12-07")).toBe(0);
  });
});

describe("crash list", () => {
  it("only names real, available lessons with an interview answer", () => {
    for (const key of CRASH_LIST) {
      const [courseId, slug] = key.split("/");
      const lecture = courseModules[`../content/courses/${courseId}/lectures.ts`]?.lectures.find((l) => l.slug === slug);
      expect(lecture?.available, key).toBe(true);
      expect(lessonText[key]?.some((s) => s.id === "interview-answer"), key).toBe(true);
    }
    expect(new Set(CRASH_LIST).size).toBe(CRASH_LIST.length);
  });
  it("picks the first unlearned lessons", () => {
    expect(pickLessons({ [CRASH_LIST[0]]: "2026-12-07" }, 2)).toEqual([CRASH_LIST[1], CRASH_LIST[2]]);
  });
});

describe("parseDaily", () => {
  it("falls back to defaults on bad input", () => {
    expect(parseDaily(null)).toEqual(emptyDaily());
    const s = parseDaily({ version: 1, interviewDate: "nope", minutes: 99, deck: { a: { due: "x" } }, days: ["2026-12-07", 5] });
    expect(s.interviewDate).toBe(emptyDaily().interviewDate);
    expect(s.minutes).toBe(25);
    expect(s.deck).toEqual({});
    expect(s.days).toEqual(["2026-12-07"]);
  });
});
