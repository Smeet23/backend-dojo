"use client";

import { useState } from "react";
import { Pill, Widget } from "./Widget";

const EXAMPLES = [
  { label: "Everyday request", pieces: ["Please", " reset", " my", " password", "."] },
  { label: "Error code", pieces: ["Please", " check", " AUTH", "-", "847", "2", "-", "X", "."] },
  { label: "Repeated punctuation", pieces: ["Please", " reset", " my", " password", "!", "!"] },
];

const VOCABULARY = [...new Set(EXAMPLES.flatMap(({ pieces }) => pieces))];

export function LlmTokenizationLab() {
  const [selected, setSelected] = useState(0);
  const { pieces } = EXAMPLES[selected];
  const text = pieces.join("");

  return (
    <Widget
      title="From text to token IDs"
      hint="Switch between messages and compare the text, token pieces, and IDs in this toy vocabulary. The ␣ symbol shows a space."
    >
      <div className="flex flex-wrap gap-2">
        {EXAMPLES.map(({ label }, index) => (
          <Pill key={label} active={selected === index} onClick={() => setSelected(index)}>
            {label}
          </Pill>
        ))}
      </div>

      <div className="mt-3 space-y-3" aria-live="polite">
        <p className="rounded-lg bg-surface-2 p-3 font-mono text-sm">{text}</p>
        <p className="text-sm text-muted">
          {text.split(" ").length} space-separated pieces · {pieces.length} tokens
        </p>
        <ol aria-label="Token pieces and IDs" className="flex flex-wrap gap-2">
          {pieces.map((piece, index) => (
            <li key={index} className="min-w-10 rounded-lg border border-border p-2 text-center font-mono text-sm">
              <span className="block">{piece.replaceAll(" ", "␣")}</span>
              <span className="block text-xs text-muted">ID {VOCABULARY.indexOf(piece) + 100}</span>
            </li>
          ))}
        </ol>
      </div>
    </Widget>
  );
}
