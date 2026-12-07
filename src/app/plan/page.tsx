import type { Metadata } from "next";
import Link from "next/link";
import { PLAN } from "@/lib/plan";

export const metadata: Metadata = { title: "16-week plan · Grokstack" };

export default function PlanPage() {
  return (
    <div>
      <Link href="/" className="text-sm text-muted hover:text-text">← All tracks</Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">16-week plan</h1>
      <p className="mt-3 rounded-xl border border-accent bg-accent-soft px-4 py-3 text-sm">
        Interviews sooner than that? Use <Link href="/today" className="font-medium text-accent">Today</Link>: a daily 20–30 minute session
        that works through the highest-value lessons first and spaces your reviews toward your interview date.
      </p>
      <p className="mt-2 max-w-2xl text-muted">
        About 15 hours a week: 10 on the course for that block, 5 on DSA (Grind 75 by pattern, mostly mediums) and, from week 6, the AI
        coding drills. Applications start around week 10. At 20 hours a week, skip lessons marked Optional and it fits in about 12 weeks.
      </p>

      <ol className="mt-8 space-y-4">
        {PLAN.map((block) => (
          <li key={block.weeks} className="rounded-xl border border-border bg-surface p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted">Weeks {block.weeks}</p>
            <p className="mt-1 font-medium">{block.primary}</p>
            <p className="mt-2 flex flex-wrap gap-2 text-sm">
              {block.links.map((l) => (
                <Link key={l.href + l.label} href={l.href} className="rounded-full bg-accent-soft px-3 py-1 text-accent">
                  {l.label}
                </Link>
              ))}
            </p>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted">DSA</dt>
                <dd>{block.dsa}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Milestone</dt>
                <dd>
                  {block.milestone}{" "}
                  {block.milestoneLinks.map((l, i) => (
                    <span key={l.label}>
                      {i > 0 && " · "}
                      <Link href={l.href} className="text-accent underline underline-offset-2">{l.label}</Link>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </div>
  );
}
