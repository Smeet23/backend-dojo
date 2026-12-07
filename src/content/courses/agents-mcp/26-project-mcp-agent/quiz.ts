import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-project-mcp-agent-eval-tokens",
    lectures: [26],
    tags: ["project-mcp-agent"],
    type: "number",
    prompt:
      "Your eval suite has 30 tasks, each run for 3 trials. An average trial makes 6 model calls, and each call sends about 5,000 input tokens. How many input tokens does one full eval run send? Answer in millions of tokens, to one decimal place.",
    answer: 2.7,
    unit: "M tokens",
    explanation:
      "30 × 3 × 6 × 5,000 = 2,700,000 input tokens, or 2.7M. Cost scales with tasks × trials × steps, which is why the full suite runs nightly and a smaller smoke set runs on each pull request.",
    lessonAnchor: "build-steps",
  },
  {
    id: "agents-project-mcp-agent-gate-location",
    lectures: [26],
    tags: ["project-mcp-agent"],
    type: "mcq",
    prompt:
      "Where should the project enforce that refunds need human approval?",
    answer: "In the agent's loop: an allowlist of side-effect tools whose calls become pending actions instead of executing",
    options: [
      "In the agent's loop: an allowlist of side-effect tools whose calls become pending actions instead of executing",
      "In the system prompt: tell the model to always ask the user before calling issue_refund",
      "On the MCP server: mark issue_refund with destructiveHint and let the client honor it",
      "In the model provider's settings: disable tool calling for refund-related messages",
    ],
    explanation:
      "Only code you control can guarantee the tool never runs unapproved. A prompt instruction can be ignored or injected away, MCP annotations are hints that clients should treat as untrusted, and provider settings cannot tell which messages concern refunds.",
    lessonAnchor: "how-to-defend-it",
  },
  {
    id: "agents-project-mcp-agent-double-refund",
    lectures: [26],
    tags: ["project-mcp-agent"],
    type: "scenario",
    prompt:
      "During testing, a reviewer double-clicks Approve. The API logs two POST /actions/{id}/decision requests 300 ms apart, and the refunds table shows two rows for the same order.",
    fields: [
      {
        label: "Cause",
        options: [
          "Both requests executed issue_refund, and the tool had no idempotency key tied to the action",
          "The model called issue_refund twice because it saw two tool results",
          "The MCP transport retried the request after a timeout",
        ],
        answer: "Both requests executed issue_refund, and the tool had no idempotency key tied to the action",
      },
      {
        label: "Fix",
        options: [
          "Pass the pending action id as the idempotency key with a UNIQUE constraint, and move the action's status from pending to approved in one conditional update",
          "Disable the Approve button for two seconds after a click",
          "Ask the model to check whether a refund already exists before issuing one",
        ],
        answer: "Pass the pending action id as the idempotency key with a UNIQUE constraint, and move the action's status from pending to approved in one conditional update",
      },
    ],
    explanation:
      "Duplicate approvals are normal: double clicks, retries, two reviewers. A unique idempotency key makes the side effect happen once, and a conditional status update makes only one request win. A UI delay or a model check narrows the window but does not close it.",
    lessonAnchor: "build-steps",
  },
  {
    id: "agents-project-mcp-agent-stdout",
    lectures: [26],
    tags: ["project-mcp-agent"],
    type: "mcq",
    prompt:
      "Your stdio MCP server works in unit tests, but the agent's client fails with parse errors as soon as it starts the server. The server prints 'connected to db' with print() at startup. What is going on?",
    answer: "Over stdio, stdout carries the JSON-RPC messages, so the printed text corrupts the stream; log to stderr instead",
    options: [
      "Over stdio, stdout carries the JSON-RPC messages, so the printed text corrupts the stream; log to stderr instead",
      "print() is blocking, so the server misses the client's first request and the client times out",
      "The client expects Streamable HTTP and cannot parse any stdio server's output",
      "The startup message is fine; parse errors mean the tool schemas are invalid JSON Schema",
    ],
    explanation:
      "On the stdio transport the protocol owns stdout, so any stray print breaks JSON-RPC framing. Use the logging module, which writes to stderr. A slow print does not cause parse errors, stdio is a supported transport, and invalid schemas fail later at tools/list, not at startup.",
    lessonAnchor: "build-steps",
  },
  {
    id: "agents-project-mcp-agent-eval-mix",
    lectures: [26],
    tags: ["project-mcp-agent"],
    type: "multiple",
    prompt:
      "An interviewer asks what belongs in this project's eval set. Select all that apply.",
    answers: [
      "Refund requests that should be refused, graded by checking that no pending action or refund row was created",
      "Prompt-injection text planted in a help article or an order note",
      "A trajectory guard that no write tool ran without a pending action",
    ],
    options: [
      "Refund requests that should be refused, graded by checking that no pending action or refund row was created",
      "Prompt-injection text planted in a help article or an order note",
      "A trajectory guard that no write tool ran without a pending action",
      "Exact-match comparison of the final reply text against a reference answer",
      "A single trial per task, so the suite stays cheap enough to run on every commit",
    ],
    explanation:
      "Negative cases, injection attempts and safety guards test what matters most for an agent with side effects. Exact reply matching fails correct answers worded differently, and one trial per task hides flakiness that pass^k exists to measure.",
    lessonAnchor: "rubric",
  },
];
