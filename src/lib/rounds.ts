/**
 * Mock interview rounds shaped like a real AI engineer loop, drawing on lessons from several courses.
 * Shared by the /mocks page (client) and the interview API (server).
 */

export type RoundSource = { courseId: string; slugs?: string[] };

export type Round = {
  id: string;
  title: string;
  minutes: number;
  /** One line shown on the round card. */
  blurb: string;
  mode: "concepts" | "design" | "behavioral";
  sources: RoundSource[];
  /** How the interviewer should run this round. */
  brief: string;
  /** What the scorecard grades, on top of the four common themes. */
  focus: string[];
};

/** Saved round scorecards live under this pseudo course id. */
export const ROUNDS_COURSE_ID = "rounds";

export const ROUNDS: Round[] = [
  {
    id: "llm-screen",
    title: "LLM fundamentals screen",
    minutes: 20,
    blurb: "Rapid-fire LLM internals: tokens, attention, KV cache, sampling, cost and fine-tuning.",
    mode: "concepts",
    sources: [{ courseId: "llm-fundamentals" }],
    brief:
      "Run a 20-minute technical screen on LLM fundamentals. Mix quick checks with one or two estimates (KV cache size, token cost, LoRA parameter count). Push for mechanisms and numbers, not definitions.",
    focus: ["Correct mechanisms (attention, KV cache, sampling)", "Can estimate memory, cost and latency", "Knows when to prompt, retrieve or fine-tune"],
  },
  {
    id: "rag-design",
    title: "RAG / GenAI system design",
    minutes: 45,
    blurb: "Design a retrieval-backed LLM product end to end, with evals, guardrails, latency and cost.",
    mode: "design",
    sources: [
      { courseId: "rag-fundamentals" },
      {
        courseId: "system-design-interviews",
        slugs: [
          "genai-design-framework",
          "design-chatgpt",
          "design-rag-assistant-with-acls",
          "design-ai-support-agent",
          "design-ai-coding-agent",
          "design-llm-gateway-and-batching",
          "design-llm-content-moderation",
          "design-ai-search",
          "design-multi-tenant-agent-platform",
        ],
      },
    ],
    brief:
      "Run a 45-minute GenAI system design round. Open with one realistic prompt (e.g. an assistant over 5M internal documents with permissions, or an AI support agent). Expect: AI-specific requirements, model and retrieval choices, indexing and request pipelines, an evaluation plan, guardrails, failure modes, latency and cost budgets, and how it scales.",
    focus: ["Retrieval design and its trade-offs", "An evaluation plan with metrics", "Guardrails, failure modes and graceful degradation", "Latency and cost reasoning with numbers"],
  },
  {
    id: "evals",
    title: "Evals round",
    minutes: 30,
    blurb: "How you know an LLM feature works: error analysis, judges, golden sets and regression gates.",
    mode: "concepts",
    sources: [
      {
        courseId: "shipping-llm-apps",
        slugs: [
          "evals-fundamentals",
          "error-analysis",
          "automated-evaluators",
          "trusting-your-judge",
          "hallucination-detection-and-mitigation",
          "evals-in-ci-and-production",
          "human-review-and-feedback-loops",
        ],
      },
      { courseId: "rag-fundamentals", slugs: ["recall-at-k", "mrr-and-ndcg", "evaluating-rag-answers"] },
      { courseId: "agents-mcp", slugs: ["evaluating-agents"] },
    ],
    brief:
      "Run a 30-minute evaluation round. Start from a shipped feature that 'seems worse after a prompt change' and probe how the candidate would find out: error analysis, metrics, LLM judges and their calibration, golden sets, CI gates and online monitoring.",
    focus: ["Starts from error analysis, not generic metrics", "Knows how to validate an LLM judge", "Separates retrieval from generation quality", "Concrete regression gates"],
  },
  {
    id: "agents-mcp",
    title: "Agents & MCP",
    minutes: 30,
    blurb: "Agent loops, tools, MCP, multi-agent trade-offs and prompt-injection defense.",
    mode: "concepts",
    sources: [{ courseId: "agents-mcp" }, { courseId: "llm-fundamentals", slugs: ["tool-calling-and-prompt-injection"] }],
    brief:
      "Run a 30-minute agents round. Probe when an agent is the right choice, how the loop and tools are designed, MCP architecture and its current spec, memory and context management, multi-agent trade-offs, and security (prompt injection, the lethal trifecta, sandboxing).",
    focus: ["Knows when not to build an agent", "Tool and loop design with limits", "Accurate, current MCP knowledge", "Security thinking about untrusted input"],
  },
  {
    id: "api-design",
    title: "API design",
    minutes: 40,
    blurb: "Design a clean, safe API: resources, pagination, idempotency, errors, auth and streaming.",
    mode: "design",
    sources: [
      { courseId: "backend", slugs: ["http", "auth", "rest-api-design", "error-handling", "webhooks", "openapi", "real-time"] },
      {
        courseId: "shipping-llm-apps",
        slugs: [
          "streaming-llm-responses",
          "provider-rate-limits-and-retries",
          "long-running-llm-jobs",
          "conversations-and-multi-tenancy",
          "api-design-drill-llm-endpoints",
        ],
      },
      { courseId: "system-design-interviews", slugs: ["api-design-in-system-design", "idempotent-apis-and-optimistic-concurrency", "rate-limiting"] },
    ],
    brief:
      "Run a 40-minute API design round (Stripe/Meta product-architecture style). Give one prompt, e.g. a payments API or a chat API with streaming and document ingestion. Expect resource modeling, endpoints, status codes, pagination, idempotency keys, versioning, error format, auth, rate limits, webhooks or streaming, and long-running jobs.",
    focus: ["Clean resource model and endpoints", "Idempotency, pagination and error format", "Auth, rate limits and versioning", "Streaming or async job handling where it fits"],
  },
  {
    id: "system-design",
    title: "Classic system design",
    minutes: 45,
    blurb: "A standard design problem run with the delivery framework, graded mid vs senior.",
    mode: "design",
    sources: [{ courseId: "system-design-interviews" }],
    brief:
      "Run a 45-minute classic system design round using the delivery framework: requirements (with numbers), core entities, API, high-level design, then two or three deep dives. Pick one classic problem (URL shortener, chat, news feed, Dropbox, Ticketmaster, Uber, web crawler).",
    focus: ["Drives the framework without prompting", "Back-of-the-envelope numbers", "Deep dives with real trade-offs", "Handles scale and failure follow-ups"],
  },
  {
    id: "behavioral",
    title: "Behavioral",
    minutes: 20,
    blurb: "Your stories: a shipped AI feature, a production incident, a disagreement, a hard trade-off.",
    mode: "behavioral",
    sources: [],
    brief:
      "Run a 20-minute behavioral round for an AI engineer. Ask for specific stories, one at a time: a GenAI feature they shipped and how they knew it worked, a time the model misbehaved in production, a disagreement with a teammate or PM, a trade-off they owned, and a failure. Probe with STAR follow-ups: what exactly did YOU do, what was the measurable result, what would you change.",
    focus: ["Specific, owned actions (not 'we')", "Measurable results", "Evidence the AI feature was evaluated", "Reflection and learning"],
  },
];

export function getRound(id: string): Round | undefined {
  return ROUNDS.find((r) => r.id === id);
}
