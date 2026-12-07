import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-how-coding-agents-work-resent-context",
    lectures: [24],
    tags: ["how-coding-agents-work"],
    type: "number",
    prompt:
      "A coding agent's fixed prefix (system prompt, tool schemas and AGENTS.md) is 12,000 tokens. Each turn adds 2,500 new tokens of tool calls and results, and every turn re-sends the whole context, so turn t sends 12,000 + 2,500 × (t − 1) tokens. How many input tokens does a 20-turn session send in total? Answer in thousands of tokens, as a whole number.",
    answer: 715,
    unit: "thousand tokens",
    explanation:
      "Prefix: 20 × 12,000 = 240,000. Growth: 2,500 × (0 + 1 + … + 19) = 2,500 × 190 = 475,000. Total 715,000 tokens, or 715 thousand. The fixed prefix is re-sent every turn, which is why it is prompt-cached.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-how-coding-agents-work-ci-mode",
    lectures: [24],
    tags: ["how-coding-agents-work"],
    type: "mcq",
    prompt:
      "You want a coding agent to fix lint errors overnight in CI with nobody watching. The runner is a disposable container with no production secrets. Which setup fits best?",
    answer: "Run with permissions bypassed inside the container, egress limited to the package registry, turn and budget caps, and output as a pull request",
    options: [
      "Run with permissions bypassed inside the container, egress limited to the package registry, turn and budget caps, and output as a pull request",
      "Run in the default ask-every-time mode so each risky command is reviewed",
      "Run on a developer laptop in auto-accept mode so the agent can use local credentials",
      "Run with full network access but forbid the Bash tool so nothing can escape",
    ],
    explanation:
      "Unattended runs cannot answer prompts, so isolation does the safety work: a disposable container, limited egress, caps and a reviewed pull request. Ask mode stalls with no one to answer, a laptop exposes real credentials, and an agent without a shell cannot run the linter or tests.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-how-coding-agents-work-lost-rule",
    lectures: [24],
    tags: ["how-coding-agents-work"],
    type: "scenario",
    prompt:
      "In a long session you told the agent in your first message never to touch files in migrations/. Two hours later it edits a merged migration. The transcript shows a compaction event shortly before the edit.",
    fields: [
      {
        label: "Cause",
        options: [
          "Compaction summarized the early history and the rule from the first message was dropped",
          "The model's context window was exceeded, so it ignored the system prompt",
          "The edit tool bypasses instructions when the old string is unique",
        ],
        answer: "Compaction summarized the early history and the rule from the first message was dropped",
      },
      {
        label: "Fix",
        options: [
          "Put the rule in AGENTS.md or CLAUDE.md, which is re-sent every request, and add a deny rule for edits under migrations/",
          "Repeat the rule in every chat message for the rest of the session",
          "Disable compaction so the session fails when it reaches the limit",
        ],
        answer: "Put the rule in AGENTS.md or CLAUDE.md, which is re-sent every request, and add a deny rule for edits under migrations/",
      },
    ],
    explanation:
      "Compaction replaces old messages with a summary, so chat-only instructions can vanish. Instruction files are re-injected on every request, and a permission deny rule enforces the rule even if the model forgets it.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-how-coding-agents-work-sandbox-purpose",
    lectures: [24],
    tags: ["how-coding-agents-work"],
    type: "mcq",
    prompt: "Why does a coding agent need an OS-level sandbox when it already has permission rules?",
    answer: "Permissions decide which commands may run; the sandbox limits what an approved command can read, write and reach on the network",
    options: [
      "Permissions decide which commands may run; the sandbox limits what an approved command can read, write and reach on the network",
      "The sandbox makes commands run faster by caching their outputs between turns",
      "Permission rules only apply to file edits, so shell commands need a sandbox instead",
      "The sandbox stops the model from generating harmful code in the first place",
    ],
    explanation:
      "An approved test command can still run code from a malicious dependency or follow injected instructions. Confining writes and routing network traffic through an allowlist limits the blast radius. Permission rules cover shell commands too, and a sandbox does nothing about what the model generates.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-how-coding-agents-work-narrate",
    lectures: [24],
    tags: ["how-coding-agents-work"],
    type: "multiple",
    prompt:
      "In an AI-assisted coding round, which behaviors earn credit with the interviewer? Select all that apply.",
    answers: [
      "Writing or asking for a failing test that reproduces the bug before asking for a fix",
      "Reading the generated diff aloud and reverting changes outside the task's scope",
      "Running the tests and saying what a pass does and does not prove",
    ],
    options: [
      "Writing or asking for a failing test that reproduces the bug before asking for a fix",
      "Reading the generated diff aloud and reverting changes outside the task's scope",
      "Running the tests and saying what a pass does and does not prove",
      "Pasting the full problem statement into the assistant and submitting its first answer",
      "Staying quiet while the assistant works so you do not distract the interviewer",
    ],
    explanation:
      "These rounds grade how you direct, verify and explain the AI's work. Reproducing first, reviewing the diff and verifying by execution show judgment. Accepting the first answer or working silently hides exactly what is being assessed.",
    lessonAnchor: "under-the-hood",
  },
];
