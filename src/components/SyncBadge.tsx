"use client";

import Link from "next/link";
import { useSyncStatus } from "@/lib/progress";

const labels = {
  loading: { text: "Syncing…", short: "Sync…", dot: "bg-muted" },
  synced: { text: "Synced", short: "Synced", dot: "bg-good" },
  locked: { text: "Unlock to sync", short: "Unlock", dot: "bg-warn" },
  offline: { text: "Offline", short: "Offline", dot: "bg-bad" },
};

export function SyncBadge() {
  const status = useSyncStatus();
  const { text, short, dot } = labels[status];
  return (
    <Link href="/unlock" className="flex items-center gap-1.5 whitespace-nowrap text-sm text-muted hover:text-text" title="Progress sync">
      <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden />
      <span className="sm:hidden">{short}</span>
      <span className="hidden sm:inline">{text}</span>
    </Link>
  );
}
