import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-long-context-vs-rag-and-caching-cost-ratio",
    lectures: [22],
    tags: ["long-context-vs-rag-and-caching"],
    type: "number",
    prompt:
      "Input costs $3 per million tokens, and cached reads bill at 10% of that. Option A sends a 400,000-token static corpus on every query, always as a cache hit. Option B sends 8,000 retrieved tokens per query, uncached. Ignore question tokens, output tokens and retrieval cost. How many times more does option A cost per query than option B? Give a whole number.",
    answer: 5,
    unit: "times",
    explanation:
      "A: 400,000 × $0.30 ÷ 1,000,000 = $0.12. B: 8,000 × $3 ÷ 1,000,000 = $0.024. $0.12 ÷ $0.024 = 5. Without caching, A would be $1.20, or 50 times B.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-long-context-vs-rag-and-caching-choose-approach",
    lectures: [22],
    tags: ["long-context-vs-rag-and-caching"],
    type: "mcq",
    prompt:
      "A sales team wants Q&A over 40,000 internal deal documents. Deals update hourly, and each rep may see only their own region's deals. The model has a 1M-token window. What do you build?",
    options: [
      "RAG with region filters applied at retrieval time and incremental reindexing of changed deals",
      "Stuff every deal into the 1M-token window and tell the model to ignore other regions",
      "Stuff each region's deals into a cached prefix and rebuild the prefix every hour",
      "A semantic answer cache shared across all reps, refreshed nightly",
    ],
    answer: "RAG with region filters applied at retrieval time and incremental reindexing of changed deals",
    explanation:
      "The corpus far exceeds 1M tokens, changes hourly and needs per-user permissions. Retrieval with ACL filters handles all three. Prompt instructions are not access control, and a shared answer cache would leak deals across regions.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-long-context-vs-rag-and-caching-zero-cache-hits",
    lectures: [22],
    tags: ["long-context-vs-rag-and-caching"],
    type: "scenario",
    prompt:
      "You put a 30,000-token product manual at the start of every prompt to use prompt caching. After a week, the API's cached-token count is zero on every request. The prompt template begins with \"Current time: {now}. User: {name}.\" followed by the manual and then the question.",
    fields: [
      {
        label: "Cause",
        options: [
          "The timestamp and user name make every prefix unique, so no request shares a cacheable prefix",
          "The manual is below the provider's minimum cacheable length",
          "Prompt caching only applies to output tokens, not input",
        ],
        answer: "The timestamp and user name make every prefix unique, so no request shares a cacheable prefix",
      },
      {
        label: "Fix",
        options: [
          "Move the manual to the very start and put time, user and question after it",
          "Shorten the manual so it is re-sent faster",
          "Switch to a semantic answer cache keyed on the user's name",
        ],
        answer: "Move the manual to the very start and put time, user and question after it",
      },
    ],
    explanation:
      "Prompt caches match on an exact prefix. Variable text at the top changes the prefix on every call. Static content must come first and variable content last.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-long-context-vs-rag-and-caching-what-prompt-cache-stores",
    lectures: [22],
    tags: ["long-context-vs-rag-and-caching"],
    type: "mcq",
    prompt: "What does provider prompt caching actually reuse between two requests that share a long prefix?",
    options: [
      "The computed attention key/value state for the shared prefix tokens",
      "The model's previous answer to a similar question",
      "The embedding vectors of the retrieved chunks",
      "The tokenizer output only, so tokenization is skipped",
    ],
    answer: "The computed attention key/value state for the shared prefix tokens",
    explanation:
      "Prompt caching skips prefill for the shared prefix by reusing its KV state. The model still generates a fresh answer. Reusing answers is a semantic answer cache, which is a different layer.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-long-context-vs-rag-and-caching-safe-answer-cache",
    lectures: [22],
    tags: ["long-context-vs-rag-and-caching"],
    type: "multiple",
    prompt:
      "An interviewer asks how you would add a semantic answer cache to a multi-tenant RAG assistant without serving wrong or leaked answers. Which design choices belong in your answer?",
    options: [
      "Include the tenant and permission scope in the cache key",
      "Store the cited source document IDs and invalidate entries when those documents change",
      "Tune the similarity threshold on labeled same-answer and different-answer question pairs",
      "Lower the threshold until the hit rate passes 80% to maximize savings",
      "Share entries across tenants when the questions match word for word",
    ],
    answers: [
      "Include the tenant and permission scope in the cache key",
      "Store the cited source document IDs and invalidate entries when those documents change",
      "Tune the similarity threshold on labeled same-answer and different-answer question pairs",
    ],
    explanation:
      "Scoping by permissions prevents leakage, source-linked invalidation prevents staleness, and a threshold tuned on labeled pairs controls false hits. Chasing hit rate raises wrong answers, and identical wording does not mean two tenants may see the same data.",
    lessonAnchor: "failure-modes",
  },
];
