import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-llm-gateway-routing-and-fallbacks-routing-savings",
    lectures: [14],
    tags: ["llm-gateway-routing-and-fallbacks"],
    type: "number",
    prompt:
      "All traffic currently goes to a large model at $0.012 per request. A router sends 75% of requests to a small model at $0.001 per request and the rest to the large model. Ignoring the router's own cost, by what percentage does cost per request fall? Round to the nearest whole percent.",
    answer: 69,
    unit: "%",
    explanation:
      "Blended cost = 0.25 × $0.012 + 0.75 × $0.001 = $0.003 + $0.00075 = $0.00375. 1 − 0.00375 / 0.012 = 0.6875, so about 69% cheaper. Savings depend on the share the small model can handle well, which the golden set must confirm.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "shipping-llm-gateway-routing-and-fallbacks-route-or-cascade",
    lectures: [14],
    tags: ["llm-gateway-routing-and-fallbacks"],
    type: "mcq",
    prompt:
      "A customer chat assistant has a p95 latency target of 2 s and 5 million requests a day. Most questions are simple, but about 20% need the large model. You want to cut cost without breaking the latency target. Which routing approach fits best?",
    answer: "A trained classifier router that picks the model up front, so each request makes one model call",
    options: [
      "A trained classifier router that picks the model up front, so each request makes one model call",
      "A cascade that always tries the small model first and escalates when a verifier rejects the answer",
      "Send everything to the large model and enable prompt caching instead",
      "Randomly split traffic 80/20 between the small and large model",
    ],
    explanation:
      "A classifier keeps one call per request, so latency stays within budget. A cascade adds a full extra call plus verification on the hard 20%, which breaks p95. Caching alone helps less than routing, and a random split sends hard questions to the small model.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-llm-gateway-routing-and-fallbacks-retry-storm",
    lectures: [14],
    tags: ["llm-gateway-routing-and-fallbacks"],
    type: "scenario",
    prompt:
      "During a provider brown-out, your gateway metrics show upstream calls at about 9× the incoming request rate, and the provider's 429 responses keep climbing even after its status page reports recovery. The app uses the provider SDK with its default retries enabled, and the gateway is configured with num_retries: 2.",
    fields: [
      {
        label: "Cause",
        options: [
          "Retries in both the SDK and the gateway multiply attempts and keep the provider overloaded",
          "The gateway's cooldown is too long, so healthy deployments are being skipped",
          "Prompt caching was disabled during the incident, so each call is heavier",
        ],
        answer: "Retries in both the SDK and the gateway multiply attempts and keep the provider overloaded",
      },
      {
        label: "Fix",
        options: [
          "Disable SDK retries in the app and keep one retry layer in the gateway, with backoff, jitter and Retry-After",
          "Raise the gateway's num_retries so requests eventually succeed",
          "Remove the gateway's cooldown so every deployment is always tried",
        ],
        answer:
          "Disable SDK retries in the app and keep one retry layer in the gateway, with backoff, jitter and Retry-After",
      },
    ],
    explanation:
      "Each layer's attempts multiply the other's, so a small outage becomes a self-sustaining overload. One retry layer with backoff and a total budget lets the provider recover. More retries or no cooldown make it worse.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-llm-gateway-routing-and-fallbacks-what-to-retry",
    lectures: [14],
    tags: ["llm-gateway-routing-and-fallbacks"],
    type: "multiple",
    prompt:
      "Which provider errors should a gateway retry or fail over on? Select all that apply.",
    answers: [
      "A 429 rate_limit_error with a Retry-After header",
      "A 503 from an overloaded region",
      "A timeout waiting for the first token on a streamed request",
    ],
    options: [
      "A 429 rate_limit_error with a Retry-After header",
      "A 503 from an overloaded region",
      "A timeout waiting for the first token on a streamed request",
      "A 400 for a malformed tool schema in the request",
      "A 429 insufficient_quota error because the account's credits ran out",
      "A 401 because the provider key was revoked",
    ],
    explanation:
      "Rate limits, overload and first-token timeouts are transient, so retrying or failing over helps. A malformed request fails the same way everywhere, insufficient_quota needs a billing fix, and a revoked key needs rotation, not retries.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-llm-gateway-routing-and-fallbacks-fallback-rollout",
    lectures: [14],
    tags: ["llm-gateway-routing-and-fallbacks"],
    type: "order",
    prompt:
      "You are adding a second provider as a fallback for your primary model. Put the steps in order.",
    steps: [
      "Run the golden set against the fallback model and fix prompt or parsing differences",
      "Add it to the gateway as a fallback group behind same-provider region fallbacks",
      "Tag every response and trace with the model that actually served it",
      "Run a failure drill by forcing the primary into cooldown in staging",
      "Watch eval scores, cost and TTFT on fallback traffic in production",
    ],
    explanation:
      "A fallback is a model change, so it passes evals first. Then wire it in after the cheaper same-provider fallback, make served-model visible, prove failover works before you need it, and monitor quality whenever traffic actually fails over.",
    lessonAnchor: "under-the-hood",
  },
];
