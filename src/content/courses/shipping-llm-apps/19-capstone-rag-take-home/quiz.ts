import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-capstone-rag-vector-storage",
    lectures: [19],
    tags: ["capstone-rag-take-home"],
    type: "number",
    prompt:
      "Your take-home corpus grows to 50,000 chunks, each with a 1,536-dimension float32 embedding (4 bytes per dimension). How many MB do the raw vectors take, ignoring row and index overhead? Use 1 MB = 1,000,000 bytes and round to the nearest whole MB.",
    answer: 307,
    unit: "MB",
    explanation:
      "50,000 × 1,536 × 4 bytes = 307,200,000 bytes ≈ 307 MB. The HNSW index and row overhead add more, but this stays small enough for one Postgres instance.",
    lessonAnchor: "suggested-architecture",
  },
  {
    id: "shipping-capstone-rag-vector-store-choice",
    lectures: [19],
    tags: ["capstone-rag-take-home"],
    type: "mcq",
    prompt:
      "The take-home has 300 Markdown articles, a 6–8 hour budget and must run with docker compose up. Which vector store choice is easiest to defend?",
    answer: "Postgres with pgvector, so documents, chunks and vectors share one database and ingest is transactional",
    options: [
      "Postgres with pgvector, so documents, chunks and vectors share one database and ingest is transactional",
      "A managed dedicated vector database, because it scales to billions of vectors",
      "Postgres for documents plus a separate vector database for embeddings",
      "An in-memory FAISS index rebuilt from the files at every startup",
    ],
    explanation:
      "At this size one database keeps setup to one container and lets you replace a document's chunks atomically. A managed vector DB adds an external dependency for scale you don't need. Two stores make re-ingest consistency your problem, and an in-memory index loses ingested data on restart.",
    lessonAnchor: "decision-log-to-write",
  },
  {
    id: "shipping-capstone-rag-duplicate-chunks",
    lectures: [19],
    tags: ["capstone-rag-take-home"],
    type: "scenario",
    prompt:
      "After re-ingesting the help center to pick up two edited articles, answers start citing the same paragraph twice, and some answers quote text that was removed from an article. The chunks table has roughly doubled in size.",
    fields: [
      {
        label: "Cause",
        options: [
          "Ingest inserts new chunks without removing the document's old ones, so stale and duplicate chunks are both retrieved",
          "The HNSW index is returning approximate neighbors, which repeats results",
          "The embedding model changed, so similar chunks now get identical vectors",
        ],
        answer: "Ingest inserts new chunks without removing the document's old ones, so stale and duplicate chunks are both retrieved",
      },
      {
        label: "Fix",
        options: [
          "Hash each file, skip unchanged ones, and replace a changed document's chunks in a single transaction",
          "Add DISTINCT to the retrieval query",
          "Rebuild the HNSW index after every ingest",
        ],
        answer: "Hash each file, skip unchanged ones, and replace a changed document's chunks in a single transaction",
      },
    ],
    explanation:
      "Doubling rows and quotes of removed text point to append-only ingest. Content hashing plus delete-and-insert in one transaction makes ingest idempotent and leaves no stale chunks. DISTINCT hides duplicates but keeps stale text, and rebuilding the index changes nothing about the rows.",
    lessonAnchor: "build-steps",
  },
  {
    id: "shipping-capstone-rag-eval-metrics",
    lectures: [19],
    tags: ["capstone-rag-take-home"],
    type: "multiple",
    prompt:
      "In the defense the interviewer asks what your eval set measures and why. Which statements are sound? Select all that apply.",
    answers: [
      "Recall@5 against labeled chunk ids tells you whether the right evidence reached the prompt",
      "Unanswerable questions in the set measure whether the service abstains instead of guessing",
      "An LLM groundedness judge should be checked against a sample you labeled by hand",
    ],
    options: [
      "Recall@5 against labeled chunk ids tells you whether the right evidence reached the prompt",
      "Unanswerable questions in the set measure whether the service abstains instead of guessing",
      "An LLM groundedness judge should be checked against a sample you labeled by hand",
      "High recall@5 proves the generated answers are correct",
      "Answer quality can be judged by cosine similarity between the answer and the question",
    ],
    explanation:
      "Retrieval metrics and answer metrics measure different stages: the right chunk can be retrieved and still be misused by the model. Unanswerables test abstention, and a judge is only trusted once it agrees with human labels. Similarity to the question says nothing about correctness or grounding.",
    lessonAnchor: "how-to-defend-it",
  },
  {
    id: "shipping-capstone-rag-ten-x-followup",
    lectures: [19],
    tags: ["capstone-rag-take-home"],
    type: "scenario",
    prompt:
      "The interviewer says: \"Great. Now the customer has 10 million documents across 500 tenants, and ingest happens all day.\" Choose your first answers.",
    fields: [
      {
        label: "Ingestion",
        options: [
          "Return 202 with a job resource and process uploads on a queue with workers that embed in batches",
          "Keep synchronous ingest and raise the request timeout to 10 minutes",
          "Re-embed the full corpus nightly so new documents appear the next day",
        ],
        answer: "Return 202 with a job resource and process uploads on a queue with workers that embed in batches",
      },
      {
        label: "Retrieval isolation",
        options: [
          "Store tenant_id on every chunk and filter by it inside the vector query, enforced in the data layer",
          "Retrieve the global top 5 and drop chunks from other tenants afterwards",
          "Ask the model in the system prompt to ignore other tenants' documents",
        ],
        answer: "Store tenant_id on every chunk and filter by it inside the vector query, enforced in the data layer",
      },
    ],
    explanation:
      "Long uploads belong on an async job path, not a held-open request. Tenant isolation must be enforced in the query: filtering after top-k can return too few results, and a prompt instruction is not access control.",
    lessonAnchor: "how-to-defend-it",
  },
];
