import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-cutting-llm-cost-cache-savings",
    lectures: [16],
    tags: ["cutting-llm-cost"],
    type: "number",
    prompt:
      "A feature serves 50,000 requests a day. Each request has a 4,000-token static prefix, 1,000 tokens of variable input and 400 output tokens. Prices: $3 per million input tokens, $15 per million output tokens, cached input at 0.1× the input price. Assume every request hits the cache and ignore cache-write costs. How many dollars per day does caching save? Answer as a whole number.",
    answer: 540,
    unit: "$/day",
    explanation:
      "Prefix tokens per day: 4,000 × 50,000 = 200M. Uncached they cost 200 × $3 = $600; cached they cost 200 × $0.30 = $60. Variable input ($150) and output (20M × $15 = $300) are unchanged, so the saving is $600 − $60 = $540 a day.",
    lessonAnchor: "example",
  },
  {
    id: "shipping-cutting-llm-cost-nightly-judge",
    lectures: [16],
    tags: ["cutting-llm-cost"],
    type: "mcq",
    prompt:
      "Every night you run an LLM judge over 200,000 sampled production traces. Results are read by the team the next morning. The judge prompt has a 600-token rubric followed by the trace. Which change cuts this job's cost the most with no quality risk?",
    answer: "Submit the nightly run through the provider's batch API",
    options: [
      "Submit the nightly run through the provider's batch API",
      "Enable prompt caching on the 600-token rubric",
      "Replace the judge with a model ten times cheaper",
      "Stream the judge outputs so the run finishes sooner",
    ],
    explanation:
      "Nobody waits on the result, so the batch API's ~50% discount on all tokens applies with no change to the model or prompt. A 600-token rubric is a small share of each prompt and may be below the cache minimum. A cheaper judge must be recalibrated against human labels first, and streaming changes latency, not price.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "shipping-cutting-llm-cost-zero-hits",
    lectures: [16],
    tags: ["cutting-llm-cost"],
    type: "scenario",
    prompt:
      "You marked the system prompt for caching a week ago. The bill did not move. Usage logs show cache-creation tokens on almost every request and cached-read tokens near zero. Traffic is steady at about 30 requests per second.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Something near the top of the prompt changes per request, such as a timestamp or tool definitions serialized in a different order",
          "Traffic is too sparse for entries to survive the cache lifetime",
          "Caching only discounts output tokens, so the input bill cannot change",
        ],
        answer: "Something near the top of the prompt changes per request, such as a timestamp or tool definitions serialized in a different order",
      },
      {
        label: "Next step",
        options: [
          "Diff the first few thousand bytes of two consecutive prompts and move any dynamic value below the static block",
          "Switch to a 1-hour cache lifetime so entries live longer",
          "Shorten the system prompt so it falls below the cache minimum",
        ],
        answer: "Diff the first few thousand bytes of two consecutive prompts and move any dynamic value below the static block",
      },
    ],
    explanation:
      "At 30 requests per second the prefix would be reused within seconds, so expiry is not the problem. Writes on every request mean every prefix is new, which points to a dynamic value at the top. A longer lifetime does not help a prefix that never repeats.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-cutting-llm-cost-cascade-mechanics",
    lectures: [16],
    tags: ["cutting-llm-cost"],
    type: "multiple",
    prompt:
      "An interviewer asks about model cascades, where a cheap proxy answers first and low-confidence requests escalate to an expensive oracle. Which statements are correct? Select all that apply.",
    answers: [
      "Escalated requests cost more than calling the oracle directly, because they pay for both calls",
      "The confidence threshold should be tuned on a labeled dev set, not chosen by intuition",
      "A cascade tuned to 95% agreement with the oracle cannot exceed the oracle's own accuracy",
    ],
    options: [
      "Escalated requests cost more than calling the oracle directly, because they pay for both calls",
      "The confidence threshold should be tuned on a labeled dev set, not chosen by intuition",
      "A cascade tuned to 95% agreement with the oracle cannot exceed the oracle's own accuracy",
      "Raw token logprobs are calibrated probabilities, so a 0.9 confidence means 90% accuracy",
      "A cascade always lowers cost, whatever share of traffic the proxy keeps",
    ],
    explanation:
      "Escalations pay proxy plus oracle, so savings depend on the proxy keeping most traffic. Logprobs are not calibrated, which is why the threshold is tuned on labeled data. The target is agreement with the oracle, so the cascade recovers the oracle's behavior cheaply rather than beating it.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-cutting-llm-cost-first-week",
    lectures: [16],
    tags: ["cutting-llm-cost"],
    type: "order",
    prompt:
      "The LLM bill doubled and the interviewer asks for your plan. Put the steps in the order a strong candidate would do them.",
    steps: [
      "Tag every LLM call with feature, tenant, model and prompt version, and log token usage and cost",
      "Rank features by spend per successful task and pick the top line items",
      "Apply the lowest-risk lever to the top item, such as caching or moving offline work to batch",
      "Rerun the eval suite to confirm quality held",
      "Roll out and watch cost per task and online quality metrics by feature",
    ],
    explanation:
      "Attribution comes first, because you cannot cut what you cannot see. Then pick the biggest items, apply the safest lever, prove quality with evals, and only then roll out with monitoring.",
    lessonAnchor: "interview-answer",
  },
];
