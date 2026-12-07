import type { Metadata } from "next";
import Link from "next/link";
import { Drills } from "./Drills";

export const metadata: Metadata = { title: "AI coding drills · Grokstack" };

export default function DrillsPage() {
  return (
    <div>
      <Link href="/" className="text-sm text-muted hover:text-text">← All tracks</Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">AI coding drills</h1>
      <p className="mt-2 mb-6 max-w-2xl text-muted">
        Twelve practical problems in the shape AI engineer loops reportedly use: retrieval, chunking, resilient LLM calls, rate limits,
        agent loops. Time yourself, make the tests pass, then get the code reviewed like the end of a real round. Two a week from week 6
        of the plan, alongside DSA.
      </p>
      <Drills />
    </div>
  );
}
