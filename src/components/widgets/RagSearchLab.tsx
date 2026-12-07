"use client";

import { useState } from "react";
import { Pill, Widget } from "./Widget";

type Vector = [number, number, number];
type Article = { title: string; text: string; vector: Vector };
type Method = "keyword" | "vector" | "hybrid";
type Hit = { article: Article; score: number };

const ARTICLES: Article[] = [
  { title: "Recover access to your account", text: "Request a sign-in link to regain access to your account.", vector: [1, 0, 0] },
  { title: "Password length rules", text: "Your password requires twelve characters.", vector: [0.65, 0.3, 0.2] },
  { title: "Export link expired", text: "E-14 means the report download link has expired.", vector: [0, 0.75, 0.5] },
  { title: "Export job failed", text: "E-41 means the export job stopped before generating a report.", vector: [0, 0.9, 0.4] },
];

const QUERIES: { label: string; text: string; vector: Vector }[] = [
  { label: "Forgot password", text: "I forgot my password", vector: [0.95, 0.1, 0] },
  { label: "Error code", text: "E-14", vector: [0, 0.95, 0.3] },
];

const METHODS: { id: Method; label: string }[] = [
  { id: "keyword", label: "Keyword overlap" },
  { id: "vector", label: "Vector similarity" },
  { id: "hybrid", label: "Hybrid fusion" },
];

const tokenize = (text: string) => new Set(text.toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) ?? []);
const byScore = (a: Hit, b: Hit) => b.score - a.score;

function cosine(a: Vector, b: Vector) {
  const dot = a.reduce((total, value, index) => total + value * b[index], 0);
  return dot / (Math.hypot(...a) * Math.hypot(...b));
}

function rankContribution(index: number) {
  // rank starts at 1 and the fusion constant is 60 for this example.
  return index < 0 ? 0 : 1 / (61 + index);
}

export function RagSearchLab({ showHybrid = false }: { showHybrid?: boolean }) {
  const [selection, setSelection] = useState(0);
  const [method, setMethod] = useState<Method>(showHybrid ? "hybrid" : "vector");
  const query = QUERIES[selection];
  const terms = [...tokenize(query.text)];
  const keyword = ARTICLES.map((article) => {
    const tokens = tokenize(`${article.title} ${article.text}`);
    return { article, score: terms.filter((term) => tokens.has(term)).length };
  }).filter(({ score }) => score > 0).sort(byScore);
  const vector = ARTICLES.map((article) => ({ article, score: cosine(query.vector, article.vector) })).sort(byScore);
  const hybrid = vector.map(({ article }, index) => ({
    article,
    score: rankContribution(index) + rankContribution(keyword.findIndex((hit) => hit.article === article)),
  })).sort(byScore);
  const results = { keyword, vector, hybrid }[method];
  const scoreLabel = { keyword: "matched terms", vector: "cosine", hybrid: "fusion score" }[method];

  return (
    <Widget
      title="Search the help center"
      hint="Try a paraphrase and an exact code. This small collection uses hand-built vectors and a keyword match count."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Example queries">
        {QUERIES.map(({ label }, index) => (
          <Pill key={label} active={index === selection} onClick={() => setSelection(index)}>{label}</Pill>
        ))}
      </div>
      <p className="my-3 rounded-lg bg-surface-2 p-2 text-sm">{query.text}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Search methods">
        {METHODS.filter(({ id }) => showHybrid || id !== "hybrid").map(({ id, label }) => (
          <Pill key={id} active={id === method} onClick={() => setMethod(id)}>{label}</Pill>
        ))}
      </div>
      <ol className="mt-3 space-y-2" aria-label="Ranked passages" aria-live="polite">
        {results.slice(0, 3).map(({ article, score }, index) => (
          <li key={article.title} className="rounded-lg border border-border p-2.5 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
              <p className="font-medium">{index + 1}. {article.title}</p>
              <p className="font-mono text-xs text-muted">
                {scoreLabel} {score.toFixed(method === "keyword" ? 0 : method === "vector" ? 2 : 4)}
              </p>
            </div>
            <p className="mt-0.5 text-muted">{article.text}</p>
          </li>
        ))}
      </ol>
    </Widget>
  );
}
