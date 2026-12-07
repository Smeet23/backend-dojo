import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-context-engineering-loop-tokens",
    lectures: [6],
    tags: ["context-engineering"],
    type: "number",
    prompt:
      "An agent's fixed prefix (system prompt plus tool schemas) is 5,000 tokens. Every step appends 3,000 tokens of tool output, and the full history is resent on each model call. The first call sends only the prefix. How many input tokens does the agent process across 40 model calls? Answer in thousands of tokens, as a whole number.",
    answer: 2540,
    unit: "K tokens",
    explanation:
      "Total = N × S + T × N(N − 1)/2 = 40 × 5,000 + 3,000 × (40 × 39 / 2) = 200,000 + 2,340,000 = 2,540,000 tokens, so 2,540 thousand. The history term grows with the square of the step count, which is why clearing and compaction matter.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-context-engineering-first-move",
    lectures: [6],
    tags: ["context-engineering"],
    type: "mcq",
    prompt:
      "A log-analysis agent hits 85% of its context window at step 45. Most of the context is raw output from earlier `grep` and `tail` calls. The task needs a few more steps, and you want the least risky change that keeps the agent's decisions intact. What do you do first?",
    answer: "Replace older tool results with short stubs and keep the most recent few in full",
    options: [
      "Replace older tool results with short stubs and keep the most recent few in full",
      "Summarize the entire conversation, including the user's instructions, with an LLM call",
      "Switch to a model with a larger context window and rerun the task",
      "Trim the history to the last 10 messages before each call",
    ],
    explanation:
      "Tool-result clearing is the lightest form of compaction: no LLM call, and the agent's own reasoning and decisions stay in place. Full summarization is lossy, a bigger window still suffers context rot, and trimming can drop the user's original constraints.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-context-engineering-redo-after-compaction",
    lectures: [6],
    tags: ["context-engineering"],
    type: "scenario",
    prompt:
      "Traces from a coding agent show that right after each automatic compaction, it re-reads files and re-runs tests it had already finished, adding about 20% more steps per task. Before compaction its behaviour looks normal.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The compaction summary does not record which work is already done",
          "The model's context window is too small for the task",
          "Prompt caching was invalidated by the compaction",
        ],
        answer: "The compaction summary does not record which work is already done",
      },
      {
        label: "Best next step",
        options: [
          "Make the compactor write fixed fields (goal, decisions, done, open issues, next step) and eval it on replayed traces",
          "Disable compaction and let the history grow to the hard limit",
          "Compact more often so each summary covers fewer steps",
        ],
        answer:
          "Make the compactor write fixed fields (goal, decisions, done, open issues, next step) and eval it on replayed traces",
      },
    ],
    explanation:
      "Redoing finished work right after compaction means the summary lost progress state. A structured summary with an explicit done list, tested on real traces, fixes it. Cache invalidation raises cost, not repeated steps, and compacting more often loses more detail.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-context-engineering-why-rot",
    lectures: [6],
    tags: ["context-engineering"],
    type: "mcq",
    prompt: "Why does adding more tokens to an agent's context tend to make it worse at using details already there?",
    answer:
      "Attention is spread over n² token pairs, so each detail competes with more tokens and recall degrades gradually as length grows",
    options: [
      "Attention is spread over n² token pairs, so each detail competes with more tokens and recall degrades gradually as length grows",
      "The model works perfectly until the context limit and then silently drops the oldest tokens",
      "Long contexts are automatically compressed by the provider before the model sees them",
      "Only the system prompt and the last message are attended to, so the middle is ignored entirely",
    ],
    explanation:
      "Context rot is a gradient, not a cliff: recall falls as context grows because every token competes for a finite attention budget. Providers usually reject over-limit requests rather than silently dropping tokens, and the middle is attended to, just less reliably.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "agents-context-engineering-sub-agent-claims",
    lectures: [6],
    tags: ["context-engineering"],
    type: "multiple",
    prompt:
      "An interviewer asks what you gain and lose by moving 'read all 40 test files and find which ones touch auth' into a sub-agent. Select every correct statement.",
    answers: [
      "The lead agent's context receives a short summary instead of 40 files",
      "Total tokens across the system usually go up, not down",
      "Details the summary leaves out are invisible to the lead agent",
    ],
    options: [
      "The lead agent's context receives a short summary instead of 40 files",
      "Total tokens across the system usually go up, not down",
      "Details the summary leaves out are invisible to the lead agent",
      "The sub-agent shares the lead agent's context window, so nothing is lost",
      "Sub-agents remove the need for compaction in the lead agent",
    ],
    explanation:
      "A sub-agent explores in its own clean window and returns a condensed result, which protects the lead's context but costs extra tokens overall and loses whatever the summary omits. It has a separate window, and a long-running lead agent can still need compaction.",
    lessonAnchor: "likely-follow-ups",
  },
];
