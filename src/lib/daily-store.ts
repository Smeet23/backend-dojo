"use client";

import { useSyncExternalStore } from "react";
import { emptyDaily, parseDaily, toDay, type DailyState } from "./daily";

/** The daily session's schedule, kept in this browser. */
const KEY = "grokstack:daily";

type Snapshot = { state: DailyState; today: string; ready: boolean };

let snap: Snapshot = { state: emptyDaily(), today: "", ready: false };
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function load() {
  let state = emptyDaily();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = parseDaily(JSON.parse(raw));
  } catch {
    // Unreadable storage: start fresh.
  }
  snap = { state, today: toDay(new Date()), ready: true };
}

/** Re-checks the date when the app comes back to the foreground (it may be a new day). */
function refreshDay() {
  const today = toDay(new Date());
  if (today !== snap.today) {
    snap = { ...snap, today };
    emit();
  }
}

export function updateDaily(fn: (s: DailyState) => DailyState) {
  if (!snap.ready) load();
  snap = { ...snap, state: fn(snap.state) };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(snap.state));
  } catch {
    // Storage full or blocked: the session still works for this visit.
  }
  emit();
}

function subscribe(listener: () => void) {
  if (!snap.ready) {
    load();
    window.addEventListener("focus", refreshDay);
    document.addEventListener("visibilitychange", refreshDay);
  }
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const serverSnap: Snapshot = { state: emptyDaily(), today: "", ready: false };

export function useDaily(): Snapshot {
  return useSyncExternalStore(subscribe, () => snap, () => serverSnap);
}
