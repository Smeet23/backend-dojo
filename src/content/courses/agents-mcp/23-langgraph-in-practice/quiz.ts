import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-langgraph-in-practice-history-tokens",
    lectures: [23],
    tags: ["langgraph-in-practice"],
    type: "number",
    prompt:
      "A LangGraph chatbot uses a checkpointer and add_messages, so every turn sends the whole thread to the model. Each user message and each reply is about 150 tokens, and there is no system prompt. Turn t sends (2t − 1) messages. How many input tokens does the model read in total over the first 10 turns? Answer as a whole number of tokens.",
    answer: 15000,
    unit: "tokens",
    explanation:
      "Messages sent over 10 turns: 1 + 3 + 5 + … + 19 = 10² = 100. At 150 tokens each that is 15,000 input tokens. Total input grows with the square of the turn count, which is why trimming and summarizing exist.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-langgraph-in-practice-approval-placement",
    lectures: [23],
    tags: ["langgraph-in-practice"],
    type: "mcq",
    prompt:
      "Your agent has 12 tools. Only one, transfer_funds, needs human approval, and approvals can take hours. Which design fits best?",
    answer: "Call interrupt() inside transfer_funds before the transfer, with a Postgres checkpointer",
    options: [
      "Call interrupt() inside transfer_funds before the transfer, with a Postgres checkpointer",
      "Compile with interrupt_before=[\"tools\"] so every tool call waits for review",
      "Have the tool poll an approvals table in a loop until a reviewer answers",
      "Ask the model to confirm with the user in chat before calling transfer_funds",
    ],
    explanation:
      "An interrupt inside the one risky tool pauses only that action and persists the pause in the checkpointer. A static breakpoint on the tools node stops all 12 tools. Polling holds a worker for hours and dies on deploy, and a chat confirmation is a model behavior, not an enforced gate.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-langgraph-in-practice-double-audit",
    lectures: [23],
    tags: ["langgraph-in-practice"],
    type: "scenario",
    prompt:
      "Every approved refund produces two rows in the audit_log table, while rejected refunds produce one. The refund tool inserts the audit row, then calls interrupt(), then calls the payment API.",
    fields: [
      {
        label: "Cause",
        options: [
          "On resume the tool node re-runs from its first line, so the insert before interrupt() runs again",
          "The checkpointer saves state twice per super-step, which replays the insert",
          "add_messages appends the tool result twice when the run resumes",
        ],
        answer: "On resume the tool node re-runs from its first line, so the insert before interrupt() runs again",
      },
      {
        label: "Fix",
        options: [
          "Move the insert after interrupt(), or make it an upsert keyed by the thread and tool call id",
          "Wrap interrupt() in try/except so the insert is skipped on resume",
          "Switch from PostgresSaver to InMemorySaver so the replay is avoided",
        ],
        answer: "Move the insert after interrupt(), or make it an upsert keyed by the thread and tool call id",
      },
    ],
    explanation:
      "Resuming re-executes the node from the start, and interrupt() returns the resume value the second time. Code before it must be idempotent. A bare try/except swallows the pause exception, and an in-memory checkpointer only loses durability.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-langgraph-in-practice-reducer-mechanics",
    lectures: [23],
    tags: ["langgraph-in-practice"],
    type: "mcq",
    prompt:
      "Three grader nodes run in the same super-step and each returns {\"scores\": [n]}. The state declares scores: list[int] with no reducer. What happens?",
    answer: "LangGraph raises InvalidUpdateError because it receives several values for one key in a single step with no rule to combine them",
    options: [
      "LangGraph raises InvalidUpdateError because it receives several values for one key in a single step with no rule to combine them",
      "The last grader to finish wins and its single score overwrites the others",
      "LangGraph appends all three lists, because list-typed keys append by default",
      "The graders run one after another instead, so each overwrites the previous score",
    ],
    explanation:
      "Without a reducer a key holds one value, and parallel writes in one super-step conflict, so LangGraph raises InvalidUpdateError. List types do not append by default. Annotated[list[int], operator.add] tells it to concatenate the updates.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-langgraph-in-practice-resume-order",
    lectures: [23],
    tags: ["langgraph-in-practice"],
    type: "order",
    prompt:
      "Follow-up: \"Walk me through a refund approval that pauses overnight across a deploy.\" Order the events.",
    steps: [
      "The tool node calls interrupt() and the checkpointer saves the paused thread in Postgres",
      "invoke returns with __interrupt__ and the API stores the thread_id with the pending approval",
      "The service redeploys while no process holds the paused run",
      "The reviewer approves and a pod calls invoke(Command(resume=\"approve\"), config) for that thread_id",
      "The tool node re-runs from its first line, interrupt() returns \"approve\", and the refund is issued with an idempotency key",
    ],
    explanation:
      "The pause is a saved checkpoint, not a waiting process, so a deploy in between is harmless. Resuming the same thread re-runs the node, and the side effect after the interrupt runs once thanks to the idempotency key.",
    lessonAnchor: "likely-follow-ups",
  },
];
