import type { Metadata } from "next";
import Link from "next/link";
import { archivedCourses } from "@/content/catalog";
import { CourseList } from "../CourseList";
import { toCard } from "../courseCards";

export const metadata: Metadata = { title: "Archive" };

export default function Archive() {
  const cards = archivedCourses().map(toCard);
  return (
    <div>
      <Link href="/" className="text-sm text-muted hover:text-text">← All tracks</Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Archive</h1>
      <p className="mt-2 max-w-xl text-muted">
        The original video-based courses. Their interview-relevant material was merged into the tracks; your progress here is kept.
      </p>
      <CourseList courses={cards} />
    </div>
  );
}
