import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-api-design-drill-llm-endpoints-ttft-budget",
    lectures: [5],
    tags: ["api-design-drill-llm-endpoints"],
    type: "number",
    prompt:
      "Your chat endpoint has a TTFT target of 1,200 ms at p95. Before the model call, the critical path spends 20 ms on auth and the tenant rate check, 30 ms loading history, 180 ms on hybrid retrieval, 120 ms on reranking and 50 ms on an input guardrail. With no headroom reserved, how many milliseconds are left for the provider's own time to first token? Give a whole number.",
    answer: 800,
    unit: "ms",
    explanation:
      "1,200 − (20 + 30 + 180 + 120 + 50) = 1,200 − 400 = 800 ms. Writing the budget down shows which stage to cut first if the provider's TTFT alone is close to that.",
    lessonAnchor: "example",
  },
  {
    id: "shipping-api-design-drill-llm-endpoints-retry-during-stream",
    lectures: [5],
    tags: ["api-design-drill-llm-endpoints"],
    type: "mcq",
    prompt:
      "A mobile client sends POST /v1/conversations/c_42/messages with Idempotency-Key K. Two seconds into the streamed reply its network switches, and it retries the same request body with the same key while the first reply is still generating. Your goal is to give the user the answer without paying for it twice. What should the server do?",
    answer: "Attach the retry to the existing reply's event buffer and stream it from the start or from Last-Event-ID",
    options: [
      "Attach the retry to the existing reply's event buffer and stream it from the start or from Last-Event-ID",
      "Start a new generation, since the first connection is gone and its tokens are lost",
      "Return 409 Conflict and require the client to poll the message until it completes",
      "Return 422 because the idempotency key has already been used",
    ],
    explanation:
      "Same key and same body mean the same request, so it must not start a second paid generation, and attaching gives the user the answer at once. A 409 is what the IETF draft suggests for generic creates, but it is a worse experience for streaming chat. A 422 is only for reusing a key with a different body.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-api-design-drill-llm-endpoints-double-billing",
    lectures: [5],
    tags: ["api-design-drill-llm-endpoints"],
    type: "scenario",
    prompt:
      "Clients send an Idempotency-Key on every message POST. Billing still shows about 3% of assistant replies generated twice, all from mobile clients that retried within a second of the first request. The handler starts generation, streams it, and writes the idempotency record when the reply finishes.",
    fields: [
      {
        label: "Cause",
        options: [
          "The key is recorded only after the reply finishes, so a retry that arrives mid-stream finds no record and starts a second generation",
          "Mobile clients generate a new idempotency key on every retry",
          "SSE does not support idempotency keys, so they are ignored on streaming requests",
        ],
        answer: "The key is recorded only after the reply finishes, so a retry that arrives mid-stream finds no record and starts a second generation",
      },
      {
        label: "Fix",
        options: [
          "Claim the key atomically before any work (INSERT ... ON CONFLICT DO NOTHING), and attach retries to the in-flight reply",
          "Shorten the idempotency key retention from 24 hours to 1 second",
          "Disable client retries on mobile so a dropped stream fails instead",
        ],
        answer: "Claim the key atomically before any work (INSERT ... ON CONFLICT DO NOTHING), and attach retries to the in-flight reply",
      },
    ],
    explanation:
      "The duplicates happen only for retries during generation, which is exactly the window with no stored record. Claiming the key first makes the second request see the first, and attaching to its stream gives the user the answer. Disabling retries trades double billing for lost answers.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-api-design-drill-llm-endpoints-problem-details",
    lectures: [5],
    tags: ["api-design-drill-llm-endpoints"],
    type: "mcq",
    prompt:
      "Which statement about RFC 9457 problem details is correct?",
    answer: "Clients should branch on the type URI, and must ignore extension members they don't recognize",
    options: [
      "Clients should branch on the type URI, and must ignore extension members they don't recognize",
      "It is the same as RFC 7807, which is still the current standard for HTTP API errors",
      "Only the five standard members are allowed, so extra fields such as a limit must go in detail",
      "The status member replaces the HTTP status code, so the response can be sent as 200",
    ],
    explanation:
      "RFC 9457 obsoletes RFC 7807. It allows extension members, which clients must ignore if unknown, and type is the stable identifier to branch on. The status member is advisory and must match the real HTTP status, not replace it.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-api-design-drill-llm-endpoints-drill-order",
    lectures: [5],
    tags: ["api-design-drill-llm-endpoints"],
    type: "order",
    prompt:
      "You have 40 minutes to design the API for a streaming chat assistant with document ingestion. Put your plan for the round in order.",
    steps: [
      "Clarify requirements, clients and scale",
      "Name the resources and how they relate",
      "Sketch endpoints with request and response shapes",
      "Deep-dive idempotency during streams, async ingestion and the error format",
      "Close with a latency budget, rate limits, versioning and a recap",
    ],
    explanation:
      "Requirements decide the resources, resources decide the endpoints, and the deep dives need endpoints to attach to. Latency, limits and versioning come last because they refine a design that already exists.",
    lessonAnchor: "what-it-means",
  },
];
