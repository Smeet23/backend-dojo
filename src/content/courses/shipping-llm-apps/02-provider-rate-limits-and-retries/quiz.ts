import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-provider-rate-limits-and-retries-amplification",
    lectures: [2],
    tags: ["provider-rate-limits-and-retries"],
    type: "number",
    prompt:
      "A user request passes through an API gateway that makes up to 3 attempts, into your service, which wraps the provider call in its own loop of up to 3 attempts, around an SDK client left at its default of 2 retries (3 attempts). During a provider overload every attempt fails. How many provider calls can one user request cause in the worst case? Give a whole number.",
    answer: 27,
    unit: "calls",
    explanation:
      "Attempts multiply across layers: 3 (gateway) × 3 (service) × 3 (SDK) = 27. That is why you retry in exactly one layer and set the SDK's max_retries to 0 when you own the policy.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-provider-rate-limits-and-retries-batch-vs-chat",
    lectures: [2],
    tags: ["provider-rate-limits-and-retries"],
    type: "mcq",
    prompt:
      "A nightly job summarizes 200,000 support tickets with the same model that powers your live chat. When it runs, chat p95 latency doubles and chat sees 429s. Results are needed by 9 a.m. the next day. What is the best change?",
    answer: "Move the job to the provider's batch API or a separate rate-limit pool, and keep chat on its own budget",
    options: [
      "Move the job to the provider's batch API or a separate rate-limit pool, and keep chat on its own budget",
      "Raise max attempts on chat requests from 3 to 6 so they survive the 429s",
      "Run the job with more workers so it finishes sooner and frees the limit earlier",
      "Keep one shared queue and add exponential backoff with full jitter to both workloads",
    ],
    explanation:
      "The two workloads compete for one rate-limit pool, and the job has hours of slack. A batch API or separate pool removes the contention. More chat retries add load, more workers make the spike worse, and jitter alone does not stop batch traffic starving chat.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "shipping-provider-rate-limits-and-retries-quota-loop",
    lectures: [2],
    tags: ["provider-rate-limits-and-retries"],
    type: "scenario",
    prompt:
      "A tenant's ingestion job has logged 4,000 failed provider calls in an hour. Every failure is HTTP 429 with error code insufficient_quota and no Retry-After header. Your worker retries any 429 with exponential backoff and requeues the job when attempts run out.",
    fields: [
      {
        label: "Cause",
        options: [
          "The retry policy keys on the status code, but this 429 is a quota error that waiting cannot fix",
          "The job sends too many tokens per minute and needs more jitter",
          "The provider is overloaded and the backoff cap is too low",
        ],
        answer: "The retry policy keys on the status code, but this 429 is a quota error that waiting cannot fix",
      },
      {
        label: "Next step",
        options: [
          "Classify errors by type and code, fail fast on quota and billing errors, and alert a person",
          "Raise the backoff cap to 10 minutes so the job retries less often",
          "Spread the job across several API keys in the same organization",
        ],
        answer: "Classify errors by type and code, fail fast on quota and billing errors, and alert a person",
      },
    ],
    explanation:
      "insufficient_quota means the account is out of credit or over a spend limit, so no amount of waiting helps. The fix is to read the error body, stop the job and alert. Extra keys in the same organization share the quota.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-provider-rate-limits-and-retries-retry-after",
    lectures: [2],
    tags: ["provider-rate-limits-and-retries"],
    type: "mcq",
    prompt:
      "A provider returns 429 rate_limit_error with Retry-After: 5. Your own full-jitter backoff for this attempt computes 1.2 s. Thousands of clients got the same 429 at the same moment. How long should this client wait?",
    answer: "At least 5 s plus a small random extra, then retry if the caller's deadline still allows it",
    options: [
      "At least 5 s plus a small random extra, then retry if the caller's deadline still allows it",
      "Exactly 5 s, because Retry-After is the precise moment the limit resets",
      "1.2 s, because the client's jittered backoff overrides server hints",
      "5 s + 1.2 s, then double the total on every later attempt",
    ],
    explanation:
      "Retry-After is a floor: retrying earlier will likely fail. Adding jitter keeps clients that got the same header from returning in the same instant. Ignoring the header retries too soon, and stacking both values wastes time for no benefit.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-provider-rate-limits-and-retries-avoid-429",
    lectures: [2],
    tags: ["provider-rate-limits-and-retries"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"Your service runs on 20 instances and keeps hitting the provider's TPM limit. Beyond retrying, what would you do?\" Select all good answers.",
    answers: [
      "Keep a shared token bucket per model in Redis, sized a little under the TPM limit",
      "Set max_tokens close to the expected output size instead of the model maximum",
      "Give interactive and batch traffic separate budgets or rate-limit pools",
    ],
    options: [
      "Keep a shared token bucket per model in Redis, sized a little under the TPM limit",
      "Set max_tokens close to the expected output size instead of the model maximum",
      "Give interactive and batch traffic separate budgets or rate-limit pools",
      "Give each instance its own in-memory bucket set to the full TPM limit",
      "Raise the SDK's max_retries so each instance absorbs more 429s locally",
    ],
    explanation:
      "A shared bucket keeps the fleet's total under the limit, a realistic max_tokens stops wasting limit where the provider counts it, and separate pools stop batch work starving chat. Twenty buckets each set to the full limit allow 20× the limit, and more SDK retries only add load.",
    lessonAnchor: "under-the-hood",
  },
];
