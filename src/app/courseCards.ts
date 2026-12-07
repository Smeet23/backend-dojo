import type { CourseContent } from "@/content/catalog";
import type { CourseCard } from "./CourseList";

/** Home and archive card data for a course: progress keys, study hours and lessons still to come. */
export function toCard({ course, lectures }: CourseContent): CourseCard {
  const available = lectures.filter((l) => l.available);
  return {
    id: course.id,
    title: course.title,
    summary: course.summary,
    source: course.author ? `From ${course.author}'s ${course.sourceKind ?? "playlist"}` : undefined,
    private: course.private ?? false,
    lectureKeys: available.map((l) => `${course.id}:${l.id}`),
    hours: Math.max(1, Math.round(available.reduce((sum, l) => sum + (l.minutes || 0), 0) / 60)),
    upcoming: lectures.length - available.length,
  };
}
