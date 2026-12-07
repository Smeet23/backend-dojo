import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-hybrid-search-compute-rrf",
    lectures: [9],
    tags: ["hybrid-search"],
    type: "number",
    prompt: "A passage ranks 2nd in the BM25 list and 5th in the dense list. Compute its reciprocal rank fusion score with k = 60 (ranks start at 1). Round to 4 decimal places.",
    answer: 0.0315,
    unit: "RRF score",
    explanation: "1/(60 + 2) + 1/(60 + 5) = 0.016129 + 0.015385 = 0.031514, which rounds to 0.0315.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-hybrid-search-rrf-or-score-fusion",
    lectures: [9],
    tags: ["hybrid-search"],
    type: "scenario",
    prompt: "Two teams are adding hybrid search. Team A launches next week with no labeled queries, and fuses three retrievers (BM25, dense, and a title index). Team B has 600 labeled queries, two stable retrievers, and has seen that dense scores show clear confidence gaps between results.",
    fields: [
      {
        label: "Team A should start with",
        options: [
          "Reciprocal rank fusion with k = 60",
          "A convex combination with α = 0.5 after min-max normalization",
          "Summing the raw BM25 and cosine scores",
        ],
        answer: "Reciprocal rank fusion with k = 60",
      },
      {
        label: "Team B should also try",
        options: [
          "A normalized convex combination with α tuned on the labeled queries",
          "RRF with k = 1 so first places dominate",
          "Dropping BM25, since dense scores are confident",
        ],
        answer: "A normalized convex combination with α tuned on the labeled queries",
      },
    ],
    explanation: "With no labels and several retrievers, RRF needs no calibration and is robust. An untuned α of 0.5 is a guess. With labels and stable scores, a tuned score fusion can use the margins that RRF discards, so it is worth comparing.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-hybrid-search-id-query-regression",
    lectures: [9],
    tags: ["hybrid-search"],
    type: "scenario",
    prompt: "After switching from BM25 to BM25 + dense with RRF (k = 60), overall nDCG improved, but queries containing part numbers dropped. For \"PX-47 jam\", BM25 has the right manual at rank 1. Dense retrieval does not return it in its top 100. Two other manuals sit at ranks 3 and 4 in both lists.",
    fields: [
      {
        label: "Why did the right manual drop?",
        options: [
          "It scores 1/61 ≈ 0.0164, while docs found by both legs score about 0.031, so agreement outranks a single first place",
          "RRF averages the raw BM25 and cosine scores, and the cosine was low",
          "k = 60 gives BM25's first place too much weight",
          "The dense model's scores were not min-max normalized before fusion",
        ],
        answer: "It scores 1/61 ≈ 0.0164, while docs found by both legs score about 0.031, so agreement outranks a single first place",
      },
      {
        label: "Next step",
        options: [
          "Weight BM25 higher or route id-like queries to keyword search or exact lookup, then compare results per query type",
          "Lower k to 0 for all queries",
          "Return only the top 5 from each leg before fusing",
          "Remove BM25, since overall nDCG went up",
        ],
        answer: "Weight BM25 higher or route id-like queries to keyword search or exact lookup, then compare results per query type",
      },
    ],
    explanation: "RRF rewards documents that appear in both lists: 1/63 + 1/64 ≈ 0.0315 beats 1/61. Weighting or routing fixes the weak slice, and per-slice evaluation stops an average from hiding the regression. RRF uses no scores, so normalization is irrelevant.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-hybrid-search-use-ranking-instead-of-summing-scores",
    lectures: [9],
    tags: ["hybrid-search"],
    type: "mcq",
    prompt: "BM25 scores for a query fall between 4 and 18. Dense cosine scores fall between 0.62 and 0.84. Why do most hybrid systems start with RRF instead of adding the two scores?",
    options: [
      "The scales are unrelated and query-dependent, so a raw sum is dominated by BM25; RRF uses only ranks and needs no calibration",
      "RRF gives the highest-scoring document in either list a guaranteed first place",
      "Cosine scores are calibrated probabilities of relevance, but BM25 scores are not",
      "Adding the scores would double-count documents that appear in both lists",
    ],
    answer: "The scales are unrelated and query-dependent, so a raw sum is dominated by BM25; RRF uses only ranks and needs no calibration",
    explanation: "Neither score is a calibrated probability. RRF does not guarantee any list's first place, and rewarding documents found by both retrievers is something RRF does on purpose.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "ragf-hybrid-search-pipeline-order",
    lectures: [9],
    tags: ["hybrid-search"],
    type: "order",
    prompt: "An interviewer asks you to sketch a hybrid RAG retrieval pipeline. Put the stages in order.",
    steps: [
      "Run BM25 and dense retrieval in parallel, taking about the top 100 from each",
      "Fuse the two lists with reciprocal rank fusion (k = 60)",
      "Rerank the fused top 50 with a cross-encoder",
      "Pass the top 5 reranked passages to the LLM",
    ],
    explanation: "Fusion maximizes recall cheaply over deep lists. The expensive cross-encoder then orders a bounded pool, and only a few passages reach the prompt.",
    lessonAnchor: "under-the-hood",
  },
];
