import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-index-freshness-and-incremental-ingestion-reembed-cost",
    lectures: [26],
    tags: ["index-freshness-and-incremental-ingestion"],
    type: "number",
    prompt:
      "You are migrating to a new embedding model. The corpus has 30 million chunks averaging 500 tokens each, and the new model costs $0.02 per million tokens. What does the full backfill cost in dollars? Whole number.",
    answer: 300,
    unit: "$",
    explanation:
      "30,000,000 × 500 = 15 billion tokens = 15,000 million tokens. 15,000 × $0.02 = $300. Storage for the second index during the blue-green window is a separate cost.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "ragf-index-freshness-and-incremental-ingestion-change-capture",
    lectures: [26],
    tags: ["index-freshness-and-incremental-ingestion"],
    type: "mcq",
    prompt:
      "Your documents live in a Postgres table that you own. Rows are hard-deleted, deleted documents must disappear from search within 5 minutes, and the team already runs Kafka. Which change-detection approach fits best?",
    answer: "CDC with Debezium reading the Postgres WAL, plus a periodic reconcile job",
    options: [
      "CDC with Debezium reading the Postgres WAL, plus a periodic reconcile job",
      "Poll every minute for rows with updated_at newer than the last watermark",
      "Rebuild the whole index every 5 minutes from a table snapshot",
      "Have the application send a webhook after each write, with no reconcile job",
    ],
    explanation:
      "CDC captures hard deletes in commit order with low lag, and a reconcile job catches anything missed. Watermark polling cannot see rows that no longer exist, full rebuilds every 5 minutes are wasteful at any real size, and webhooks without reconciliation lose events.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-index-freshness-and-incremental-ingestion-mixed-spaces",
    lectures: [26],
    tags: ["index-freshness-and-incremental-ingestion"],
    type: "scenario",
    prompt:
      "Last week the team switched the ingestion worker to a new embedding model with the same dimension. Since then, newly added documents almost never appear in results, while older documents are retrieved normally. No errors are logged.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The index now mixes two embedding spaces, and queries are still embedded with the old model",
          "The HNSW graph needs a rebuild because new vectors were inserted after the build",
          "The new documents were chunked too large to match short queries",
        ],
        answer: "The index now mixes two embedding spaces, and queries are still embedded with the old model",
      },
      {
        label: "Best next step",
        options: [
          "Build a separate index with the new model, backfill and evaluate it, then switch the alias and query embedder together",
          "Switch the query embedder to the new model on the existing index",
          "Raise ef_search so the search explores more of the graph",
        ],
        answer:
          "Build a separate index with the new model, backfill and evaluate it, then switch the alias and query embedder together",
      },
    ],
    explanation:
      "Vectors from different models are not comparable even at the same dimension, so old-model queries can't find new-model vectors. Switching only the query embedder breaks the old half instead. A blue-green rebuild with an atomic alias switch keeps one space per index.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-index-freshness-and-incremental-ingestion-deletes",
    lectures: [26],
    tags: ["index-freshness-and-incremental-ingestion"],
    type: "multiple",
    prompt:
      "Which statements about deletes and updates in a vector index are correct? Select all that apply.",
    answers: [
      "Many HNSW implementations mark deleted nodes and skip them, cleaning up only on rebuild or compaction",
      "In pgvector, deleted rows remain as dead tuples until VACUUM runs",
      "A query-time filter on a deleted flag makes a delete take effect before physical cleanup",
    ],
    options: [
      "Many HNSW implementations mark deleted nodes and skip them, cleaning up only on rebuild or compaction",
      "In pgvector, deleted rows remain as dead tuples until VACUUM runs",
      "A query-time filter on a deleted flag makes a delete take effect before physical cleanup",
      "Upserting chunks with a fresh random UUID each run replaces the previous version of each chunk",
      "Deleting many vectors from an HNSW graph improves recall because the graph gets smaller",
    ],
    explanation:
      "ANN deletes are usually logical first and physical later, so a query-time filter is how you make them immediate. Random IDs turn every upsert into an insert and create duplicates, and heavy deletes tend to degrade graph quality, not improve it.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-index-freshness-and-incremental-ingestion-migration-order",
    lectures: [26],
    tags: ["index-freshness-and-incremental-ingestion"],
    type: "order",
    prompt:
      "The interviewer asks how you'd move a live RAG system to a new embedding model with zero downtime. Order the steps.",
    steps: [
      "Create a new index sized for the new model's dimension and metric",
      "Dual-write every new change to both the old and new index",
      "Backfill the new index from the source within embedding rate limits",
      "Evaluate recall and answer quality on the golden set against the new index",
      "Atomically switch the alias and the query embedder to the new model",
      "Keep the old index for rollback, then stop dual-writing and drop it",
    ],
    explanation:
      "Dual-writing before the backfill means no change is missed while the backfill runs. Evaluating before the switch catches regressions, the alias switch is atomic, and keeping the old index makes rollback instant.",
    lessonAnchor: "under-the-hood",
  },
];
