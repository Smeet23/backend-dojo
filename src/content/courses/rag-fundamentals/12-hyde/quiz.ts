import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-hyde-draft-latency",
    lectures: [12],
    tags: ["hyde"],
    type: "number",
    prompt:
      "Your HyDE step drafts one 120-token hypothetical passage. The model has a 250 ms time to first token and decodes at 60 tokens per second. Ignoring embedding and search time, how much latency does the draft add? Answer in whole milliseconds.",
    answer: 2250,
    unit: "ms",
    explanation: "t ≈ TTFT + tokens ÷ speed = 250 ms + 120 ÷ 60 s = 250 + 2,000 = 2,250 ms, all of it on the critical path before retrieval.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-hyde-vs-finetune",
    lectures: [12],
    tags: ["hyde"],
    type: "scenario",
    prompt:
      "A legal-search product has a p95 latency budget of 800 ms. Short queries miss relevant clauses. The team has 20,000 logged query-clause pairs that lawyers marked as relevant.",
    fields: [
      {
        label: "Which fix fits these constraints?",
        options: [
          "Fine-tune the embedder on the labeled pairs and reindex",
          "Add HyDE with one 150-token draft per query",
          "Add HyDE with eight drafts per query to reduce hallucination",
        ],
        answer: "Fine-tune the embedder on the labeled pairs and reindex",
      },
      {
        label: "Why not HyDE here?",
        options: [
          "A generation per query likely exceeds the latency budget, and labels remove HyDE's main advantage",
          "HyDE requires relevance labels, which these pairs cannot provide",
          "HyDE changes the stored document vectors, forcing a reindex on every query",
        ],
        answer: "A generation per query likely exceeds the latency budget, and labels remove HyDE's main advantage",
      },
    ],
    explanation:
      "HyDE's value is zero-shot retrieval without labels, paid for with a generation on every query. With 20,000 labeled pairs and an 800 ms budget, a one-time fine-tune fixes the query-passage gap with no per-query cost.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-hyde-debug-biased-hypotheses",
    lectures: [12],
    tags: ["hyde"],
    type: "scenario",
    prompt:
      "After enabling HyDE, recall@10 rises on general how-to questions but falls from 0.68 to 0.41 on questions about your internal product codenames. Sampled drafts describe unrelated public products with similar names.",
    fields: [
      {
        label: "What is the likely cause?",
        options: [
          "The LLM lacks knowledge of the internal domain, so drafts point the vector at the wrong region",
          "The embedding index is stale and needs rebuilding after HyDE is enabled",
          "The drafts are too short to embed reliably",
        ],
        answer: "The LLM lacks knowledge of the internal domain, so drafts point the vector at the wrong region",
      },
      {
        label: "What is the best next step?",
        options: [
          "Fall back to the raw query embedding (plus BM25) for queries that hit internal names",
          "Show the drafts to users so they can correct them",
          "Raise sampling temperature so drafts are more varied",
        ],
        answer: "Fall back to the raw query embedding (plus BM25) for queries that hit internal names",
      },
    ],
    explanation:
      "HyDE depends on the LLM knowing what a relevant answer looks like. On private jargon the drafts hallucinate a different topic, so route those queries to the raw query and keyword search.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-hyde-why-it-works",
    lectures: [12],
    tags: ["hyde"],
    type: "mcq",
    prompt: "Why can a hypothetical document with wrong facts still improve dense retrieval?",
    options: [
      "Its embedding mostly captures topic, vocabulary and answer-like form, so it lands near real answers despite wrong details",
      "The retriever checks the draft's facts against the corpus and discards false ones before searching",
      "The draft is appended to every indexed document, so both sides share the same words",
      "The LLM rewrites the document embeddings in the index to match the draft",
    ],
    answer: "Its embedding mostly captures topic, vocabulary and answer-like form, so it lands near real answers despite wrong details",
    explanation:
      "Retrieval only needs the vector to be near relevant passages. The encoder acts as a lossy bottleneck that keeps relevance patterns and drops many specifics; the index itself never changes.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-hyde-found-the-hyde-step",
    lectures: [12],
    tags: ["hyde"],
    type: "multiple",
    prompt: "An interviewer asks you to describe the HyDE method as published. Which statements are accurate?",
    options: [
      "Several drafts are sampled and their embeddings are averaged together with the query embedding",
      "It targets zero-shot retrieval, with no relevance labels or encoder fine-tuning",
      "The answer is generated from the real retrieved passages, not from the drafts",
      "The corpus is re-embedded with the same LLM that wrote the drafts",
      "The best draft is chosen by its similarity to the query and the rest are discarded",
    ],
    answers: [
      "Several drafts are sampled and their embeddings are averaged together with the query embedding",
      "It targets zero-shot retrieval, with no relevance labels or encoder fine-tuning",
      "The answer is generated from the real retrieved passages, not from the drafts",
    ],
    explanation:
      "The paper averages N draft embeddings with the query's embedding using the existing document encoder, needing no labels. Nothing is re-embedded, and averaging rather than picking one draft is what smooths hallucinations.",
    lessonAnchor: "under-the-hood",
  },
];
