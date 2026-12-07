import type { Metadata } from "next";
import Link from "next/link";
import { Stories } from "./Stories";

export const metadata: Metadata = { title: "Behavioral story bank · Grokstack" };

export default function StoriesPage() {
  return (
    <div>
      <Link href="/" className="text-sm text-muted hover:text-text">← All tracks</Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">Behavioral story bank</h1>
      <p className="mt-2 mb-6 max-w-2xl text-muted">
        Eight stories cover almost every behavioral question. Write each once, get it critiqued, then practise it out loud in the
        behavioral <Link href="/mocks" className="text-accent underline underline-offset-2">mock round</Link>.
      </p>
      <Stories />
    </div>
  );
}
