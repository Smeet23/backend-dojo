"use client";

import { useState } from "react";
import { Widget } from "./Widget";

const CANDIDATES = [
  { token: "Scheduled", baseProbability: 0.6 },
  { token: "Friday", baseProbability: 0.25 },
  { token: "Upcoming", baseProbability: 0.1 },
  { token: "Service", baseProbability: 0.05 },
];

const formatPercent = new Intl.NumberFormat("en", {
  style: "percent",
  maximumFractionDigits: 1,
}).format;

function formatProbability(probability: number) {
  return probability > 0 && probability < 0.0005 ? "<0.1%" : formatPercent(probability);
}

export function LlmSamplingLab() {
  const [temperature, setTemperature] = useState(1);
  const [topP, setTopP] = useState(0.8);

  // At temperature 1 these weights reproduce the lesson's example probabilities.
  const weights = CANDIDATES.map(({ baseProbability }) => baseProbability ** (1 / temperature));
  const totalWeight = weights.reduce((total, weight) => total + weight, 0);
  const probabilities = weights.map((weight) => weight / totalWeight);
  let keptProbability = 0;
  let keptCount = 0;
  for (const probability of probabilities) {
    keptProbability += probability;
    keptCount++;
    if (keptProbability + Number.EPSILON >= topP) break;
  }

  return (
    <Widget
      title="Which tokens can be chosen?"
      hint="Change temperature to reshape the probabilities. Change top-p to see which tokens the sampler keeps."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="flex justify-between gap-2">
            Temperature <span className="font-mono">{temperature.toFixed(1)}</span>
          </span>
          <input
            type="range"
            min="0.3"
            max="2"
            step="0.1"
            value={temperature}
            onChange={(event) => setTemperature(Number(event.target.value))}
            className="mt-2 w-full accent-accent"
          />
        </label>
        <label className="block text-sm">
          <span className="flex justify-between gap-2">
            Top-p <span className="font-mono">{formatPercent(topP)}</span>
          </span>
          <input
            type="range"
            min="0.3"
            max="1"
            step="0.05"
            value={topP}
            onChange={(event) => setTopP(Number(event.target.value))}
            className="mt-2 w-full accent-accent"
          />
        </label>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">Candidates kept · {keptCount} of {CANDIDATES.length}</p>
      <table className="mt-2 w-full text-sm">
        <thead className="text-left text-muted">
          <tr>
            <th scope="col" className="pb-2 font-medium">Token</th>
            <th scope="col" className="pb-2 text-right font-medium">Before top-p</th>
            <th scope="col" className="pb-2 text-right font-medium">After top-p</th>
          </tr>
        </thead>
        <tbody>
          {CANDIDATES.map(({ token }, index) => (
            <tr key={token} className="border-t border-border">
              <th scope="row" className="py-2 text-left font-medium">{token}</th>
              <td className="py-2 text-right font-mono">{formatProbability(probabilities[index])}</td>
              <td className="py-2 text-right font-mono">
                {index < keptCount ? formatProbability(probabilities[index] / keptProbability) : "Excluded"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Widget>
  );
}
