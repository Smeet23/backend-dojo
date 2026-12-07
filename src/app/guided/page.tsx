import type { Metadata } from "next";
import Link from "next/link";
import { getCourse } from "@/content/catalog";
import { GENAI_SLUGS } from "@/lib/guided";
import { AiBadge } from "@/components/ai/AiGate";
import { GuidedPractice, type GuidedProblem } from "./GuidedPractice";

export const metadata: Metadata = { title: "Guided design practice · Grokstack" };

/** Design problems: every "design-…" lesson in System Design, plus the RAG capstone. */
function problems(): GuidedProblem[] {
  const sources: [string, (slug: string) => boolean][] = [
    ["system-design-interviews", (slug) => slug.startsWith("design-")],
    ["rag-fundamentals", (slug) => slug === "rag-system-design"],
  ];
  return sources.flatMap(([courseId, pick]) =>
    (getCourse(courseId)?.lectures ?? [])
      .filter((l) => l.available && pick(l.slug))
      .map((l) => ({ courseId, slug: l.slug, title: l.title, summary: l.summary, genai: GENAI_SLUGS.has(l.slug), optional: !!l.optional })),
  );
}

export default function GuidedPage() {
  return (
    <div>
      <Link href="/" className="text-sm text-muted hover:text-text">← All tracks</Link>
      <h1 className="mt-4 flex items-center gap-3 text-3xl font-semibold tracking-tight">
        Guided design practice <AiBadge />
      </h1>
      <p className="mt-2 mb-6 max-w-2xl text-muted">
        Answer a design problem the way the interview runs it, one step at a time, with a time budget per step. Each step is graded
        against the reference design before you move on.
      </p>
      <GuidedPractice problems={problems()} />
    </div>
  );
}
