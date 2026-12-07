import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-reranking-estimate-rerank-latency",
    lectures: [10],
    tags: ["reranking"],
    type: "number",
    prompt: "Your cross-encoder scores one batch of 32 query-passage pairs in 40 ms on your GPU, and batches run one after another. How long does reranking 200 candidates take? Answer in whole milliseconds.",
    answer: 280,
    unit: "ms",
    explanation: "ceil(200 / 32) = 7 batches, and 7 × 40 ms = 280 ms. Latency grows linearly with the candidate count, so reranking 400 candidates would take about twice as long.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-reranking-pick-reranker-type",
    lectures: [10],
    tags: ["reranking"],
    type: "mcq",
    prompt: "You must rerank 1,000 candidates per query within a 50 ms stage budget. Document representations can be computed offline, and you can afford a much larger index. Which second stage fits?",
    options: [
      "ColBERT-style late interaction with pre-computed token embeddings and MaxSim scoring",
      "A BERT-base cross-encoder over all 1,000 candidates",
      "A listwise LLM reranker with a sliding window over the 1,000 candidates",
      "Re-scoring the candidates with the same bi-encoder used for retrieval",
    ],
    answer: "ColBERT-style late interaction with pre-computed token embeddings and MaxSim scoring",
    explanation: "A cross-encoder needs 1,000 joint forward passes per query, and an LLM is slower still. Re-scoring with the first-stage bi-encoder reproduces the same order. Late interaction pre-computes the document side and runs only the cheap MaxSim per query, at the cost of a token-level index.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-reranking-p99-spike",
    lectures: [10],
    tags: ["reranking"],
    type: "scenario",
    prompt: "After you add a cross-encoder after RRF fusion, top-5 precision rises, and median latency goes from 300 ms to 450 ms. But p99 jumps from 500 ms to 1.6 s. Traces show the fused candidate count per query ranges from 20 to 420.",
    fields: [
      {
        label: "Cause",
        options: [
          "Cross-encoder cost is linear in candidates, so queries with the largest fused pools set the tail",
          "The cross-encoder loads its weights from disk on the slowest requests",
          "RRF fusion itself is slow for large lists",
          "Long LLM answers on hard queries push the tail up",
        ],
        answer: "Cross-encoder cost is linear in candidates, so queries with the largest fused pools set the tail",
      },
      {
        label: "Next step",
        options: [
          "Cap the rerank pool (for example at 100) and check first-stage recall@100 to confirm little is lost",
          "Drop BM25 so fewer candidates are fused",
          "Rerank only the top 5 so the model does less work",
          "Raise the batch size until p99 recovers, without measuring recall",
        ],
        answer: "Cap the rerank pool (for example at 100) and check first-stage recall@100 to confirm little is lost",
      },
    ],
    explanation: "Variable pool sizes make reranker latency vary, and fusion is trivial arithmetic. Capping N bounds the tail, and recall@N shows the cap's cost. Reranking only the top 5 removes the benefit, because it can't promote anything from below.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-reranking-why-not-first-stage",
    lectures: [10],
    tags: ["reranking"],
    type: "mcq",
    prompt: "Cross-encoders are more accurate than bi-encoders. Why aren't they used for first-stage retrieval over 10M passages?",
    options: [
      "Their score depends on the query and passage together, so nothing can be pre-computed or indexed; every query would need 10M forward passes",
      "Their embeddings are too large to store in a vector index",
      "They are less accurate than bi-encoders on large collections",
      "They can only compare a query with passages from their training set",
    ],
    answer: "Their score depends on the query and passage together, so nothing can be pre-computed or indexed; every query would need 10M forward passes",
    explanation: "A cross-encoder outputs a score for a pair, not an embedding, so there is nothing to index. Its accuracy advantage holds at any scale. The obstacle is purely the per-pair cost.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-reranking-two-searches-two-problems",
    lectures: [10],
    tags: ["reranking"],
    type: "scenario",
    prompt: "Your trace logs candidates before and after reranking. For question A, the right passage is at first-stage rank 8 of 100, but after reranking it is still 9th and the prompt takes the top 5. For question B, the right passage is absent from all 100 candidates.",
    fields: [
      {
        label: "What should you look at for question A?",
        options: [
          "The reranker: its model or domain fit, or truncation of that passage",
          "First-stage recall, since the passage was ranked too low",
          "Increasing the candidate pool from 100 to 300",
        ],
        answer: "The reranker: its model or domain fit, or truncation of that passage",
      },
      {
        label: "What should you look at for question B?",
        options: [
          "First-stage retrieval: hybrid search, query rewriting or chunking",
          "A stronger reranker over the same 100 candidates",
          "Sending the top 10 instead of the top 5 to the LLM",
        ],
        answer: "First-stage retrieval: hybrid search, query rewriting or chunking",
      },
    ],
    explanation: "In A the passage reached the reranker and was misjudged, so it's an ordering problem. In B no reranker or larger prompt can use a passage that was never retrieved, so it's a recall problem in stage 1.",
    lessonAnchor: "failure-modes",
  },
];
