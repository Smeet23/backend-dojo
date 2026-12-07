import { z } from "zod";
import { courses } from "@/content/catalog";
import { isAuthenticated, readJson } from "@/server/auth";
import { lessonSectionsFor } from "@/server/ai/lesson-text";
import type { Question } from "@/lib/types";

const body = z.object({
  /** Review questions due today. */
  due: z.array(z.string().max(120)).max(100),
  /** New lessons for today, as "course/slug". */
  lessons: z.array(z.string().max(140)).max(4),
  /** Finished lessons ("course:id") to draw fresh review questions from. */
  fillFrom: z.array(z.string().max(60)).max(400),
  /** Question ids already scheduled, so fill questions are new. */
  exclude: z.array(z.string().max(120)).max(6000),
  fillCount: z.number().int().min(0).max(20),
});

export type TodayQuestion = { question: Question; courseId: string; courseTitle: string; href: string };
export type TodayLesson = {
  key: string;
  courseId: string;
  courseTitle: string;
  title: string;
  href: string;
  /** The lesson's "Interview answer" section as markdown. */
  answer: string;
  questions: Question[];
};
export type TodayPayload = { review: TodayQuestion[]; lessons: TodayLesson[] };

/** Everything a daily session needs in one request: due and fresh review questions, and today's lesson cards. */
export async function POST(req: Request) {
  const parsed = body.safeParse(await readJson(req));
  if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });
  const { due, lessons, fillFrom, exclude, fillCount } = parsed.data;
  const unlocked = await isAuthenticated();
  const visible = courses.filter((c) => !c.course.archived && (!c.course.private || unlocked));

  const byId = new Map<string, TodayQuestion>();
  for (const c of visible) {
    for (const l of c.lectures) {
      for (const q of c.lessons[l.slug]?.quiz ?? []) {
        const slug = c.lectures.find((x) => x.id === q.lectures[0])?.slug ?? l.slug;
        byId.set(q.id, {
          question: q,
          courseId: c.course.id,
          courseTitle: c.course.title,
          href: `/courses/${c.course.id}/${slug}#${q.lessonAnchor}`,
        });
      }
    }
  }

  const review = due.map((id) => byId.get(id)).filter((q): q is TodayQuestion => Boolean(q));

  // Fresh questions from finished lessons, spread across lessons rather than all from one.
  if (fillCount > 0) {
    const skip = new Set([...exclude, ...due]);
    const pools = fillFrom.map((key) => {
      const [courseId, id] = key.split(":");
      const c = visible.find((x) => x.course.id === courseId);
      const lecture = c?.lectures.find((l) => String(l.id) === id);
      return lecture ? (c!.lessons[lecture.slug]?.quiz ?? []).filter((q) => !skip.has(q.id)) : [];
    });
    const shuffled = pools.filter((p) => p.length).sort(() => Math.random() - 0.5);
    let added = 0;
    for (let round = 0; added < fillCount && shuffled.some((p) => p.length > round); round++) {
      for (const pool of shuffled) {
        const q = pool[round];
        if (q && added < fillCount) {
          review.push(byId.get(q.id)!);
          added++;
        }
      }
    }
  }

  const lessonCards: TodayLesson[] = [];
  for (const key of lessons) {
    const [courseId, slug] = key.split("/");
    const c = visible.find((x) => x.course.id === courseId);
    const lecture = c?.lectures.find((l) => l.slug === slug && l.available);
    if (!c || !lecture) continue;
    const answer = lessonSectionsFor(courseId, slug).find((s) => s.id === "interview-answer")?.text ?? "";
    lessonCards.push({
      key,
      courseId,
      courseTitle: c.course.title,
      title: lecture.title,
      href: `/courses/${courseId}/${slug}`,
      answer,
      questions: c.lessons[slug]?.quiz ?? [],
    });
  }

  return Response.json({ review, lessons: lessonCards } satisfies TodayPayload);
}
