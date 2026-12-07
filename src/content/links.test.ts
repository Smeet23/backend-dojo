import { describe, expect, it } from "vitest";
import type { Course, Lecture } from "@/lib/types";
import { ROUNDS } from "@/lib/rounds";
import { DRILLS } from "@/lib/drills";
import { PLAN } from "@/lib/plan";
import { GENAI_SLUGS } from "@/lib/guided";

const courseModules = import.meta.glob<{ course: Course; lectures: Lecture[] }>("./courses/*/lectures.ts", { eager: true });
const lessonFiles = import.meta.glob("./courses/*/*/lesson.mdx", { query: "?raw", import: "default", eager: false });

const courses = new Map(Object.values(courseModules).map((m) => [m.course.id, m]));
const PAGES = new Set(["/", "/plan", "/mocks", "/guided", "/drills", "/stories", "/review", "/archive"]);

/** A site-internal href resolves when it is a known page, a course, or an available lesson. */
function resolves(href: string): boolean {
  const clean = href.split("#")[0].replace(/\/$/, "") || "/";
  if (PAGES.has(clean)) return true;
  const m = /^\/courses\/([^/]+)(?:\/([^/]+))?$/.exec(clean);
  if (!m) return false;
  const course = courses.get(m[1]);
  if (!course) return false;
  if (!m[2]) return true;
  return ["practice", "interview", "review"].includes(m[2]) || course.lectures.some((l) => l.slug === m[2] && l.available);
}

describe("feature links", () => {
  it("round sources name real courses and lessons", () => {
    for (const round of ROUNDS) {
      for (const source of round.sources) {
        const course = courses.get(source.courseId);
        expect(course, `${round.id}: course ${source.courseId}`).toBeDefined();
        for (const slug of source.slugs ?? []) {
          expect(course!.lectures.some((l) => l.slug === slug), `${round.id}: ${source.courseId}/${slug}`).toBe(true);
        }
      }
    }
  });

  it("drill, plan and guided links resolve", () => {
    for (const d of DRILLS) if (d.lesson) expect(resolves(d.lesson.href), `drill ${d.id}: ${d.lesson.href}`).toBe(true);
    for (const b of PLAN) for (const l of [...b.links, ...b.milestoneLinks]) expect(resolves(l.href), `plan ${b.weeks}: ${l.href}`).toBe(true);
    const sd = courses.get("system-design-interviews")!;
    for (const slug of GENAI_SLUGS) {
      const known = sd.lectures.some((l) => l.slug === slug) || slug === "rag-system-design";
      expect(known, `guided ${slug}`).toBe(true);
    }
  });
});

describe("lesson links", () => {
  it("every /courses/… link in a lesson points at an available lesson", async () => {
    const broken: string[] = [];
    for (const [file, load] of Object.entries(lessonFiles)) {
      const [, , courseId, folder] = file.split("/");
      const course = courses.get(courseId);
      const lecture = course?.lectures.find((l) => folder.endsWith(`-${l.slug}`) && folder.startsWith(String(l.id).padStart(2, "0")));
      if (!course || course.course.archived || !lecture?.available) continue; // archived courses keep their old links
      const text = (await load()) as string;
      for (const m of text.matchAll(/\]\((\/courses\/[^)\s]+)\)|href="(\/courses\/[^"]+)"/g)) {
        const href = m[1] ?? m[2];
        if (!resolves(href)) broken.push(`${courseId}/${folder}: ${href}`);
      }
    }
    expect(broken).toEqual([]);
  });
});
