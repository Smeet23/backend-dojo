"use client";

import { useEffect, useState } from "react";

/** A text draft kept in this browser's localStorage, so pasted code and stories survive a reload. */
export function useLocalDraft(key: string): [string, (value: string) => void] {
  const [value, setValue] = useState("");
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
      setValue(window.localStorage.getItem(key) ?? "");
    } catch {
      /* storage blocked: keep an in-memory draft */
    }
  }, [key]);
  const update = (next: string) => {
    setValue(next);
    try {
      window.localStorage.setItem(key, next);
    } catch {
      /* ignore */
    }
  };
  return [value, update];
}
