import type { Lecture, Question, Track } from "@/lib/types";
import { courses, type CourseContent } from "./courses";

export { courses };
export type { CourseContent };

/** Display order of courses within a track (archived courses go last). */
const ORDER = [
  "llm-fundamentals",
  "rag-fundamentals",
  "shipping-llm-apps",
  "agents-mcp",
  "backend",
  "system-design-interviews",
  "devops-cloud",
  "system-design",
  "hld",
  "ai-evals",
  "langgraph",
];
courses.sort((a, b) => (ORDER.indexOf(a.course.id) + 1 || 99) - (ORDER.indexOf(b.course.id) + 1 || 99));

/** The four study tracks, in the order the study plan covers them. */
export const TRACKS: { id: Track; title: string; summary: string }[] = [
  { id: "backend", title: "Backend", summary: "HTTP, APIs, auth, databases, caching, queues and shipping: the base every other track builds on." },
  { id: "ai", title: "AI Engineering", summary: "LLM internals, RAG, shipping LLM apps, evals, agents and MCP: what AI engineer loops test." },
  { id: "system-design", title: "System Design", summary: "One framework, the building blocks and patterns, must-do problems and GenAI designs." },
  { id: "devops", title: "DevOps & Cloud", summary: "Docker, Kubernetes, CI/CD, AWS with Azure and GCP equivalents, and serving LLMs." },
];

/** Courses shown on the tracks home page. */
export const activeCourses = (): CourseContent[] => courses.filter((c) => !c.course.archived);

/** Older source-following courses, kept reachable from the archive. */
export const archivedCourses = (): CourseContent[] => courses.filter((c) => c.course.archived);

export function getCourse(courseId: string): CourseContent | undefined {
  return courses.find((c) => c.course.id === courseId);
}

export function getLecture(courseId: string, slug: string): Lecture | undefined {
  return getCourse(courseId)?.lectures.find((l) => l.slug === slug);
}

/** Progress key for a lecture: lecture ids repeat across courses, so they're namespaced. */
export function lectureKey(courseId: string, lectureId: number): string {
  return `${courseId}:${lectureId}`;
}

export function courseQuestions(courseId: string): Question[] {
  const c = getCourse(courseId);
  return c ? Object.values(c.lessons).flatMap((l) => l.quiz) : [];
}

export function lectureHref(courseId: string, slug: string): string {
  return `/courses/${courseId}/${slug}`;
}
