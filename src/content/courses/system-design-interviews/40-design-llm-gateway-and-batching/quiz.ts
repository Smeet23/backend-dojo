import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-llm-gateway-and-batching-gpu-count",
    lectures: [40],
    tags: ["design-llm-gateway-and-batching"],
    type: "number",
    prompt:
      "The gateway routes 4 million requests a day to a self-hosted model. Each produces 250 output tokens on average. Peak traffic is 3× the daily average. Benchmarks show one GPU sustains 2,000 output tokens/s at your latency SLO, prefill included. How many GPUs do you need at peak, before any headroom? Round up to a whole GPU.",
    answer: 18,
    unit: "GPUs",
    explanation:
      "4M × 250 = 1B output tokens a day, or about 11,574 tokens/s on average. Peak is 3× that, about 34,722 tokens/s. 34,722 ÷ 2,000 ≈ 17.4, so you need 18 GPUs before adding about 30% headroom.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-llm-gateway-and-batching-quota-reserve",
    lectures: [40],
    tags: ["design-llm-gateway-and-batching"],
    type: "mcq",
    prompt:
      "Each team has a tokens-per-minute quota. Many teams send `max_tokens: 4096`, but real answers average 300 tokens. You want little overshoot and teams should not be throttled far below their real usage. How should the gateway enforce the quota?",
    options: [
      "Reserve input tokens plus a p95 estimate of output for the alias, then reconcile with actual tokens when the stream ends",
      "Reserve input tokens plus the full max_tokens and never refund the unused part",
      "Count only input tokens at admission, because output length is unknown",
      "Count tokens only after each response completes, with no reservation",
    ],
    answer:
      "Reserve input tokens plus a p95 estimate of output for the alias, then reconcile with actual tokens when the stream ends",
    explanation:
      "Reserving a realistic estimate stops bursts from overshooting, and reconciling refunds the difference so usage stays accurate. Reserving the full max_tokens throttles teams at about a tenth of their real usage. Counting only input, or only after completion, lets a burst of long answers blow through the limit.",
    lessonAnchor: "1-per-tenant-token-quotas",
  },
  {
    id: "sd-design-llm-gateway-and-batching-kv-thrash",
    lectures: [40],
    tags: ["design-llm-gateway-and-batching"],
    type: "scenario",
    prompt:
      "After a new tenant onboards, self-hosted TTFT p95 goes from 400 ms to 6 s. vLLM metrics show KV cache usage at 99%, a rising preemption count and a growing waiting queue. Output tokens per second per GPU fell by 40%. The new tenant sends 30,000-token prompts.",
    fields: [
      {
        label: "Cause",
        options: [
          "Long-context requests exhaust KV cache memory, so the engine preempts and recomputes sequences",
          "The gateway's micro-batching window is too short, so batches are too small",
          "The provider fallback is retrying requests onto the self-hosted fleet in a loop",
        ],
        answer: "Long-context requests exhaust KV cache memory, so the engine preempts and recomputes sequences",
      },
      {
        label: "Next step",
        options: [
          "Cap concurrent long-context requests per replica or give them a separate pool, and spill excess to a provider",
          "Add a 50 ms batching window in the gateway so vLLM gets fuller batches",
          "Raise the tenant's quota so its requests finish faster",
        ],
        answer:
          "Cap concurrent long-context requests per replica or give them a separate pool, and spill excess to a provider",
      },
    ],
    explanation:
      "A 30,000-token prompt needs many times the KV memory of a normal request. Once memory is full, the engine preempts sequences and recomputes them, so throughput falls and queues grow. Isolating or capping long contexts and spilling overflow restores capacity. A gateway window adds latency and doesn't free memory.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-llm-gateway-and-batching-window",
    lectures: [40],
    tags: ["design-llm-gateway-and-batching"],
    type: "multiple",
    prompt: "Which statements about batching in this design are correct? Select all that apply.",
    options: [
      "A continuous-batching engine admits new sequences at every decode step, so a gateway window in front of it only adds latency",
      "A 10 ms micro-batching window helps in front of an embedding model that runs static batches",
      "Hosted batch APIs trade a completion window of up to 24 hours for a large discount, which suits evals and backfills",
      "A longer gateway window always raises GPU throughput for chat generation, so it should be as long as the SLO allows",
      "Continuous batching removes any limit on concurrent sequences, so KV cache memory no longer matters",
    ],
    answers: [
      "A continuous-batching engine admits new sequences at every decode step, so a gateway window in front of it only adds latency",
      "A 10 ms micro-batching window helps in front of an embedding model that runs static batches",
      "Hosted batch APIs trade a completion window of up to 24 hours for a large discount, which suits evals and backfills",
    ],
    explanation:
      "Generation engines like vLLM already join and retire requests each step, so windows belong only in front of static-batch models. Concurrency in continuous batching is still capped by KV cache memory, which is why the router watches KV usage.",
    lessonAnchor: "2-continuous-batching-and-backpressure-on-the-self-hosted-fleet",
  },
  {
    id: "sd-design-llm-gateway-and-batching-backpressure",
    lectures: [40],
    tags: ["design-llm-gateway-and-batching"],
    type: "order",
    prompt:
      "The self-hosted fleet is saturated: waiting requests are above threshold and KV usage is over 90% on every replica. Put the gateway's backpressure actions in the order the design applies them.",
    steps: [
      "Spill traffic that is allowed off-prem to a hosted provider",
      "Shed batch and low-priority request classes",
      "Return 429 with Retry-After for the remaining excess instead of queueing past the deadline",
    ],
    explanation:
      "Spilling keeps serving users at a higher price, so it comes first. Shedding low-priority work protects interactive traffic. Rejecting with Retry-After is the last resort, and it is still better than letting requests queue until they time out.",
    lessonAnchor: "2-continuous-batching-and-backpressure-on-the-self-hosted-fleet",
  },
];
