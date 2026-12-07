import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courseQuestions, courses, getCourse } from "@/content/catalog";
import { LectureList } from "./LectureList";
import { CourseTools } from "./CourseTools";
import { PrivateCourseGate } from "@/components/PrivateCourseGate";

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.course.id }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[course]">): Promise<Metadata> {
  const { course } = await params;
  return { title: `${getCourse(course)?.course.title ?? "Course"} · Grokstack` };
}

export default function CoursePage({ params }: PageProps<"/courses/[course]">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading course…</p>}>
      <CourseContent params={params} />
    </Suspense>
  );
}

async function CourseContent({ params }: { params: PageProps<"/courses/[course]">["params"] }) {
  const { course: courseId } = await params;
  const content = getCourse(courseId);
  if (!content) notFound();
  return (
    <PrivateCourseGate course={content.course}>
      <CourseBody courseId={courseId} />
    </PrivateCourseGate>
  );
}

/** Depends only on the course id, so it's cached and prefetchable. */
async function CourseBody({ courseId }: { courseId: string }) {
  "use cache";
  const { course, lectures } = getCourse(courseId)!;
  return (
    <div>
      <Link href={course.archived ? "/archive" : "/"} className="text-sm text-muted hover:text-text">
        {course.archived ? "← Archive" : "← All tracks"}
      </Link>
      {course.archived && (
        <p className="mt-4 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-muted">
          Archived course. Its interview-relevant material now lives in the{" "}
          <Link href="/" className="text-accent underline underline-offset-2">tracks</Link>; progress here is kept.
        </p>
      )}
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{course.title}</h1>
      <p className="mt-2 max-w-xl text-muted">{course.summary}</p>
      {course.playlistUrl && (
        <p className="mt-2 text-xs text-muted">
          Based on the{" "}
          <a href={course.playlistUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            {course.author} {course.sourceKind ?? "playlist"}
          </a>{" "}
          · lessons written for this course
        </p>
      )}
      <CourseTools courseId={course.id} />
      <LectureList courseId={course.id} lectures={lectures} questionIds={courseQuestions(course.id).map((q) => q.id)} />
    </div>
  );
}
