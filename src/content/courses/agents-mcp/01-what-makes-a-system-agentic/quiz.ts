import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-what-makes-a-system-agentic-compounding",
    lectures: [1],
    tags: ["what-makes-a-system-agentic"],
    type: "number",
    prompt:
      "An agent completes a task in 8 dependent steps, and each step succeeds independently with probability 0.97. Using P(success) ≈ p^k, what percentage of runs succeed end to end? Round to the nearest whole percent.",
    answer: 78,
    unit: "%",
    explanation:
      "0.97^2 = 0.9409, 0.97^4 ≈ 0.8853, 0.97^8 ≈ 0.7837, so about 78%. A 3-step workflow at 99% per step succeeds about 97% of the time, which is why fixed steps belong in code.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-what-makes-a-system-agentic-invoice-choice",
    lectures: [1],
    tags: ["what-makes-a-system-agentic"],
    type: "mcq",
    prompt:
      "You must process 50,000 vendor invoices a month. Every invoice needs the same steps: extract fields, check totals, match a purchase order, post to the ERP. Mistakes cost money, and finance wants every step auditable. Which design fits best?",
    answer: "A workflow: fixed code calls the LLM for extraction and matching, with programmatic gates and human review on failures",
    options: [
      "A workflow: fixed code calls the LLM for extraction and matching, with programmatic gates and human review on failures",
      "A single agent with ERP, OCR and email tools that decides which steps each invoice needs",
      "A multi-agent system with one agent per step coordinating through a supervisor",
      "One LLM call that reads the invoice and writes the ERP entry directly as structured output",
    ],
    explanation:
      "The steps are known in advance, volume is high and errors are costly, so fixed code paths give predictability, per-step tests and an audit trail. An agent could skip validation and costs more per task. A single call can't run the PO lookup or the totals gate.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-what-makes-a-system-agentic-same-path",
    lectures: [1],
    tags: ["what-makes-a-system-agentic"],
    type: "scenario",
    prompt:
      "A support 'agent' has 12 tools. Traces show that 94% of runs call the same four tools in the same order: lookup_customer, get_order, check_policy, draft_reply. p95 latency is 14 seconds and tokens per ticket are 3x the team's estimate. Some runs skip check_policy and promise refunds the policy doesn't allow.",
    fields: [
      {
        label: "Most likely root cause",
        options: [
          "A fixed-path task was built as a model-directed agent, so the model re-decides known steps and sometimes skips one",
          "The model's context window is too small to hold 12 tool definitions",
          "The temperature is too low, so the model is stuck repeating the same tool order",
        ],
        answer: "A fixed-path task was built as a model-directed agent, so the model re-decides known steps and sometimes skips one",
      },
      {
        label: "Best next step",
        options: [
          "Move the common four-step path into workflow code with check_policy mandatory, and keep the agent for the rare tickets that don't fit",
          "Add 'ALWAYS call check_policy' in capital letters to the system prompt and keep the agent",
          "Switch to a larger model so it reliably remembers to call every tool",
        ],
        answer: "Move the common four-step path into workflow code with check_policy mandatory, and keep the agent for the rare tickets that don't fit",
      },
    ],
    explanation:
      "When traces show one dominant path, the steps are known in advance and belong in code, which removes skipped checks and cuts latency and tokens. Prompt emphasis and bigger models make skips rarer but cannot guarantee a mandatory step.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-what-makes-a-system-agentic-defining-test",
    lectures: [1],
    tags: ["what-makes-a-system-agentic"],
    type: "mcq",
    prompt:
      "In the workflows-vs-agents vocabulary, which property makes a system an agent rather than a workflow?",
    answer: "The model decides which tool to call next and when to stop, based on what it observes",
    options: [
      "The model decides which tool to call next and when to stop, based on what it observes",
      "The system calls at least one tool or API during a request",
      "The system retrieves documents from a vector store before answering",
      "The system chains several LLM calls, each using the previous call's output",
    ],
    explanation:
      "Tool calls, retrieval and chained calls can all sit inside predefined code paths, which makes them workflows built from augmented LLMs. An agent is defined by the model directing its own process and tool use in a loop.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "agents-what-makes-a-system-agentic-when-agent",
    lectures: [1],
    tags: ["what-makes-a-system-agentic"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"Which of these signals justify building an agent instead of a workflow?\" Select all that apply.",
    answers: [
      "The steps needed depend on what is discovered along the way and can't be listed in advance",
      "Each completed task is valuable enough to justify several times the tokens of a single call",
      "Mistakes can be caught and recovered from, for example by tests, review or rollback",
    ],
    options: [
      "The steps needed depend on what is discovered along the way and can't be listed in advance",
      "Each completed task is valuable enough to justify several times the tokens of a single call",
      "Mistakes can be caught and recovered from, for example by tests, review or rollback",
      "The task runs at very high volume with a tight per-request latency budget",
      "The task always needs the same three tools in the same order",
    ],
    explanation:
      "Agents pay off for open-ended, valuable tasks where errors are recoverable. High volume with tight latency favours fixed workflows, and a constant tool order is the definition of a workflow.",
    lessonAnchor: "under-the-hood",
  },
];
