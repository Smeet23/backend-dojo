import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-agent-frameworks-compared-hidden-tokens",
    lectures: [22],
    tags: ["agent-frameworks-compared"],
    type: "number",
    prompt:
      "You log the raw requests your agent framework sends and find it adds 900 tokens of its own system prompt and tool schemas to every model call. An average run makes 6 model calls, and you serve 20,000 runs a day. How many extra input tokens a day does the framework add? Answer in millions of tokens, as a whole number.",
    answer: 108,
    unit: "M tokens/day",
    explanation:
      "900 × 6 × 20,000 = 108,000,000 tokens, or 108M a day. Overhead is per model call, so it scales with steps per run as well as traffic, which is why you read what the framework actually sends.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-agent-frameworks-compared-pick-refunds",
    lectures: [22],
    tags: ["agent-frameworks-compared"],
    type: "mcq",
    prompt:
      "A fintech support agent proposes refunds that a human must approve. Approvals often take a full working day, the service deploys several times a day, and the team uses models from two providers. Which choice fits best?",
    answer: "LangGraph with a Postgres checkpointer and interrupt() before the refund tool",
    options: [
      "LangGraph with a Postgres checkpointer and interrupt() before the refund tool",
      "A raw API loop that blocks on input() until the reviewer answers",
      "CrewAI with a separate reviewer agent role that approves refunds",
      "A vendor agent SDK with sessions kept in process memory",
    ],
    explanation:
      "The deciding needs are pauses that last a day, survive deploys and work across providers. A durable checkpointer plus interrupt() gives exactly that. A blocking loop dies on deploy, an LLM reviewer is not human approval, and in-memory sessions are lost on restart.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-agent-frameworks-compared-debug-tool-choice",
    lectures: [22],
    tags: ["agent-frameworks-compared"],
    type: "scenario",
    prompt:
      "After moving an agent from a raw API loop to a framework, the same model with the same tools starts calling a search tool on simple greetings. Your system prompt is unchanged. Re-running the old raw loop with that prompt does not reproduce the behavior.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The framework adds its own instructions or tool descriptions to each request, which change the model's behavior",
          "The model provider silently swapped the model version on the same day",
          "The framework runs tools in parallel, which makes the model prefer search",
        ],
        answer: "The framework adds its own instructions or tool descriptions to each request, which change the model's behavior",
      },
      {
        label: "Best next step",
        options: [
          "Log the exact request payload for one model call and diff it against the raw loop's payload",
          "Add 'do not search on greetings' to the system prompt and ship",
          "Switch to a larger model so it ignores conflicting instructions",
        ],
        answer: "Log the exact request payload for one model call and diff it against the raw loop's payload",
      },
    ],
    explanation:
      "Only the framework changed, and the raw loop does not reproduce the bug, so the difference is in what the framework sends. Diffing payloads finds the conflicting text. Patching the prompt or upgrading the model treats the symptom without knowing the cause.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-agent-frameworks-compared-true-claims",
    lectures: [22],
    tags: ["agent-frameworks-compared"],
    type: "multiple",
    prompt: "An interviewer asks which statements about agent frameworks are accurate as of late 2026. Select all that apply.",
    answers: [
      "Microsoft Agent Framework is the successor to both AutoGen and Semantic Kernel",
      "LangGraph can be used without LangChain",
      "DSPy optimizes prompts and few-shot examples against a metric rather than orchestrating tool calls",
    ],
    options: [
      "Microsoft Agent Framework is the successor to both AutoGen and Semantic Kernel",
      "LangGraph can be used without LangChain",
      "DSPy optimizes prompts and few-shot examples against a metric rather than orchestrating tool calls",
      "Using a framework removes the need for idempotent tools, because it retries safely",
      "AutoGen is still Microsoft's recommended framework for new multi-agent projects",
    ],
    explanation:
      "Agent Framework replaced AutoGen and Semantic Kernel, which are in maintenance mode. LangGraph has no LangChain dependency for its core graph runtime. DSPy compiles prompts against a metric. Framework retries and resumes can re-run a tool, so idempotency stays your job.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-agent-frameworks-compared-migration-order",
    lectures: [22],
    tags: ["agent-frameworks-compared"],
    type: "order",
    prompt:
      "Follow-up: \"Your team's AutoGen agent must move to Microsoft Agent Framework. Walk me through it.\" Put the steps in the order you would do them.",
    steps: [
      "Freeze an eval set of real tasks and record the AutoGen agent's end-state pass rate",
      "Inventory the primitives in use: agents, tools, group chats, state and approvals",
      "Map each primitive to Agent Framework agents, tools and workflow orchestrations",
      "Run the same eval set on the new version and compare pass rates, cost and latency",
      "Shift a slice of traffic, watch traces, then cut over fully",
    ],
    explanation:
      "Measure first so you have a baseline, then map primitives, then prove parity on the same evals before moving traffic. Starting with the rewrite leaves you no way to tell whether the migration made the agent worse.",
    lessonAnchor: "likely-follow-ups",
  },
];
