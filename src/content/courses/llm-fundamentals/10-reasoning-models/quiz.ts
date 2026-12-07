import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-reasoning-models-estimate-hidden-cost",
    lectures: [10],
    tags: ["reasoning-models"],
    type: "number",
    prompt: "Each request to a reasoning model has 1,000 input tokens, 4,000 hidden reasoning tokens and 300 visible output tokens. Illustrative prices are $2 per million input tokens and $8 per million output tokens. What do 10,000 such requests cost? Answer in whole US dollars.",
    answer: 364,
    unit: "US dollars",
    explanation: "Reasoning tokens are billed as output, so output is 4,000 + 300 = 4,300 tokens. Per request that is 1,000 × $2/M + 4,300 × $8/M = $0.002 + $0.0344 = $0.0364. Times 10,000 gives $364. Counting only visible tokens would give $44.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-reasoning-models-compare-routes",
    lectures: [10],
    tags: ["reasoning-models"],
    type: "scenario",
    prompt: "You are choosing models for two features. Feature A is inline code autocomplete with a p95 budget of 500 ms. Feature B is a nightly job that proposes a fix for each failing test in a large repo, where proposed fixes are checked by re-running the tests.",
    fields: [
      {
        label: "Which model do you use for Feature A?",
        options: [
          "A fast standard model with no reasoning",
          "A reasoning model at low effort",
          "A reasoning model at high effort with streaming",
        ],
        answer: "A fast standard model with no reasoning",
      },
      {
        label: "Which model do you use for Feature B?",
        options: [
          "A reasoning model at high effort, since tests verify each fix",
          "A fast standard model, since the job runs offline anyway",
          "A fast standard model with a few-shot prompt of past fixes",
        ],
        answer: "A reasoning model at high effort, since tests verify each fix",
      },
    ],
    explanation: "Even low effort adds hidden tokens before the first visible token, which breaks a 500 ms budget. The nightly job has no latency limit, the task is hard and multi-step, and tests verify the output, which is where trained reasoning pays off.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-reasoning-models-debug-empty-output",
    lectures: [10],
    tags: ["reasoning-models"],
    type: "scenario",
    prompt: "After switching a summarization route to a reasoning model, 12% of responses come back with no visible text. Logs show status \"incomplete\", max output tokens set to 800, and reasoning tokens of exactly 800 on those calls. You were billed for all of them.",
    fields: [
      {
        label: "What is the cause?",
        options: [
          "Hidden reasoning used the entire max output budget before any visible text",
          "The provider's content filter blocked the summaries",
          "The input exceeded the context window and was truncated",
        ],
        answer: "Hidden reasoning used the entire max output budget before any visible text",
      },
      {
        label: "What do you change first?",
        options: [
          "Raise max output tokens with headroom, or lower reasoning effort for this route",
          "Ask the model in the prompt to keep its hidden reasoning under 800 tokens",
          "Retry incomplete calls with the same settings until text appears",
        ],
        answer: "Raise max output tokens with headroom, or lower reasoning effort for this route",
      },
    ],
    explanation: "Reasoning tokens count against max output tokens and are billed even when no answer is produced. A reasoning count equal to the limit is the signature. Prompt requests do not reliably bound hidden reasoning, and retries just pay again.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-reasoning-models-explain-training",
    lectures: [10],
    tags: ["reasoning-models"],
    type: "multiple",
    prompt: "Which statements about how DeepSeek-R1-style reasoning models are trained are correct?",
    answers: [
      "Rewards come from automatic checks, such as matching a known answer or passing tests",
      "GRPO computes each sample's advantage relative to the mean reward of a group sampled for the same prompt",
      "Long chains with self-checking emerged because they earned more reward",
    ],
    options: [
      "Rewards come from automatic checks, such as matching a known answer or passing tests",
      "GRPO computes each sample's advantage relative to the mean reward of a group sampled for the same prompt",
      "Long chains with self-checking emerged because they earned more reward",
      "A learned value model the size of the policy estimates each token's advantage, as in PPO",
      "Human raters score every intermediate reasoning step to train a process reward model",
      "At inference the model runs Monte Carlo tree search over candidate steps",
    ],
    explanation: "R1-Zero used rule-based outcome rewards and GRPO, which drops PPO's value model in favor of group-relative baselines. DeepSeek reported that process reward models and MCTS did not work well, and the released model generates a single chain.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-reasoning-models-design-cut-cost",
    lectures: [10],
    tags: ["reasoning-models"],
    type: "multiple",
    prompt: "Follow-up: \"Your bill tripled after moving all support traffic to a reasoning model. Hard escalations improved; everything else looks the same.\" Which changes cut cost without hurting the hard cases?",
    answers: [
      "Route simple intents such as order lookups and classification to a standard model",
      "Use low reasoning effort for medium-difficulty routes and keep high effort for escalations",
      "Track reasoning tokens per route from the usage field and alert on spikes",
    ],
    options: [
      "Route simple intents such as order lookups and classification to a standard model",
      "Use low reasoning effort for medium-difficulty routes and keep high effort for escalations",
      "Track reasoning tokens per route from the usage field and alert on spikes",
      "Turn off reasoning summaries so the hidden tokens are no longer billed",
      "Add worked few-shot examples so the model reasons less on every request",
    ],
    explanation: "Cost comes from hidden reasoning on requests that do not need it, so routing and per-route effort fix it, and usage metrics show where tokens go. Hiding summaries does not stop billing for reasoning, and few-shot examples add input tokens and can degrade reasoning models.",
    lessonAnchor: "failure-modes",
  },
];
