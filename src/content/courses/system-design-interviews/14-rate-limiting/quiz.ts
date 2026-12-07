import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-rate-limiting-sliding-counter-estimate",
    lectures: [14],
    tags: ["rate-limiting"],
    type: "number",
    prompt:
      "A sliding window counter enforces 100 requests per minute. A request arrives 24 seconds into the current minute. The previous minute accepted 90 requests and the current minute has accepted 40 so far. What is the estimated count in the rolling window before this request? Answer as a whole number.",
    answer: 94,
    unit: "requests",
    explanation:
      "Elapsed fraction is 24 ÷ 60 = 0.4, so the previous window still overlaps by 0.6. Estimate = 40 + 90 × 0.6 = 40 + 54 = 94, which is under 100, so the request is allowed.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-rate-limiting-pick-algorithm",
    lectures: [14],
    tags: ["rate-limiting"],
    type: "mcq",
    prompt:
      "A public REST API serves mobile apps that fire 10–15 calls at once on launch, then go quiet. You need to cap each API key at an average of 5 requests per second without making app launches slow, and state must be small because there are 20M keys. Which algorithm fits best?",
    answer: "Token bucket with a capacity of about 20 and a refill of 5 tokens per second",
    options: [
      "Token bucket with a capacity of about 20 and a refill of 5 tokens per second",
      "Leaky bucket draining 5 requests per second",
      "Sliding window log of 5 requests per second",
      "Fixed window of 300 requests per minute",
    ],
    explanation:
      "A token bucket lets the launch burst through up to its capacity while holding the average to the refill rate, using two numbers per key. A leaky bucket would queue the burst and slow launches, a sliding log stores a timestamp per request, and a per-minute fixed window allows minute-long floods and 2× bursts at boundaries.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-rate-limiting-overshoot",
    lectures: [14],
    tags: ["rate-limiting"],
    type: "scenario",
    prompt:
      "A load test sends 1,000 concurrent requests for one API key with a limit of 100 per minute. Logs show 137 were accepted. The 12 gateway instances share a Redis counter, and the code does GET on the key, compares it to 100, then SETs count + 1.",
    fields: [
      {
        label: "Cause",
        options: [
          "A check-then-act race: several instances read the same count before any of them writes",
          "Redis evicted the key under memory pressure",
          "Each instance keeps its own in-memory counter",
        ],
        answer: "A check-then-act race: several instances read the same count before any of them writes",
      },
      {
        label: "Fix",
        options: [
          "Make the update atomic: INCR first and check the returned value, or run the read-modify-write in one Lua script",
          "Add a second Redis replica so reads are faster",
          "Lower the limit to 80 to absorb the overshoot",
        ],
        answer: "Make the update atomic: INCR first and check the returned value, or run the read-modify-write in one Lua script",
      },
    ],
    explanation:
      "Between the GET and the SET, other instances read the same stale value and also allow. An atomic increment or script gives every caller a unique result. Per-instance counters would allow up to 12 × 100, and lowering the limit hides the race instead of removing it.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-rate-limiting-fixed-window-flaw",
    lectures: [14],
    tags: ["rate-limiting"],
    type: "mcq",
    prompt:
      "A fixed window limiter allows 100 requests per minute per key. Why can a client still get about 200 requests through within two seconds?",
    answer: "It can send 100 at the end of one window and 100 at the start of the next, and each window's counter stays within its limit",
    options: [
      "It can send 100 at the end of one window and 100 at the start of the next, and each window's counter stays within its limit",
      "The counter's TTL expires early under load, so counts reset mid-window",
      "Fixed windows refill tokens continuously, so short bursts are always allowed",
      "Redis INCR is not atomic, so concurrent requests are miscounted",
    ],
    explanation:
      "Counts reset at calendar boundaries, so a burst that straddles the boundary is split across two windows that are each under the limit. Fixed windows have no tokens, and INCR is atomic, so the flaw is the boundary itself.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-rate-limiting-llm-tenant",
    lectures: [14],
    tags: ["rate-limiting"],
    type: "multiple",
    prompt:
      "Interviewer: \"You run an LLM API for many tenants. How do you rate limit it fairly?\" Select all that are sound.",
    answers: [
      "Meter tokens per minute per tenant, reserving input plus max_tokens up front and refunding the unused part after the response",
      "Cap concurrent streaming requests per tenant",
      "Keep separate buckets for interactive and batch traffic so a backfill cannot starve chat",
    ],
    options: [
      "Meter tokens per minute per tenant, reserving input plus max_tokens up front and refunding the unused part after the response",
      "Cap concurrent streaming requests per tenant",
      "Keep separate buckets for interactive and batch traffic so a backfill cannot starve chat",
      "Limit only requests per minute, since token counts are already enforced by the model provider",
      "Throttle in the client SDK so the server does not need its own limiter",
    ],
    explanation:
      "Request counts ignore that one long prompt can cost as much as hundreds of short ones, so token metering, stream caps and traffic-class buckets give fairness. The provider's limit applies to your whole organisation, not per tenant, and client-side throttling is never enforcement.",
    lessonAnchor: "under-the-hood",
  },
];
