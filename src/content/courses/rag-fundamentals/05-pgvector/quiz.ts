import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-pgvector-ivfflat-lists",
    lectures: [5],
    tags: ["pgvector"],
    type: "number",
    prompt:
      "You will build an IVFFlat index on a table of 4,000,000 rows. Using pgvector's rule of thumb for tables over 1M rows (lists ≈ √rows), how many lists should you start with? Give a whole number.",
    answer: 2000,
    unit: "lists",
    explanation: "Above 1M rows the guidance is √rows. √4,000,000 = 2,000 lists. A starting probes value would then be about √2,000 ≈ 45.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-pgvector-hnsw-or-ivfflat",
    lectures: [5],
    tags: ["pgvector"],
    type: "mcq",
    prompt:
      "A new table starts empty and receives documents continuously all day. You need high recall at low latency, and the database server has enough RAM for a larger index. Which pgvector index do you create?",
    options: [
      "HNSW, created now, because it needs no training data and keeps recall high as rows arrive",
      "IVFFlat, created now on the empty table, because it builds fastest",
      "IVFFlat with probes equal to lists, so every query scans all clusters",
      "No index, and rely on the exact scan as the table grows",
    ],
    answer: "HNSW, created now, because it needs no training data and keeps recall high as rows arrive",
    explanation:
      "IVFFlat learns centroids from rows present at build time, so building it on an empty table ruins recall; probes equal to lists disables the index. HNSW has no training step and handles ongoing inserts.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-pgvector-selective-filter",
    lectures: [5],
    tags: ["pgvector"],
    type: "scenario",
    prompt:
      "After adding an HNSW index with default settings, a query with WHERE product_version = '2.3' ORDER BY embedding <=> $1 LIMIT 10 often returns only 2–4 rows. About 8% of rows have version 2.3, and an exact scan with the same filter returns 10.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The index returns at most hnsw.ef_search = 40 candidates, and the WHERE filter runs after, leaving about 40 × 0.08 ≈ 3 rows",
          "The operator class does not match <=>, so the index skips filtered rows",
          "HNSW stores only 16 neighbors per node, so it can never return more than 16 rows",
        ],
        answer:
          "The index returns at most hnsw.ef_search = 40 candidates, and the WHERE filter runs after, leaving about 40 × 0.08 ≈ 3 rows",
      },
      {
        label: "Next step",
        options: [
          "On pgvector 0.8+, SET hnsw.iterative_scan = relaxed_order (or strict_order); otherwise raise hnsw.ef_search or add a partial index for the version",
          "Rebuild the index with ef_construction = 400",
          "Switch the query to <#> so more rows qualify",
        ],
        answer:
          "On pgvector 0.8+, SET hnsw.iterative_scan = relaxed_order (or strict_order); otherwise raise hnsw.ef_search or add a partial index for the version",
      },
    ],
    explanation:
      "With approximate indexes the filter is applied after the index scan, so expected rows ≈ ef_search × selectivity. Iterative scans keep fetching candidates until LIMIT is met; ef_construction only changes graph quality, not how many candidates a query returns.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-pgvector-negative-inner-product",
    lectures: [5],
    tags: ["pgvector"],
    type: "mcq",
    prompt: "Why does pgvector's <#> operator return the negative inner product instead of the inner product?",
    options: [
      "Postgres index scans return rows in ascending order, so a larger inner product must become a smaller value to sort first",
      "It converts similarity into a distance in the range 0 to 2, like cosine distance",
      "Inner product is undefined for unnormalized vectors, so pgvector negates it to keep it finite",
      "It is a legacy bug kept for compatibility, and ORDER BY ... DESC gives the right order",
    ],
    answer: "Postgres index scans return rows in ascending order, so a larger inner product must become a smaller value to sort first",
    explanation:
      "Every pgvector operator is shaped as smaller-is-closer so ORDER BY ... ASC LIMIT k can use the index. Negation does not bound the range, and sorting descending would return the worst matches.",
    lessonAnchor: "likely-follow-ups",
  },
  {
    id: "ragf-pgvector-index-used",
    lectures: [5],
    tags: ["pgvector"],
    type: "multiple",
    prompt:
      "You store normalized 1536-dim embeddings in a vector(1536) column and want an HNSW index that queries actually use. Which index and query pairs will use the index?",
    options: [
      "Index with vector_cosine_ops; query ORDER BY embedding <=> $1 LIMIT 10",
      "Index with vector_ip_ops; query ORDER BY embedding <#> $1 LIMIT 10",
      "Index with vector_l2_ops; query ORDER BY embedding <=> $1 LIMIT 10",
      "Index with vector_cosine_ops; query ORDER BY 1 - (embedding <=> $1) DESC LIMIT 10",
      "Index with vector_ip_ops; query ORDER BY embedding <#> $1 DESC LIMIT 10",
    ],
    answers: [
      "Index with vector_cosine_ops; query ORDER BY embedding <=> $1 LIMIT 10",
      "Index with vector_ip_ops; query ORDER BY embedding <#> $1 LIMIT 10",
    ],
    explanation:
      "The operator class must match the operator, and the ORDER BY must be the bare distance expression in ascending order with a LIMIT. A derived expression sorted descending, or a mismatched class, falls back to a sequential scan.",
    lessonAnchor: "under-the-hood",
  },
];
