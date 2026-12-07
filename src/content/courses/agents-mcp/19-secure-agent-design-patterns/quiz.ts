import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-secure-design-token-window",
    lectures: [19],
    tags: ["secure-agent-design-patterns"],
    type: "number",
    prompt:
      "Today your agent uses a static API key rotated every 90 days. You switch to per-task tokens that expire after 15 minutes. By what factor does the maximum time a single leaked credential stays valid shrink? Use 90 days = 90 × 24 × 60 minutes. Whole number.",
    answer: 8640,
    unit: "×",
    explanation:
      "90 × 24 × 60 = 129,600 minutes; 129,600 / 15 = 8,640. Short lifetimes shrink the window, while narrow scope limits what the token can do inside it.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-secure-design-pattern-choice",
    lectures: [19],
    tags: ["secure-agent-design-patterns"],
    type: "mcq",
    prompt:
      "An agent must scan 500 inbound vendor PDFs a day and flag which ones are invoices over ₹1 lakh for the finance queue. PDFs come from strangers. Which pattern fits best?",
    answer:
      "LLM Map-Reduce: an isolated, tool-less call per PDF returns a typed result such as an amount and a boolean, and plain code builds the queue",
    options: [
      "LLM Map-Reduce: an isolated, tool-less call per PDF returns a typed result such as an amount and a boolean, and plain code builds the queue",
      "A single ReAct agent that reads all PDFs and calls add_to_queue as it goes",
      "Plan-then-execute where the planner first reads a sample of PDFs to decide the steps",
      "A ReAct agent with an injection classifier on each PDF before it is read",
    ],
    explanation:
      "Per-item isolation with typed outputs means an injected PDF can at worst mislabel itself. A shared ReAct context lets one PDF steer actions on others, and a planner that reads PDFs has already ingested untrusted input.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-secure-design-frozen-plan-leak",
    lectures: [19],
    tags: ["secure-agent-design-patterns"],
    type: "scenario",
    prompt:
      "You shipped plan-then-execute: the plan is built from the user request only, hashed, and the executor rejects unplanned steps. A red-team still exfiltrates data. The trace shows the planned steps get_latest_email → summarize → send_email(to=$EMAIL.reply_to, body=$SUMMARY), and the attacker's email set its Reply-To header to their address.",
    fields: [
      {
        label: "Why did the frozen plan not stop it?",
        options: [
          "The plan protects control flow, but an argument still came from untrusted data, so the attacker chose the recipient",
          "The executor's hash check is broken and accepted a modified plan",
          "The summarize step called send_email itself",
        ],
        answer:
          "The plan protects control flow, but an argument still came from untrusted data, so the attacker chose the recipient",
      },
      {
        label: "Best fix",
        options: [
          "Add an argument provenance policy: recipients must come from the user query or an allowlist, never from email data",
          "Re-plan after reading the email so the planner can notice the suspicious header",
          "Ask the summarize model to warn if the email looks malicious",
        ],
        answer:
          "Add an argument provenance policy: recipients must come from the user query or an allowlist, never from email data",
      },
    ],
    explanation:
      "A frozen plan fixes which tools run, not where their arguments came from. Provenance rules, as in CaMeL-style capabilities, close the data-flow hole; re-planning on untrusted data reopens the control-flow hole.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-secure-design-dual-llm",
    lectures: [19],
    tags: ["secure-agent-design-patterns"],
    type: "mcq",
    prompt: "In the dual-LLM pattern, what makes the design resist prompt injection?",
    answer:
      "The privileged model with tools never sees untrusted text; it handles symbolic variables that code fills with the quarantined model's outputs",
    options: [
      "The privileged model with tools never sees untrusted text; it handles symbolic variables that code fills with the quarantined model's outputs",
      "The quarantined model is fine-tuned to detect injections, so it filters attacks before the privileged model reads the content",
      "Both models must agree before any tool call, so an attacker has to fool two models",
      "The quarantined model summarizes untrusted content, and the privileged model plans from the safe summary",
    ],
    explanation:
      "Isolation, not detection or voting, is the guarantee: injected text never reaches the model that chooses actions. Feeding a summary of untrusted text to the planner passes the injection along.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-secure-design-sandbox-order",
    lectures: [19],
    tags: ["secure-agent-design-patterns"],
    type: "order",
    prompt:
      "An interviewer asks you to trace one tool call through your secure agent, from the user's request to the stored result. Put the steps in order.",
    steps: [
      "Privileged planner turns the user's request into a frozen, hashed plan before reading any untrusted data",
      "Executor takes the next step from the plan and resolves its variables to labeled values",
      "Policy check verifies the call's arguments against their provenance labels and denies untrusted recipients",
      "Token broker mints a token for the agent's own identity, scoped to this call and valid for minutes",
      "Tool runs in a sandbox with egress denied, and its output is labeled with its untrusted source",
    ],
    explanation:
      "Control flow is fixed before untrusted data arrives. Each call's arguments are checked before any credential exists for it, the token is minted narrow and short, and outputs get provenance labels so later policies can use them.",
    lessonAnchor: "under-the-hood",
  },
];
