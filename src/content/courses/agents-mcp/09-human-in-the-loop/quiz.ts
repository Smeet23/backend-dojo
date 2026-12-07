import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-human-in-the-loop-reviewer-count",
    lectures: [9],
    tags: ["human-in-the-loop"],
    type: "number",
    prompt:
      "A back-office agent takes 60,000 actions a day. 5% of them are gated for approval, and each review takes 36 seconds on average. Each reviewer spends 5 hours a day on reviews. How many reviewers do you need? Whole number.",
    answer: 6,
    unit: "reviewers",
    explanation:
      "Gated actions: 60,000 × 0.05 = 3,000. Review time: 3,000 × 36 s = 108,000 s = 30 hours. 30 ÷ 5 = 6 reviewers. Halving the gate rate halves the headcount, which is why gates are risk-tiered.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-human-in-the-loop-gate-policy",
    lectures: [9],
    tags: ["human-in-the-loop"],
    type: "mcq",
    prompt:
      "A support agent has tools: search_orders, get_tracking, draft_reply, send_reply, issue_refund. Today every tool call needs approval, reviewers approve 99.5% of requests in under 3 seconds, and a wrong refund recently slipped through. What change do you propose?",
    answer:
      "Let read-only tools and drafts run freely, gate send_reply and issue_refund, and show raw arguments with order facts on the card",
    options: [
      "Let read-only tools and drafts run freely, gate send_reply and issue_refund, and show raw arguments with order facts on the card",
      "Keep gating every tool and add a second reviewer to every approval",
      "Remove all gates and rely on a post-hoc weekly audit of refunds",
      "Gate only issue_refund, and show reviewers the agent's one-line summary to speed them up",
    ],
    explanation:
      "Sub-3-second approvals at 99.5% mean reviewers are rubber-stamping because too much is gated. Gate only external or irreversible actions, and make the card decision-ready with raw arguments and trusted facts. Two reviewers per call doubles the fatigue, audits act after the money is gone, and a model summary is the weak card that let the bad refund through.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-human-in-the-loop-args-changed",
    lectures: [9],
    tags: ["human-in-the-loop"],
    type: "scenario",
    prompt:
      "Audit logs show a reviewer approved transfer(amount=5000, to='ACC-1001'), but the executed call was transfer(amount=5000, to='ACC-7782'). The run had paused for approval and was resumed with {\"action\": \"approve\"}. After resume, the model generated a fresh tool call.",
    fields: [
      {
        label: "Cause",
        options: [
          "The approval was not bound to specific arguments, so the regenerated call ran with different ones",
          "The checkpointer stored the wrong thread, so another user's run was resumed",
          "The reviewer UI cached an old card from a previous run",
        ],
        answer: "The approval was not bound to specific arguments, so the regenerated call ran with different ones",
      },
      {
        label: "Fix",
        options: [
          "Execute the exact approved arguments and refuse if their hash differs from the one approved",
          "Ask the model to confirm the arguments again before executing",
          "Lower the temperature so the regenerated call matches the original",
        ],
        answer: "Execute the exact approved arguments and refuse if their hash differs from the one approved",
      },
    ],
    explanation:
      "Approval must apply to a specific action. Binding it to an argument hash and executing exactly those arguments closes the gap. Asking the model again or lowering temperature still lets model output decide what runs.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-human-in-the-loop-raw-action",
    lectures: [9],
    tags: ["human-in-the-loop"],
    type: "mcq",
    prompt: "Why should an approval card show the raw tool call and a code-rendered preview rather than the agent's explanation of what it will do?",
    answer:
      "The explanation is model output, so a confused or prompt-injected model can describe one action while requesting another",
    options: [
      "The explanation is model output, so a confused or prompt-injected model can describe one action while requesting another",
      "Raw JSON is faster for reviewers to read than natural language",
      "Explanations cost extra output tokens, so dropping them reduces cost",
      "The model cannot produce explanations while a run is interrupted",
    ],
    explanation:
      "The point of the gate is to check what will execute, and only the actual arguments and their rendered effect show that. Readability and token cost are secondary, and the agent can explain itself before the interrupt; the explanation just cannot be trusted as the record.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-human-in-the-loop-web-flow",
    lectures: [9],
    tags: ["human-in-the-loop"],
    type: "order",
    prompt: "Order the steps of an approval in a web app where the reviewer may answer hours later from a different server.",
    steps: [
      "The gated tool calls interrupt and the run's state is checkpointed under its thread ID",
      "The API returns awaiting_approval with the raw action, and the UI renders the card",
      "The reviewer approves, edits or rejects, and the decision is posted with the thread and interrupt IDs",
      "A worker resumes the same thread with the decision; the tool re-runs from its first line and executes the approved arguments",
      "The decision, reviewer and arguments hash are written to the audit log",
    ],
    explanation:
      "The interrupt must persist state before anything is returned, so any worker can resume later. The resume re-runs the tool from the top and gets the decision from interrupt. The audit record is written after the decision so it is not duplicated by code that re-runs.",
    lessonAnchor: "under-the-hood",
  },
];
