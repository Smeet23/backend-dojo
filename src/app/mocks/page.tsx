import type { Metadata } from "next";
import Link from "next/link";
import { courses } from "@/content/catalog";
import { AiBadge } from "@/components/ai/AiGate";
import { RoundMock } from "./RoundMock";

export const metadata: Metadata = { title: "Mock interview rounds · Grokstack" };

export default function MocksPage() {
  // Every lesson as a "course/slug" reference, so round scorecards can link gaps to lessons in any course.
  const lessons = courses.flatMap(({ course, lectures }) =>
    lectures.filter((l) => l.available).map((l) => ({ id: l.id, title: `${course.title}: ${l.title}`, slug: `${course.id}/${l.slug}` })),
  );
  return (
    <div>
      <Link href="/" className="text-sm text-muted hover:text-text">← All tracks</Link>
      <h1 className="mt-4 flex items-center gap-3 text-3xl font-semibold tracking-tight">
        Mock interview rounds <AiBadge />
      </h1>
      <p className="mt-2 mb-6 max-w-2xl text-muted">
        Practise the rounds of a real AI engineer loop. Each round pulls from every course it needs, asks one question at a time, then
        grades you on problem navigation, solution design, technical depth and communication, with a mid-level vs senior signal.
      </p>
      <RoundMock lessons={lessons} />
    </div>
  );
}
