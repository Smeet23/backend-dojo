import { z } from "zod";
import { courses } from "@/content/catalog";
import { isAuthenticated, readJson } from "@/server/auth";
import type { Question } from "@/lib/types";

const body = z.object({ ids: z.array(z.string().max(120)).max(500) });

export type ReviewGroup = { courseId: string; title: string; lectureSlugs: Record<string, string>; questions: Question[] };

/** The built-in questions with these ids, grouped by course, for the review queue. */
export async function POST(req: Request) {
  const parsed = body.safeParse(await readJson(req));
  if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });
  const wanted = new Set(parsed.data.ids);
  const unlocked = await isAuthenticated();
  const groups: ReviewGroup[] = [];
  for (const c of courses) {
    if (c.course.private && !unlocked) continue;
    const questions = Object.values(c.lessons).flatMap((lesson) => lesson.quiz.filter((q) => wanted.has(q.id)));
    if (questions.length === 0) continue;
    groups.push({
      courseId: c.course.id,
      title: c.course.title,
      lectureSlugs: Object.fromEntries(c.lectures.map((l) => [String(l.id), l.slug])),
      questions,
    });
  }
  return Response.json(groups);
}
