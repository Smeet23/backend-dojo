import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-evaluating-agents-pass-hat-k",
    lectures: [25],
    tags: ["evaluating-agents"],
    type: "number",
    prompt:
      "A support agent succeeds on a task in 92% of independent trials. What is pass^4, the probability that all 4 trials succeed? Answer as a percentage, rounded to the nearest whole percent.",
    answer: 72,
    unit: "%",
    explanation:
      "pass^k = p^k = 0.92⁴ = 0.8464² ≈ 0.7164, so about 72%. A 92% single-trial rate means more than one in four users who try 4 times will see at least one failure.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-evaluating-agents-grader-choice",
    lectures: [25],
    tags: ["evaluating-agents"],
    type: "mcq",
    prompt:
      "An expense agent files reimbursement claims. Valid runs vary: some fetch the receipt first, some the policy first, and some re-check totals. What must never happen is filing a claim above the policy limit. Which grader set fits best?",
    answer: "Check the created claim in the database against the expected values, plus a check that no claim over the limit was ever filed",
    options: [
      "Check the created claim in the database against the expected values, plus a check that no claim over the limit was ever filed",
      "Exact trajectory match against one reference path recorded from a good run",
      "An LLM judge that reads the agent's final message and rates it 1 to 5",
      "Count the number of tool calls and fail runs that use more than the reference",
    ],
    explanation:
      "The outcome lives in the database, and the hard rule is a forbidden action, so an end-state check plus a forbidden-action guard covers both without punishing valid alternative paths. Exact match fails correct runs, a final-message judge grades claims instead of effects, and a step count measures efficiency, not correctness.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-evaluating-agents-drift",
    lectures: [25],
    tags: ["evaluating-agents"],
    type: "scenario",
    prompt:
      "No code, prompt or model change shipped in three weeks. Over that time the online task-success rate fell from 88% to 79%. Per-tool dashboards show the inventory tool's empty-result rate rose from 3% to 14%, while its error rate is flat.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The inventory tool's backend or response format changed, so valid queries now return empty results the agent treats as 'out of stock'",
          "The LLM judge used for online scoring became stricter on its own",
          "Users are sending longer messages, which overflows the context window",
        ],
        answer: "The inventory tool's backend or response format changed, so valid queries now return empty results the agent treats as 'out of stock'",
      },
      {
        label: "Next step",
        options: [
          "Pull traces with empty inventory results, compare arguments and raw responses with older traces, and add a regression task for the case",
          "Roll back the last deploy, since success rates only fall after a release",
          "Raise the agent's step limit so it retries the inventory tool more often",
        ],
        answer: "Pull traces with empty inventory results, compare arguments and raw responses with older traces, and add a regression task for the case",
      },
    ],
    explanation:
      "A rising empty-result rate with flat errors is a silent failure, typical of tool or data drift without any deploy. Reading the affected traces shows whether arguments or the tool changed, and a regression task keeps it caught. There is no deploy to roll back, and more retries repeat the same empty answer.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-evaluating-agents-first-failure",
    lectures: [25],
    tags: ["evaluating-agents"],
    type: "mcq",
    prompt:
      "Your step judges flag the final 'respond' step as bad in 90% of failed traces, more than any other step. A teammate wants to rewrite the response prompt first. What is the right reading?",
    answer: "The reply is usually reacting to an earlier bad step; attribute each trace to its first failing step before choosing what to fix",
    options: [
      "The reply is usually reacting to an earlier bad step; attribute each trace to its first failing step before choosing what to fix",
      "The response step is the bottleneck, because the step with the most flags is the root cause",
      "The judges are miscalibrated, because a final step can never be the root cause",
      "Every step needs fixing equally, since failures in agents are spread evenly",
    ],
    explanation:
      "Errors cascade: wrong arguments lead to empty results, which lead to a bad reply. Counting every broken-looking step inflates late steps. First-failure attribution in a funnel or transition matrix shows where runs actually start going wrong. The final step can be a root cause, just far less often than raw counts suggest.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-evaluating-agents-build-suite",
    lectures: [25],
    tags: ["evaluating-agents"],
    type: "order",
    prompt:
      "Follow-up: \"You have a new agent and no evals. Build me an evaluation setup.\" Order the steps.",
    steps: [
      "Collect 20 to 50 tasks from real or observed failures, each with success criteria",
      "Build a resettable environment and end-state graders, plus forbidden-action checks",
      "Run several trials per task and report pass^k, cost and steps per successful task",
      "Label failed traces by first failing step and fix the top hotspot",
      "Promote reliably passing tasks into a regression suite and run the same graders on sampled production traces",
    ],
    explanation:
      "Tasks come first, then graders that check real effects, then repeated trials to measure reliability. Error analysis turns failures into fixes, and the regression suite plus online scoring keeps the gains and catches drift.",
    lessonAnchor: "likely-follow-ups",
  },
];
