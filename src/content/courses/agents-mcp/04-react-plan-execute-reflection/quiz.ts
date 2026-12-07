import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-react-plan-execute-reflection-token-ratio",
    lectures: [4],
    tags: ["react-plan-execute-reflection"],
    type: "number",
    prompt:
      "A task needs 6 independent tool lookups. ReAct makes 7 model calls (one per lookup plus the answer); each call re-sends a 3,000-token prefix plus 400 tokens per completed step, so total input ≈ n·P + s·n(n − 1)/2. A plan-and-execute version makes 2 calls: a planner that reads the 3,000-token prefix, and a solver that reads the prefix plus all 6 results at 400 tokens each. How many times more input tokens does ReAct use? Give the exact value to one decimal place.",
    answer: 3.5,
    unit: "x",
    explanation:
      "ReAct: 7 × 3,000 + 400 × 7 × 6 / 2 = 21,000 + 8,400 = 29,400. Plan-and-execute: 3,000 + (3,000 + 2,400) = 8,400. 29,400 / 8,400 = 3.5. The lookups can also run in parallel, so latency falls further.",
    lessonAnchor: "example",
  },
  {
    id: "agents-react-plan-execute-reflection-choose-strategy",
    lectures: [4],
    tags: ["react-plan-execute-reflection"],
    type: "mcq",
    prompt:
      "You are building an on-call assistant that investigates production incidents. What to check next depends heavily on what the last log query or metric showed, and the investigation path differs for almost every incident. Latency of a minute or two is acceptable. Which strategy fits best?",
    answer: "ReAct with a step limit, so each next query is chosen after reading the previous observation",
    options: [
      "ReAct with a step limit, so each next query is chosen after reading the previous observation",
      "ReWOO: plan all queries up front with placeholders, run them without the model, then solve once",
      "Plan-and-execute with a fixed 10-step runbook plan and no replanning",
      "Self-Refine on the first hypothesis until the model is confident",
    ],
    explanation:
      "Debugging is exploratory, so adapting after every observation is worth the extra model calls. A plan written up front would be wrong after the first surprising log line, and self-critique without new evidence cannot find the cause.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-react-plan-execute-reflection-stale-plan",
    lectures: [4],
    tags: ["react-plan-execute-reflection"],
    type: "scenario",
    prompt:
      "A plan-and-execute travel agent plans: 1) find the hotel near the venue, 2) check availability for the dates, 3) book, 4) email confirmation. Step 1's tool returned an error: venue address not found. The trace shows steps 2 to 4 still ran, using an empty hotel id, and the final answer confidently says the booking is done.",
    fields: [
      {
        label: "Cause",
        options: [
          "No replan trigger: the executor ran later steps without checking that step 1 succeeded",
          "The planner used too few steps for a travel booking",
          "ReAct would have produced the same error because it also plans up front",
        ],
        answer: "No replan trigger: the executor ran later steps without checking that step 1 succeeded",
      },
      {
        label: "Fix",
        options: [
          "Validate each step's result and replan, or stop and ask, when a step fails or a dependency is missing",
          "Add a reflection step at the end asking the model whether the booking looks right",
          "Switch the planner to a larger model so its plans never fail",
        ],
        answer: "Validate each step's result and replan, or stop and ask, when a step fails or a dependency is missing",
      },
    ],
    explanation:
      "Plan-and-execute must check results and trigger replanning on failure, or it executes a plan whose premise is broken. A final self-review lacks the evidence and comes too late for side effects, and no planner is good enough to skip result checks.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-react-plan-execute-reflection-when-reflection",
    lectures: [4],
    tags: ["react-plan-execute-reflection"],
    type: "mcq",
    prompt:
      "Which statement about reflection (self-critique and retry) in agents is best supported by the research?",
    answer: "It helps most when the critique uses an external signal such as failing tests or a validator; pure self-correction of reasoning often doesn't help",
    options: [
      "It helps most when the critique uses an external signal such as failing tests or a validator; pure self-correction of reasoning often doesn't help",
      "Asking the model \"are you sure?\" reliably fixes hallucinated facts because it re-reads its answer",
      "Reflection works by updating the model's weights after each failed attempt",
      "Reflection always improves accuracy, so it should be added to every agent step",
    ],
    explanation:
      "Reflexion's gains came with test execution as feedback, and Huang et al. found LLMs struggle to self-correct reasoning without external feedback, sometimes getting worse. Reflexion stores verbal lessons in memory rather than updating weights, and blanket reflection adds cost with uncertain gains.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-react-plan-execute-reflection-hardening",
    lectures: [4],
    tags: ["react-plan-execute-reflection"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"You've moved a ReAct agent to plan-and-execute to cut cost. What do you add so it stays robust?\" Select all that apply.",
    answers: [
      "Generate the plan as structured output and validate its length and tool names in code",
      "Run independent steps in parallel and check each step's result",
      "Replan with the completed steps as context when a step fails, with a cap on replans",
      "Verify the final answer against an external check such as a schema, test or source citation",
    ],
    options: [
      "Generate the plan as structured output and validate its length and tool names in code",
      "Run independent steps in parallel and check each step's result",
      "Replan with the completed steps as context when a step fails, with a cap on replans",
      "Verify the final answer against an external check such as a schema, test or source citation",
      "Replan after every single step so the agent always adapts",
      "Remove the step limit, since the plan already bounds the work",
    ],
    explanation:
      "A validated plan, per-step checks, capped replanning and an external final check keep plan-and-execute cheap and correct. Replanning after every step turns it back into an expensive ReAct, and plans can grow through replanning, so limits still matter.",
    lessonAnchor: "likely-follow-ups",
  },
];
