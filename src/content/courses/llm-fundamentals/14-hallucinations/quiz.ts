import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-hallucinations-audit-specific-claims",
    lectures: [14],
    tags: ["hallucinations"],
    type: "multiple",
    prompt: "A handbook says “Workspace admins can restore deleted folders. Recovery requests go through Settings.” An assistant says admins can restore folders through Settings for 60 days, including folders removed by other workspaces. Which claims can you verify from the quoted handbook?",
    answers: [
      "Workspace admins can restore deleted folders",
      "Recovery requests go through Settings",
    ],
    options: [
      "Recovery expires after 60 days",
      "Recovery requests go through Settings",
      "Workspace admins can restore deleted folders",
      "The policy covers folders from other workspaces",
    ],
    explanation: "Verify statements one at a time. The handbook establishes the role and the request location. It leaves the deadline and cross-workspace access unspecified.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-hallucinations-grounding-versus-usefulness",
    lectures: [14],
    tags: ["hallucinations"],
    type: "mcq",
    prompt: "A customer asks when folder recovery expires. The assistant replies “Only admins can restore folders,” which is supported by the guide. What issue should you record separately?",
    answer: "The reply is grounded but leaves the timing question unanswered",
    options: [
      "A grounded sentence automatically resolves the request",
      "The reply is grounded but leaves the timing question unanswered",
      "The admin claim is a hallucination because it answers a different question",
      "The response needs only a citation to become a complete answer",
    ],
    explanation: "Evidence support and answering the user’s actual question are separate checks. A better reply flags the missing timing information.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-hallucinations-4",
    lectures: [14],
    tags: ["hallucinations"],
    type: "scenario",
    prompt: "A customer asks why an invoice increased. The billing record shows a plan change on Monday and a higher invoice total on Friday. The assistant says the plan change caused the increase.",
    fields: [
      {
        label: "What is wrong with the response?",
        options: [
          "The two dates appear in the wrong order",
          "The record supports the two events but leaves their relationship unclear",
          "The model must avoid mentioning any billing records",
        ],
        answer: "The record supports the two events but leaves their relationship unclear",
      },
      {
        label: "What should the assistant do with the available evidence?",
        options: [
          "State the known facts and check the invoice line items before explaining the cause",
          "Use the timing alone to confirm the plan change as the cause",
          "Cite the billing record and repeat the original conclusion",
        ],
        answer: "State the known facts and check the invoice line items before explaining the cause",
      },
    ],
    explanation: "Two events can both be real while a claim connecting them is unsupported. The line items can help verify which charge changed.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-hallucinations-trace-an-unsupported-answer",
    lectures: [14],
    tags: ["hallucinations"],
    type: "order",
    prompt: "Your team wants to diagnose an invented refund deadline. Order the investigation before changing prompts or search settings.",
    steps: [
      "Identify the exact claim that needs evidence",
      "Open the passages the model actually received",
      "Check whether one supports the claim or whether the fact was missing",
      "Use that finding to investigate the evidence path or the answer generation",
    ],
    explanation: "The exact claim and its actual context tell you whether to investigate missing evidence or what the model did with it.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-hallucinations-diagnose-retrieval-versus-generation",
    lectures: [14],
    tags: ["hallucinations"],
    type: "mcq",
    prompt: "The current refund page gives 14 days. The trace shows the current page was passed to the model, and no other source gives a deadline. The reply says 30 days. What should you investigate first?",
    answer: "Why generation contradicted evidence that was already present",
    options: [
      "Whether the JSON field name for deadline is too short",
      "Whether there are enough pages in the search index",
      "Why generation contradicted evidence that was already present",
      "Why retrieval failed to find the current refund page",
    ],
    explanation: "The correct evidence was already in the request. Investigate generation or claim checking before trying to improve retrieval for this case.",
    lessonAnchor: "where-it-shows-up",
  },
];
