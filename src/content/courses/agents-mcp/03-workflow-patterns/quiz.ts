import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-workflow-patterns-orchestrator-latency",
    lectures: [3],
    tags: ["workflow-patterns"],
    type: "number",
    prompt:
      "An orchestrator call takes 2.0 s and produces four subtasks. The four workers run in parallel and take 3.0 s, 4.5 s, 2.5 s and 3.5 s. A synthesis call then takes 2.0 s. What is the end-to-end latency in seconds? Give the exact value to one decimal place.",
    answer: 8.5,
    unit: "s",
    explanation:
      "Latency = t_plan + max(t_worker) + t_synth = 2.0 + 4.5 + 2.0 = 8.5 s. Running the workers one after another would take 2.0 + 13.5 + 2.0 = 17.5 s. Token cost is the same either way.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-workflow-patterns-pick-pattern",
    lectures: [3],
    tags: ["workflow-patterns"],
    type: "mcq",
    prompt:
      "Your support inbox receives billing, bug-report and sales emails. Each category needs different instructions and tools, and about 60% of emails are simple billing questions that a small model handles well. You want lower cost without hurting quality on hard emails. Which pattern fits best?",
    answer: "Routing: classify each email, then send it to a category-specific prompt, with simple billing questions on the smaller model",
    options: [
      "Routing: classify each email, then send it to a category-specific prompt, with simple billing questions on the smaller model",
      "Prompt chaining: run every email through billing, then bug, then sales prompts in sequence",
      "Parallelization with voting: run every email through five large-model calls and take the majority reply",
      "Evaluator-optimizer: draft every reply with the large model and refine it until a judge approves",
    ],
    explanation:
      "Distinct categories that are better handled separately is the definition of routing, and routing by difficulty is a direct cost lever. Chaining runs needless steps, voting multiplies cost, and a refinement loop adds calls to every email, including the easy ones.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-workflow-patterns-never-converges",
    lectures: [3],
    tags: ["workflow-patterns"],
    type: "scenario",
    prompt:
      "An evaluator-optimizer loop polishes refund-denial emails with a cap of 5 rounds. Dashboards show 92% of runs hit the cap. The feedback history for a typical run reads: round 1 \"too long\", round 2 \"too thin, add the policy reason\", round 3 \"too long\", round 4 \"too thin\". The reviser prompt receives only the latest feedback and the current draft.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The reviser sees only the latest note, so it undoes the previous fix and the loop oscillates",
          "The cap of 5 rounds is too low for the model to converge",
          "The evaluator runs at temperature 0, so it repeats the same feedback",
        ],
        answer: "The reviser sees only the latest note, so it undoes the previous fix and the loop oscillates",
      },
      {
        label: "Best next step",
        options: [
          "Pass a short feedback history and the original facts to the reviser, and make the rubric give one concrete fix with explicit length bounds",
          "Raise the cap to 20 rounds so more runs reach approval",
          "Have the reviser also act as the evaluator so it understands its own feedback",
        ],
        answer: "Pass a short feedback history and the original facts to the reviser, and make the rubric give one concrete fix with explicit length bounds",
      },
    ],
    explanation:
      "Alternating feedback means each revision fixes one note and breaks the last. Feedback history and checkable bounds let the loop converge. A higher cap just pays for more oscillation, and self-judging tends to approve its own style.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-workflow-patterns-parallel-vs-orchestrator",
    lectures: [3],
    tags: ["workflow-patterns"],
    type: "mcq",
    prompt:
      "Both parallelization (sectioning) and orchestrator-workers run several LLM calls at the same time. What actually distinguishes them?",
    answer: "In orchestrator-workers an LLM decides the number and content of subtasks at run time; in parallelization the branches are fixed in code",
    options: [
      "In orchestrator-workers an LLM decides the number and content of subtasks at run time; in parallelization the branches are fixed in code",
      "Orchestrator-workers is cheaper because the workers share one context window",
      "Parallelization runs calls concurrently, while orchestrator-workers runs its workers one after another",
      "Orchestrator-workers requires a multi-agent framework, while parallelization can use the raw API",
    ],
    explanation:
      "The defining difference is who decides the subtasks: code in parallelization, a model in orchestrator-workers. Workers usually run concurrently and each has its own context, so neither pattern is inherently cheaper, and both are a few lines on the raw API.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "agents-workflow-patterns-compose",
    lectures: [3],
    tags: ["workflow-patterns"],
    type: "order",
    prompt:
      "An interviewer asks you to design an incoming-email responder that composes patterns: classify the email, answer it with a policy check running alongside, and polish only the high-risk replies. Put the request path in order.",
    steps: [
      "Route: classify the email into a category with structured output, with an 'other' default",
      "Run the category's answer prompt and a policy-screening call in parallel",
      "Gate in code: block or escalate if the policy screen flags the request",
      "For high-risk categories, run an evaluator-optimizer pass capped at 2 rounds",
      "Send the reply, or queue it for human review if the cap was hit without approval",
    ],
    explanation:
      "Routing comes first because it decides which prompts and checks apply. The guardrail runs beside the answer to save latency, a code gate acts on its verdict, and the costly refinement loop runs only where risk justifies it, with a cap and an escalation path.",
    lessonAnchor: "likely-follow-ups",
  },
];
