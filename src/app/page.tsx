import Link from "next/link";
import { activeCourses, archivedCourses, TRACKS } from "@/content/catalog";
import { CourseList } from "./CourseList";
import { toCard } from "./courseCards";

const TOOLS = [
  { href: "/plan", title: "16-week plan", blurb: "What to study each week, with milestones." },
  { href: "/mocks", title: "Mock interview rounds", blurb: "LLM screen, RAG design, evals, agents, API design, classic design, behavioral." },
  { href: "/guided", title: "Guided design practice", blurb: "Design problems step by step, each step graded." },
  { href: "/drills", title: "AI coding drills", blurb: "12 timed practical problems with code review." },
  { href: "/stories", title: "Behavioral story bank", blurb: "Eight stories, critiqued and tightened." },
  { href: "/review", title: "Review queue", blurb: "Every question you've missed, across courses." },
];

export default function Home() {
  const active = activeCourses();
  const archived = archivedCourses();

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Interview prep tracks</h1>
      <p className="mt-2 max-w-xl text-muted">
        Four tracks for AI engineer interviews. Read each lesson, play with the widgets, then prove it with real-world scenarios.
      </p>

      <Link href="/today" className="mt-6 flex items-center justify-between gap-3 rounded-xl bg-accent px-4 py-4 text-white dark:text-bg">
        <span>
          <span className="block text-xs opacity-80">Daily session · 20–30 min</span>
          <span className="text-lg font-semibold">Today&apos;s practice</span>
        </span>
        <span className="text-2xl">→</span>
      </Link>

      <ul className="mt-4 grid gap-2 sm:grid-cols-3">
        {TOOLS.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="block h-full rounded-xl border border-border bg-surface p-3 hover:border-accent">
              <span className="text-sm font-medium">{t.title}</span>
              <span className="mt-0.5 block text-xs text-muted">{t.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>

      {TRACKS.map((track) => {
        const cards = active.filter((c) => (c.course.track ?? "backend") === track.id).map(toCard);
        if (cards.length === 0) return null;
        return (
          <section key={track.id} className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">{track.title}</h2>
            <p className="mt-1 max-w-xl text-sm text-muted">{track.summary}</p>
            <CourseList courses={cards} />
          </section>
        );
      })}

      {archived.length > 0 && (
        <p className="mt-12 text-sm text-muted">
          Older video-based courses are in the{" "}
          <Link href="/archive" className="text-accent underline underline-offset-2">
            archive
          </Link>
          . Their best material now lives in the tracks above.
        </p>
      )}
    </div>
  );
}
