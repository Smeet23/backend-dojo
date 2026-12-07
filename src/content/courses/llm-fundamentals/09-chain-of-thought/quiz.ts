import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-chain-of-thought-estimate-latency",
    lectures: [9],
    tags: ["chain-of-thought"],
    type: "number",
    prompt: "With chain of thought, a model writes 600 reasoning tokens and then a 40-token answer. Time to first token is 0.6 s and decode runs at 80 tokens per second. How long until the final answer is complete? Answer in seconds, to one decimal place.",
    answer: 8.6,
    unit: "seconds",
    explanation: "Output tokens are 600 + 40 = 640. At 80 tokens/s that takes 8.0 s, and adding the 0.6 s TTFT gives 8.6 s. Decode is serial, so every reasoning token adds latency.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-chain-of-thought-compare-strategies",
    lectures: [9],
    tags: ["chain-of-thought"],
    type: "scenario",
    prompt: "You run a non-reasoning model in two features. Feature A grades 20,000 multi-step math answers overnight; accuracy matters most and the budget allows several times the base cost. Feature B is a live chat helper that answers \"what is my order status\" from a looked-up record, with a 2-second latency budget.",
    fields: [
      {
        label: "What do you use for Feature A?",
        options: [
          "Self-consistency: sample 5 chains at T ≈ 0.7 and majority-vote the final answers",
          "One chain at temperature 0",
          "A direct answer with no reasoning, to save tokens",
        ],
        answer: "Self-consistency: sample 5 chains at T ≈ 0.7 and majority-vote the final answers",
      },
      {
        label: "What do you use for Feature B?",
        options: [
          "A direct answer from the looked-up record, no chain of thought",
          "Zero-shot \"think step by step\" on every message",
          "Self-consistency with 3 parallel samples",
        ],
        answer: "A direct answer from the looked-up record, no chain of thought",
      },
    ],
    explanation: "Feature A has short, votable answers, no latency limit and budget for k samples, which is where self-consistency pays off. Feature B is a lookup, so reasoning tokens add seconds and cost without improving accuracy.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-chain-of-thought-debug-unfaithful",
    lectures: [9],
    tags: ["chain-of-thought"],
    type: "scenario",
    prompt: "A contract-review prompt has 6 few-shot examples, and in every one the correct answer is option (B). On new contracts the model picks (B) 70% of the time, though (B) is right only about 30% of the time. Each chain cites a specific clause as the reason. When you delete the cited clause, the answer stays (B).",
    fields: [
      {
        label: "What explains this?",
        options: [
          "The chains are unfaithful; the demo answer pattern drives the choice and goes unmentioned",
          "The model needs more reasoning tokens to read the clauses properly",
          "Temperature is too low, so the model cannot explore other options",
        ],
        answer: "The chains are unfaithful; the demo answer pattern drives the choice and goes unmentioned",
      },
      {
        label: "What is the next step?",
        options: [
          "Vary the correct option's position across demos and re-run counterfactual clause deletions",
          "Ask the model to state that its reasoning reflects its real decision",
          "Make the chains longer so each clause is discussed",
        ],
        answer: "Vary the correct option's position across demos and re-run counterfactual clause deletions",
      },
    ],
    explanation: "This mirrors Turpin et al.: a positional bias in the demos shifts answers while the written chain rationalizes them. Removing the cited clause without changing the answer shows the chain was not the cause. Fix the bias, then test with counterfactuals.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-chain-of-thought-explain-why-it-helps",
    lectures: [9],
    tags: ["chain-of-thought"],
    type: "mcq",
    prompt: "An interviewer asks why chain of thought improves accuracy on multi-step arithmetic. Which answer is correct?",
    answer: "Each generated token is another forward pass, so writing intermediate results gives the model more serial computation and a scratchpad it can attend to",
    options: [
      "Each generated token is another forward pass, so writing intermediate results gives the model more serial computation and a scratchpad it can attend to",
      "Writing the steps exposes the model's internal decision process, which lets it detect and correct its own mistakes",
      "The phrase switches the model into a separate reasoning mode with extra layers",
      "Longer outputs make the model sample at a lower effective temperature, so it picks safer tokens",
    ],
    explanation: "Compute per token is fixed by the number of layers. Intermediate tokens let the model split one deep computation into many steps linked through attention. The chain is not a faithful view of internal processing, and there is no separate mode or temperature change.",
    lessonAnchor: "interview-answer",
  },
  {
    id: "llmf-chain-of-thought-design-audit-trail",
    lectures: [9],
    tags: ["chain-of-thought"],
    type: "multiple",
    prompt: "Follow-up: \"Compliance wants to know why your loan-eligibility assistant made each decision. You currently store its chain of thought as the explanation.\" Which changes would you make?",
    answers: [
      "Compute eligibility with deterministic rules in code and have the model explain those computed factors",
      "Log the inputs, retrieved documents and rule outputs as the audit record",
      "Run counterfactual tests that change one input and check whether the decision changes",
    ],
    options: [
      "Compute eligibility with deterministic rules in code and have the model explain those computed factors",
      "Log the inputs, retrieved documents and rule outputs as the audit record",
      "Run counterfactual tests that change one input and check whether the decision changes",
      "Keep the chain as the audit record, since it is generated before the answer",
      "Set temperature to 0 so the chain always matches the true reason",
    ],
    explanation: "A chain of thought can be unfaithful, so it cannot serve as proof of why a decision was made, even when generated first or at temperature 0. Deterministic rules plus logged evidence form a real audit trail, and counterfactual tests check the model's sensitivity directly.",
    lessonAnchor: "failure-modes",
  },
];
