import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-permission-aware-retrieval-overfetch",
    lectures: [28],
    tags: ["permission-aware-retrieval"],
    type: "number",
    prompt:
      "You post-filter vector search results by ACL. A contractor can read 0.5% of the chunks, spread evenly through the index. How many candidates must ANN return, on average, for 10 to survive the filter? Whole number.",
    answer: 2000,
    unit: "candidates",
    explanation:
      "Results kept ≈ candidates × selectivity, so candidates ≈ k / s = 10 / 0.005 = 2,000. That is why restricted users need filtering inside the search, iterative scans or partitions rather than post-filtering a small top-k.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "ragf-permission-aware-retrieval-tenancy",
    lectures: [28],
    tags: ["permission-aware-retrieval"],
    type: "mcq",
    prompt:
      "A B2B SaaS adds RAG for 15,000 customers. Most have under 2,000 documents, there are no contractual requirements for separate storage, and the team runs Postgres with pgvector. Which tenant isolation design fits best?",
    answer:
      "One shared table with a mandatory tenant_id filter enforced by row-level security, using filtered or iterative index scans",
    options: [
      "One shared table with a mandatory tenant_id filter enforced by row-level security, using filtered or iterative index scans",
      "A separate Postgres database per tenant with its own HNSW index",
      "One shared index with no tenant filter, relying on the system prompt to name the current customer",
      "A separate HNSW index per user inside each tenant",
    ],
    explanation:
      "Many small tenants without separate-storage requirements fit a shared index, and RLS makes the tenant predicate impossible to forget. 15,000 databases is heavy to operate, a prompt is not isolation, and per-user indexes duplicate shared documents.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-permission-aware-retrieval-cache-leak",
    lectures: [28],
    tags: ["permission-aware-retrieval"],
    type: "scenario",
    prompt:
      "A finance analyst reports that the assistant answered \"What were Q3 board decisions?\" with details from board minutes she cannot open. Retrieval traces for her request show no retrieval call at all. The response has a cache-hit flag, and an executive asked the same question an hour earlier.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The answer cache is keyed on the question only, so it served the executive's permission-scoped answer to her",
          "Her group membership was expanded wrongly, giving her executive access",
          "The ACL filter ran after ANN instead of inside it",
        ],
        answer:
          "The answer cache is keyed on the question only, so it served the executive's permission-scoped answer to her",
      },
      {
        label: "Best next step",
        options: [
          "Scope cache keys by tenant and an ACL-scope fingerprint, purge the cache, and add a two-user permission test",
          "Add an instruction telling the model not to reveal board minutes",
          "Shorten the cache TTL from one hour to ten minutes",
        ],
        answer: "Scope cache keys by tenant and an ACL-scope fingerprint, purge the cache, and add a two-user permission test",
      },
    ],
    explanation:
      "No retrieval ran, so ACL filtering never had a chance; the cache bypassed it. The key must include who is allowed to see the answer. A shorter TTL only narrows the window, and a prompt instruction can't undo a cached answer.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-permission-aware-retrieval-why-not-llm",
    lectures: [28],
    tags: ["permission-aware-retrieval"],
    type: "multiple",
    prompt:
      "Which statements about enforcing document permissions in RAG are correct? Select all that apply.",
    answers: [
      "Filtering must happen before chunks reach the model, because anything in the prompt can appear in the answer",
      "The user's principals should come from the authenticated session, not from the request body or the prompt",
      "Early-bound ACLs in chunk metadata can be stale until the next permission sync",
    ],
    options: [
      "Filtering must happen before chunks reach the model, because anything in the prompt can appear in the answer",
      "The user's principals should come from the authenticated session, not from the request body or the prompt",
      "Early-bound ACLs in chunk metadata can be stale until the next permission sync",
      "A strong system prompt telling the model to withhold restricted chunks is enough for internal tools",
      "Embedding vectors can be shared across tenants safely because the original text can't be recovered from them",
    ],
    explanation:
      "The model can be talked into revealing anything it sees, identity must be server-side, and copied ACLs lag the source. Prompt-only enforcement fails against rephrasing and injection, and embedding inversion research recovers much of the original text.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-permission-aware-retrieval-leave-tenant",
    lectures: [28],
    tags: ["permission-aware-retrieval"],
    type: "multiple",
    prompt:
      "The interviewer asks: \"Can private data leave the tenant?\" Retrieval already filters by tenant. Which other paths should your answer cover? Select all that apply.",
    answers: [
      "Semantic or answer caches whose keys ignore tenant and ACL scope",
      "Prompts and retrieved text stored in logs, traces and eval datasets",
      "The model provider's data retention and training terms",
      "A web-search fallback that sends the private question to an external API",
    ],
    options: [
      "Semantic or answer caches whose keys ignore tenant and ACL scope",
      "Prompts and retrieved text stored in logs, traces and eval datasets",
      "The model provider's data retention and training terms",
      "A web-search fallback that sends the private question to an external API",
      "The HNSW ef_search setting, which controls which tenants' vectors are searched",
      "The chunk overlap setting, which copies text between tenants' chunks",
    ],
    explanation:
      "Caches, observability and eval data, the provider and external fallbacks are all exits that bypass the retrieval filter. ef_search only controls how much of the graph is explored, and chunk overlap works within one document.",
    lessonAnchor: "under-the-hood",
  },
];
