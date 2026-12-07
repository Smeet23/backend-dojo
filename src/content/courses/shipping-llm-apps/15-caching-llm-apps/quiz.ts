import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-caching-llm-apps-semantic-savings",
    lectures: [15],
    tags: ["caching-llm-apps"],
    type: "number",
    prompt:
      "A FAQ bot gets 200,000 queries a day. A semantic cache hits on 25% of them. A full model call costs $0.004, and every query pays $0.00001 for the embedding and cache lookup, hit or miss. What is the net saving per day, in whole dollars?",
    answer: 198,
    unit: "$/day",
    explanation:
      "Hits: 25% of 200,000 = 50,000 × $0.004 = $200 saved. Lookups: 200,000 × $0.00001 = $2 spent. Net saving = $198 a day. The other cost to weigh is false hits: at 1%, that is 500 wrong answers a day.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "shipping-caching-llm-apps-which-layer",
    lectures: [15],
    tags: ["caching-llm-apps"],
    type: "mcq",
    prompt:
      "A banking assistant answers questions about each customer's own transactions, with a 6,000-token static system prompt and tool definitions. Answers depend on live account data, and a wrong answer is a compliance incident. Which caching plan fits?",
    answer:
      "Keep the static prefix byte-stable for provider prompt caching, and do not cache final answers",
    options: [
      "Keep the static prefix byte-stable for provider prompt caching, and do not cache final answers",
      "Add a semantic cache on the question text with a cosine similarity threshold of 0.9",
      "Add an exact response cache keyed on the normalized question with a 24-hour TTL",
      "Cache nothing, because prompt caching would also risk returning another customer's data",
    ],
    explanation:
      "Prompt caching reuses prefix computation and still generates a fresh answer from live data, so it is safe here. Answer caches would serve stale or cross-customer answers, because the question text alone does not capture account state. Prompt caching does not return stored answers, so it does not leak them.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "shipping-caching-llm-apps-hit-rate-zero",
    lectures: [15],
    tags: ["caching-llm-apps"],
    type: "scenario",
    prompt:
      "After Tuesday's deploy, the cached-input-token share on your support assistant fell from 70% to 0%, input cost rose about 3×, and TTFT went up. Answers look the same. The diff shows the system prompt now begins with \"Today is {current_datetime}. You are helping {user_first_name}.\"",
    fields: [
      {
        label: "Cause",
        options: [
          "Dynamic values at the start of the prompt make every prefix unique, so the provider prefix cache never matches",
          "The provider shortened its cache TTL on the same day",
          "The semantic cache threshold was set too strict",
        ],
        answer:
          "Dynamic values at the start of the prompt make every prefix unique, so the provider prefix cache never matches",
      },
      {
        label: "Fix",
        options: [
          "Move the date and user name after the static instructions and tools, and add a CI check that the prefix is byte-stable",
          "Add an exact response cache so repeated questions skip the model",
          "Switch to a model with a larger context window",
        ],
        answer:
          "Move the date and user name after the static instructions and tools, and add a CI check that the prefix is byte-stable",
      },
    ],
    explanation:
      "Prompt caches match exact prefixes, so the first differing token ends the match. Moving dynamic values to the end restores hits. A response cache or a bigger window does not address the broken prefix.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-caching-llm-apps-staleness",
    lectures: [15],
    tags: ["caching-llm-apps"],
    type: "mcq",
    prompt:
      "Your RAG assistant has a semantic answer cache with a 7-day TTL. HR updates the leave policy document. What is the most reliable way to stop the old answer from being served?",
    answer:
      "Store source document IDs with each cached answer, delete entries that cite the changed document, and include the index version in the cache scope",
    options: [
      "Store source document IDs with each cached answer, delete entries that cite the changed document, and include the index version in the cache scope",
      "Shorten the TTL to one hour so stale answers expire quickly",
      "Raise the similarity threshold so fewer questions hit the cache",
      "Rely on prompt caching instead, since it expires within minutes",
    ],
    explanation:
      "A TTL only limits how long stale answers live, and a stricter threshold reduces near-misses but not staleness. Source-based invalidation plus versioned scope removes the stale entries as soon as the document changes. Prompt caching does not store answers, so it is not a substitute for invalidating an answer cache.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-caching-llm-apps-exact-key",
    lectures: [15],
    tags: ["caching-llm-apps"],
    type: "multiple",
    prompt:
      "An interviewer asks what must go into the key of an exact-match response cache for a multi-tenant RAG assistant. Select all that apply.",
    answers: [
      "Model ID and prompt version",
      "The user's tenant or ACL scope",
      "The index version of the document corpus",
      "The normalized user input",
    ],
    options: [
      "Model ID and prompt version",
      "The user's tenant or ACL scope",
      "The index version of the document corpus",
      "The normalized user input",
      "The request timestamp",
      "The request ID from the load balancer",
    ],
    explanation:
      "The key needs everything that can change the answer: model and prompt version, the permissions that limit which documents are visible, the corpus version, and the input. Timestamps and request IDs are unique per request, so they would make every lookup a miss.",
    lessonAnchor: "under-the-hood",
  },
];
