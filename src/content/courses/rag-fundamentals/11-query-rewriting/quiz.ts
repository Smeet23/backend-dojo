import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-query-rewriting-cached-latency",
    lectures: [11],
    tags: ["query-rewriting"],
    type: "number",
    prompt:
      "Your rewrite call takes 500 ms. A rewrite cache keyed on the normalized query plus resolved history hits 30% of the time, and a hit costs about 0 ms. The variant searches run in parallel, so ignore retrieval time. What is the average latency the rewrite step adds per request? Answer in whole milliseconds.",
    answer: 350,
    unit: "ms",
    explanation: "Added latency ≈ (1 − h) × t_rewrite = (1 − 0.3) × 500 = 350 ms. Only cache misses pay for the LLM call.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-query-rewriting-pick-a-pattern",
    lectures: [11],
    tags: ["query-rewriting"],
    type: "mcq",
    prompt:
      "Users ask questions like “Is our plan's export limit higher than Pro's?” No single chunk states both the customer's plan and the per-plan limits. Retrieval with the raw question returns pages about Pro only. Which rewriting pattern fits best?",
    options: [
      "Conversational rewrite into one standalone query",
      "Decomposition into sub-questions retrieved separately, then answer from the union",
      "Step-back prompting to a general question about plans",
      "Multi-query paraphrases of the same question fused with RRF",
    ],
    answer: "Decomposition into sub-questions retrieved separately, then answer from the union",
    explanation:
      "The question is multi-hop: it needs two facts that live in different chunks. Paraphrasing or generalizing still produces one query aimed at one answer, while decomposition retrieves each fact directly.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-query-rewriting-test-for-changed-intent",
    lectures: [11],
    tags: ["query-rewriting"],
    type: "scenario",
    prompt:
      "After launching a conversational rewriter, recall@10 on general questions rises from 0.71 to 0.80. Recall@10 on queries containing error codes like “E-1402” drops from 0.92 to 0.55. Logs show rewrites such as “export failure troubleshooting”.",
    fields: [
      {
        label: "What is the most likely cause?",
        options: [
          "The rewriter paraphrases exact identifiers away, so BM25 can no longer match them",
          "The embedding model cannot represent numbers, so codes were never retrievable",
          "The cache is returning rewrites from other conversations",
        ],
        answer: "The rewriter paraphrases exact identifiers away, so BM25 can no longer match them",
      },
      {
        label: "What should you do next?",
        options: [
          "Remove rewriting entirely, since it hurt one query group",
          "Keep identifiers verbatim in the rewrite and also run the original query through keyword search",
          "Raise the rewrite temperature so variants are more diverse",
        ],
        answer: "Keep identifiers verbatim in the rewrite and also run the original query through keyword search",
      },
    ],
    explanation:
      "Code queries were strong before the change and the logs show the code vanished from the rewrite. Preserving identifiers, plus a keyword path on the original query, keeps the general-query gains without losing exact matches.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-query-rewriting-why-fusion-works",
    lectures: [11],
    tags: ["query-rewriting"],
    type: "mcq",
    prompt: "In RAG-Fusion, why are the per-variant result lists merged with Reciprocal Rank Fusion instead of averaging their similarity scores?",
    options: [
      "RRF uses only ranks, so it needs no score calibration across queries, and documents found by many variants rise",
      "RRF re-embeds the merged documents so the scores become comparable",
      "Averaging scores would double-count documents, while RRF keeps only the first list's top results",
      "RRF weights each variant by how similar it is to the original query",
    ],
    answer: "RRF uses only ranks, so it needs no score calibration across queries, and documents found by many variants rise",
    explanation:
      "Similarity scores from different queries are not on a common scale. RRF sums 1 / (k + rank) across lists, so consensus across variants is rewarded without any score normalization or re-embedding.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-query-rewriting-production-guards",
    lectures: [11],
    tags: ["query-rewriting"],
    type: "multiple",
    prompt:
      "An interviewer asks how you would keep a query-rewriting stage cheap and safe in a production chat assistant. Which choices are sound?",
    options: [
      "Skip the rewrite for first-turn queries with no pronouns or history",
      "Route to a clarifying question when history cannot resolve the reference",
      "Include resolved history in the rewrite cache key",
      "Pass the entire chat transcript to the embedder instead of rewriting",
      "Always generate 10 or more variants to maximize recall",
    ],
    answers: [
      "Skip the rewrite for first-turn queries with no pronouns or history",
      "Route to a clarifying question when history cannot resolve the reference",
      "Include resolved history in the rewrite cache key",
    ],
    explanation:
      "Gating avoids paying for no-op calls, a clarify route stops invented referents, and history-aware cache keys prevent wrong reuse. Whole transcripts dilute embeddings, and variant gains flatten past about five while load grows.",
    lessonAnchor: "failure-modes",
  },
];
