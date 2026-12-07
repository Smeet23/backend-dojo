"use client";

import { useState } from "react";
import { Pill, Widget } from "./Widget";

const SECTIONS = [
  { title: "Delivery", text: "Reports arrive by email." },
  { title: "Expired links", text: "Only workspace admins can renew links. Existing links expire after 24 hours." },
  { title: "Large exports", text: "Large exports may take several minutes." },
];

const MODES = [
  { id: "fixed", label: "Fixed 12 words" },
  { id: "overlap", label: "12 words with overlap" },
  { id: "section", label: "By section" },
] as const;

function splitByLength(stride: number) {
  const words = SECTIONS.flatMap(({ text }) => text.split(" "));
  const chunks = [];
  for (let start = 0; start < words.length; start += stride) {
    chunks.push({ title: "", text: words.slice(start, start + 12).join(" ") });
    if (start + 12 >= words.length) break;
  }
  return chunks;
}

const CHUNKS = { fixed: splitByLength(12), overlap: splitByLength(4), section: SECTIONS };

export function RagChunkingLab() {
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("fixed");

  return (
    <Widget
      title="Split the export guide"
      hint="Switch the split and look for a single chunk that tells you who can renew a link and when it expires."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Chunking strategies">
        {MODES.map(({ id, label }) => (
          <Pill key={id} active={mode === id} onClick={() => setMode(id)}>{label}</Pill>
        ))}
      </div>
      <ol className="mt-3 space-y-2" aria-label="Indexed chunks" aria-live="polite">
        {CHUNKS[mode].map(({ title, text }, index) => (
          <li key={index} className="rounded-lg border border-border p-2.5 text-sm">
            <p className="text-xs font-medium text-muted">Chunk {index + 1}{title && ` · ${title}`}</p>
            <p className="mt-1">{text}</p>
          </li>
        ))}
      </ol>
    </Widget>
  );
}
