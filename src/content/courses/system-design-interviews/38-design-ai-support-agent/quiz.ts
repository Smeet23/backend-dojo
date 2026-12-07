import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-ai-support-agent-cost-per-conversation",
    lectures: [38],
    tags: ["design-ai-support-agent"],
    type: "number",
    prompt:
      "A support agent makes 18 model calls per conversation. Each call sends 4,000 input tokens and returns 200 output tokens. Prices are $3 per million input tokens and $15 per million output tokens, with no caching. What is the model cost per conversation, in cents? Give a whole number.",
    answer: 27,
    unit: "cents",
    explanation:
      "Input: 18 × 4,000 = 72,000 tokens × $3/M = $0.216. Output: 18 × 200 = 3,600 tokens × $15/M = $0.054. Total $0.27, which is 27 cents.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-ai-support-agent-identity-binding",
    lectures: [38],
    tags: ["design-ai-support-agent"],
    type: "mcq",
    prompt:
      "The refund tool needs to know which customer it acts for. Customers are logged in, and some will try to manipulate the agent. How should the tool get the customer identity?",
    options: [
      "The server binds the customer from the session and calls the commerce API with a token scoped to that customer",
      "The model passes customer_id as a tool argument, read from the conversation",
      "The model passes customer_id, and the system prompt says to use only the logged-in customer's id",
      "The tool accepts any customer_id but logs it for later audit",
    ],
    answer: "The server binds the customer from the session and calls the commerce API with a token scoped to that customer",
    explanation:
      "Anything the model supplies can be changed by a prompt, so identity must come from the authenticated session and be enforced by the downstream API. Prompt instructions and after-the-fact audit do not stop the action.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-ai-support-agent-duplicate-refunds",
    lectures: [38],
    tags: ["design-ai-support-agent"],
    type: "scenario",
    prompt:
      "Finance reconciliation finds 140 duplicate refunds last week. Traces show the refund API responded slowly (over 10 s) on those calls, the tool wrapper timed out at 8 s, and the agent then called the refund tool again with the same arguments. Each call carried a fresh request id.",
    fields: [
      {
        label: "Cause",
        options: [
          "Retries after a timeout are not idempotent because each attempt has a new key, so the slow first call and the retry both succeed",
          "The model hallucinated a second refund request from the customer",
          "The policy engine allows two refunds per order",
        ],
        answer:
          "Retries after a timeout are not idempotent because each attempt has a new key, so the slow first call and the retry both succeed",
      },
      {
        label: "Fix",
        options: [
          "Use the action id as the idempotency key across retries, and check the refund status before retrying",
          "Raise the tool timeout to 60 s and keep generating new request ids",
          "Tell the agent in the prompt never to call refund twice",
        ],
        answer: "Use the action id as the idempotency key across retries, and check the refund status before retrying",
      },
    ],
    explanation:
      "A timeout does not mean the refund failed, so the retry must reuse the same idempotency key, which makes the API return the first result. A longer timeout only shrinks the window, and a prompt cannot make a retry safe.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-ai-support-agent-pass-k",
    lectures: [38],
    tags: ["design-ai-support-agent"],
    type: "mcq",
    prompt: "Why does the evaluation plan report pass^k over repeated runs of each scenario instead of a single run or pass@k?",
    options: [
      "Every customer gets one run, so the metric must reward succeeding on all runs; pass^k exposes flaky behaviour that one run or pass@k hides",
      "pass@k is the stricter metric, so pass^k is used to make results look better",
      "Repeated runs are needed only because LLM judges are random; the agent itself is deterministic at temperature 0",
      "pass^k measures cost per resolved conversation, which matters more than success",
    ],
    answer:
      "Every customer gets one run, so the metric must reward succeeding on all runs; pass^k exposes flaky behaviour that one run or pass@k hides",
    explanation:
      "pass@k counts a scenario as passed if any of k runs succeeds, which suits tasks where you can pick the best attempt. Support customers see every run, so pass^k (all k succeed) is the right reliability bar; agents vary between runs even at low temperature.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-ai-support-agent-refund-controls",
    lectures: [38],
    tags: ["design-ai-support-agent"],
    type: "multiple",
    prompt: "The interviewer asks: \"What sits between the model and the refund API?\" Which controls belong in your answer? Select all that apply.",
    options: [
      "A policy engine in code that checks ownership, refund limits and time windows",
      "Customer confirmation of the exact action before it executes",
      "Staff approval for refunds above a threshold, showing the raw arguments",
      "A stronger system prompt that lists the refund policy in capital letters",
      "Letting the model retry the refund call until the API returns success",
    ],
    answers: [
      "A policy engine in code that checks ownership, refund limits and time windows",
      "Customer confirmation of the exact action before it executes",
      "Staff approval for refunds above a threshold, showing the raw arguments",
    ],
    explanation:
      "Controls on side effects must sit outside the model: a policy engine decides, the customer confirms and humans approve large amounts. Prompt wording is not enforcement, and blind retries cause duplicate refunds without idempotency.",
    lessonAnchor: "deep-dives",
  },
];
