import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-metadata-filtering-estimate-underfill",
    lectures: [7],
    tags: ["metadata-filtering"],
    type: "number",
    prompt: "A pgvector HNSW query runs with hnsw.ef_search = 100 and no iterative scan, so the WHERE clause is applied to the 100 index candidates. The filter matches 8% of rows, independently of similarity. The query asks for LIMIT 10. How many rows do you expect back on average? Answer as a whole number.",
    answer: 8,
    unit: "rows",
    explanation: "Post-filtering keeps about candidates × selectivity = 100 × 0.08 = 8 rows, which is below the requested 10. You need about k / s = 125 candidates to fill 10.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-metadata-filtering-tenancy-design",
    lectures: [7],
    tags: ["metadata-filtering"],
    type: "mcq",
    prompt: "A B2B product has 40,000 tenants. Most have under 2,000 chunks, and five tenants have over 5M chunks each. Data must never cross tenants. Which design fits best?",
    options: [
      "A shared index with a tenant-aware filter for the long tail, plus dedicated collections or partitions for the five largest tenants",
      "One collection per tenant, 40,000 HNSW indexes in total",
      "A single shared index with post-filtering on tenant_id for everyone",
      "A single shared index, with the LLM told which tenant's passages to ignore",
    ],
    answer: "A shared index with a tenant-aware filter for the long tail, plus dedicated collections or partitions for the five largest tenants",
    explanation: "40,000 separate graphs multiply memory and build overhead. Post-filtering under-fills badly for small tenants, whose filter matches a tiny fraction of rows. Isolating the giants stops them from dominating the shared graph, and a filter-aware or exact path serves the small tenants.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-metadata-filtering-investigate-results-after-filter",
    lectures: [7],
    tags: ["metadata-filtering"],
    type: "scenario",
    prompt: "For a small tenant, an approximate query with the filter tenant_id = 42 returns two guides. The same query run as an exact search with the same filter returns six. Tenant 42 owns 0.3% of the rows.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The filter is applied after a fixed ANN candidate pool, so most candidates belong to other tenants and are dropped",
          "Tenant 42 really has only two relevant guides",
          "The embedding model encodes tenant ids poorly",
          "The exact search ignores the filter",
        ],
        answer: "The filter is applied after a fixed ANN candidate pool, so most candidates belong to other tenants and are dropped",
      },
      {
        label: "Next step",
        options: [
          "Route highly selective filters to exact search over the matching rows, or enable filter-aware or iterative scanning",
          "Raise LIMIT from 10 to 50",
          "Re-embed tenant 42's documents with the tenant name prepended",
          "Remove the filter and let the reranker drop other tenants' passages",
        ],
        answer: "Route highly selective filters to exact search over the matching rows, or enable filter-aware or iterative scanning",
      },
    ],
    explanation: "The exact query proves six eligible rows exist. At 0.3% selectivity a post-filtered candidate pool keeps almost nothing. Exact search over a small subset is cheap and has recall 1.0. Raising LIMIT doesn't help when the pool is capped by ef_search, and removing the filter breaks isolation.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-metadata-filtering-why-filtered-graphs-struggle",
    lectures: [7],
    tags: ["metadata-filtering"],
    type: "mcq",
    prompt: "Why does filter-aware HNSW traversal lose recall and speed when only 1% of vectors match the filter?",
    options: [
      "The graph was built over all vectors, so the walk spends most of its work on ineligible nodes, and eligible nodes may not be connected through eligible paths",
      "HNSW must rebuild the graph for each new filter value at query time",
      "Filters change the vectors' distances, so the stored neighbor links become wrong",
      "The filter is evaluated by the embedding model, which adds a model call per node",
    ],
    answer: "The graph was built over all vectors, so the walk spends most of its work on ineligible nodes, and eligible nodes may not be connected through eligible paths",
    explanation: "Distances and links don't change and nothing is rebuilt per query. The problem is that the graph's connectivity serves the whole collection, not the filtered subset. That's why engines add per-value links or switch to an exact scan at low selectivity.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-metadata-filtering-enforce-workspace-access",
    lectures: [7],
    tags: ["metadata-filtering"],
    type: "scenario",
    prompt: "A multi-tenant assistant searches private workspace docs. The API takes a workspace_id in the request body. There is also a semantic answer cache in front of retrieval, keyed on the query embedding.",
    fields: [
      {
        label: "Where does workspace eligibility come from?",
        options: [
          "The workspace_id in the request body, validated as a well-formed UUID",
          "A workspace inferred by the answer model from the conversation",
          "The authenticated identity and the application's access rules",
        ],
        answer: "The authenticated identity and the application's access rules",
      },
      {
        label: "What reaches the model?",
        options: [
          "All top candidates, with private ones marked so the model can withhold them",
          "Any passage above a high cosine cutoff",
          "Only passages the requester is allowed to see",
        ],
        answer: "Only passages the requester is allowed to see",
      },
      {
        label: "What must the cache key include?",
        options: [
          "Only the normalized query text, for the best hit rate",
          "The tenant and permission scope as well as the query",
          "The model name and temperature",
        ],
        answer: "The tenant and permission scope as well as the query",
      },
    ],
    explanation: "A well-formed id from the client can still name someone else's workspace, so scope must come from the session. Once private text is in the prompt it has leaked. A cache keyed only on the query serves one tenant's answer to another.",
    lessonAnchor: "failure-modes",
  },
];
