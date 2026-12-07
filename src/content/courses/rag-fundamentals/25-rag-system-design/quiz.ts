import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-rag-system-design-raw-vector-size",
    lectures: [25],
    tags: ["rag-system-design"],
    type: "number",
    prompt:
      "A corpus has 20 million documents, chunked into an average of 4 chunks each. You embed each chunk with a 768-dimension model and store float32 vectors. How much memory do the raw vectors take, in GB (1 GB = 10^9 bytes)? Ignore index overhead and round to the nearest whole GB.",
    answer: 246,
    unit: "GB",
    explanation:
      "20M × 4 = 80M vectors. 80M × 768 × 4 bytes = 245.76 × 10^9 bytes ≈ 246 GB. int8 would cut that to about 61 GB.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-rag-system-design-acl-layout",
    lectures: [25],
    tags: ["rag-system-design"],
    type: "mcq",
    prompt:
      "Your 10M-document system serves 3,000 projects. Most have a few hundred documents, and users may see only their own projects. Recall must not drop for small projects. Which retrieval design fits?",
    options: [
      "One shared index with project IDs as metadata, filtered inside the ANN and BM25 searches",
      "One shared index; retrieve the global top 50, then drop chunks from other projects",
      "One shared index with no filter; tell the model to ignore chunks from other projects",
      "One semantic answer cache shared by all projects in front of the shared index",
    ],
    answer: "One shared index with project IDs as metadata, filtered inside the ANN and BM25 searches",
    explanation:
      "Filtering inside the search keeps the candidate pool within the user's projects, so small projects still get full top-k results. Post-filtering a global top 50 leaves almost nothing for a small project, and prompt instructions or a shared cache leak data.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-rag-system-design-p95-spike",
    lectures: [25],
    tags: ["rag-system-design"],
    type: "scenario",
    prompt:
      "At peak traffic, time to first token p95 rises from 1.1 s to 2.6 s. Per-stage traces: embedding 20 ms, ANN and BM25 45 ms, rerank 1,300 ms (normally 120 ms) with a growing request queue, LLM TTFT 800 ms unchanged.",
    fields: [
      {
        label: "Bottleneck",
        options: [
          "The cross-encoder reranker is saturated and requests queue in front of it",
          "The LLM provider is rate-limiting requests",
          "The ANN index has run out of memory and is reading from disk",
        ],
        answer: "The cross-encoder reranker is saturated and requests queue in front of it",
      },
      {
        label: "Fix",
        options: [
          "Autoscale reranker replicas and cap rerank depth under load, falling back to RRF order",
          "Raise ANN candidates from 100 to 300 so the reranker has better inputs",
          "Switch the LLM to a model with a longer context window",
        ],
        answer: "Autoscale reranker replicas and cap rerank depth under load, falling back to RRF order",
      },
    ],
    explanation:
      "Only the rerank stage moved, and its queue is growing, so it lacks capacity. Adding reranker capacity and shedding rerank depth at peak restores the budget. More candidates would make the reranker slower.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-rag-system-design-why-hybrid",
    lectures: [25],
    tags: ["rag-system-design"],
    type: "mcq",
    prompt: "Why does the design run BM25 next to ANN and fuse them with RRF instead of using vector search alone?",
    options: [
      "BM25 catches exact identifiers like part numbers that embeddings blur, and RRF merges ranks without calibrating the two score scales",
      "BM25 scores are cosine similarities too, so the two lists can simply be added",
      "Vector search cannot handle more than a few million documents, so BM25 covers the rest",
      "RRF removes the need for a reranker because fused ranks are already exact",
    ],
    answer:
      "BM25 catches exact identifiers like part numbers that embeddings blur, and RRF merges ranks without calibrating the two score scales",
    explanation:
      "Lexical and semantic retrieval fail on different queries, so combining them raises recall. BM25 and cosine scores sit on different scales, which is why RRF uses ranks. Fusion still benefits from a cross-encoder reranker afterwards.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-rag-system-design-answer-order",
    lectures: [25],
    tags: ["rag-system-design"],
    type: "order",
    prompt: "Put the parts of a strong \"design RAG over 10M documents\" answer in the order you would present them.",
    steps: [
      "Clarify QPS, latency SLO, freshness, ACLs, languages and document types",
      "Size the system: chunks, vectors, GB, shards and replicas",
      "Design ingestion: parse, chunk, embed, index, change data capture and deletes",
      "Design retrieval: hybrid BM25 and ANN with ACL filters, RRF and reranking",
      "Design generation with citations and a per-stage latency and cost budget",
      "Describe evaluation, monitoring, failure modes and how the design scales",
    ],
    explanation:
      "Requirements drive sizing, sizing drives the index and ingestion choices, and retrieval feeds generation. Evaluation and scaling close the answer because they check the whole design.",
    lessonAnchor: "what-it-means",
  },
];
