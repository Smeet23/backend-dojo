import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-resilience-retry-amplification",
    lectures: [19],
    tags: ["resilience-retries-breakers-bulkheads"],
    type: "number",
    prompt:
      "A request passes gateway → orders → pricing → database. The gateway, orders and pricing each make up to 4 attempts (1 try + 3 retries) on failure. The database is down. In the worst case, how many attempts reach the database for one user request? Whole number.",
    answer: 64,
    unit: "attempts",
    explanation:
      "Attempts multiply across retrying layers: 4 × 4 × 4 = 64. Retrying at one layer only, or adding retry budgets, keeps this near 4.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-resilience-slow-optional-dependency",
    lectures: [19],
    tags: ["resilience-retries-breakers-bulkheads"],
    type: "mcq",
    prompt:
      "A product page calls pricing (critical) and recommendations (optional) from one shared pool of 200 threads. Recommendations sometimes hangs for 30 seconds and takes the whole page down. Which change protects the page best?",
    options: [
      "A short timeout and a small dedicated bulkhead for recommendations, a breaker, and a cached fallback",
      "Raise the shared pool from 200 to 800 threads",
      "Retry recommendations calls three times with exponential backoff",
      "Queue every page request so none are rejected while recommendations recovers",
    ],
    answer: "A short timeout and a small dedicated bulkhead for recommendations, a breaker, and a cached fallback",
    explanation:
      "A hung dependency fills any shared pool, so isolation plus a bound on waiting is what keeps pricing served. More threads only delay exhaustion, retries add load to a dependency that is already hanging, and queueing turns the outage into unbounded latency.",
    lessonAnchor: "example",
  },
  {
    id: "sd-resilience-retry-storm",
    lectures: [19],
    tags: ["resilience-retries-breakers-bulkheads"],
    type: "scenario",
    prompt:
      "A database failover finished at 10:05, but the inventory service kept returning errors until 10:40. Dashboards show inventory's incoming request rate at about 3× normal from 10:03 to 10:40, and traces show each user request producing several identical calls a few hundred milliseconds apart.",
    fields: [
      {
        label: "What kept the service down after the trigger was gone?",
        options: [
          "Synchronized retries from callers kept it saturated: a retry storm",
          "The database failover took 35 minutes longer than reported",
          "The circuit breaker was stuck open and rejected all calls",
        ],
        answer: "Synchronized retries from callers kept it saturated: a retry storm",
      },
      {
        label: "Best next step",
        options: [
          "Add jitter, retry at one layer only, and cap retries with a retry budget",
          "Increase retry attempts so more requests eventually succeed",
          "Remove all timeouts so requests wait for the service to recover",
        ],
        answer: "Add jitter, retry at one layer only, and cap retries with a retry budget",
      },
    ],
    explanation:
      "Load at 3× normal with repeated identical calls is retry amplification keeping the system in a metastable state. A stuck-open breaker would lower incoming load, not raise it. More retries or no timeouts make saturation worse.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-resilience-breaker-facts",
    lectures: [19],
    tags: ["resilience-retries-breakers-bulkheads"],
    type: "multiple",
    prompt: "Which statements about circuit breakers are correct? Select all that apply.",
    options: [
      "In half-open, a few trial calls decide whether to close or reopen",
      "Timeouts and slow calls should count toward tripping the breaker",
      "A burst of 404 Not Found responses should count as failures",
      "When the breaker rejects a call, the retry policy should retry it with backoff",
      "One breaker shared by all of a service's dependencies gives the best protection",
    ],
    answers: [
      "In half-open, a few trial calls decide whether to close or reopen",
      "Timeouts and slow calls should count toward tripping the breaker",
    ],
    explanation:
      "404s say the item is missing, not that the dependency is unhealthy, so counting them can open the breaker wrongly. Breaker rejections should be non-retryable, and a shared breaker lets one bad dependency block all the healthy ones.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-resilience-stack-order",
    lectures: [19],
    tags: ["resilience-retries-breakers-bulkheads"],
    type: "order",
    prompt:
      "An interviewer asks how you wrap an outgoing call with these policies. Order them from the outermost wrapper to the innermost, ending with the call itself.",
    steps: ["Fallback", "Retry", "Circuit breaker", "Bulkhead", "Timeout", "Remote call"],
    explanation:
      "The fallback catches whatever escapes. Retry sits outside the breaker so every attempt is checked and recorded. The breaker rejects before a bulkhead permit is taken. The timeout is innermost so each attempt is bounded.",
    lessonAnchor: "under-the-hood",
  },
];
