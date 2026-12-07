import type { Metadata } from "next";
import Link from "next/link";
import { ReviewQueue } from "./ReviewQueue";

export const metadata: Metadata = { title: "Review queue · Grokstack" };

export default function ReviewPage() {
  return (
    <div>
      <Link href="/" className="text-sm text-muted hover:text-text">← All tracks</Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">Review queue</h1>
      <p className="mt-2 mb-6 max-w-2xl text-muted">
        Every question you&apos;ve missed, from every course. A miss adds to its count and a correct answer takes one off, so the
        questions you keep missing stay here longest. Rounds of up to 10, most-missed first.
      </p>
      <ReviewQueue />
    </div>
  );
}
