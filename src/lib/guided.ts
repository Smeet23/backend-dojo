/** Guided design practice: one design problem answered step by step, each step graded on its own. */

export type GuidedStep = { id: string; title: string; minutes: number; prompt: string };

const CLASSIC: GuidedStep[] = [
  { id: "requirements", title: "Requirements", minutes: 5, prompt: "List the functional requirements (3-5) and non-functional requirements with numbers: users, QPS, latency, storage, availability, consistency." },
  { id: "entities-api", title: "Core entities and API", minutes: 5, prompt: "Name the core entities, then sketch the main API endpoints (method, path, request, response)." },
  { id: "high-level", title: "High-level design", minutes: 12, prompt: "Walk through the components and the path of each main request, from client to storage." },
  { id: "deep-dives", title: "Deep dives", minutes: 12, prompt: "Pick the two or three hardest parts (scale, contention, consistency, hot spots, failure) and go deep: options, the choice, and why." },
];

const GENAI: GuidedStep[] = [
  { id: "requirements", title: "Requirements", minutes: 5, prompt: "Functional and non-functional requirements, including AI-specific ones: quality bar, latency (TTFT), cost per request, safety, data access and freshness." },
  { id: "ai-component", title: "Model and retrieval choices", minutes: 6, prompt: "Which model(s), and prompt vs RAG vs fine-tune vs agent? What context does the model need and where does it come from?" },
  { id: "high-level", title: "High-level design", minutes: 10, prompt: "The indexing/offline pipeline and the request pipeline, component by component, including streaming and tools if any." },
  { id: "evals-failures", title: "Evals, guardrails and failure modes", minutes: 8, prompt: "How you measure quality offline and online, what guardrails you add, and how the system degrades when parts fail or get slow." },
  { id: "scale-cost", title: "Scale, latency and cost", minutes: 6, prompt: "Latency budget per stage, cost per request with rough numbers, and what changes at 10x traffic." },
];

/** Steps for a problem: GenAI problems get the GenAI framework. */
export function stepsFor(slug: string, genai: boolean): GuidedStep[] {
  return genai || slug === "rag-system-design" ? GENAI : CLASSIC;
}

export const GENAI_SLUGS = new Set([
  "design-chatgpt",
  "design-rag-assistant-with-acls",
  "design-ai-support-agent",
  "design-ai-coding-agent",
  "design-llm-gateway-and-batching",
  "design-llm-content-moderation",
  "design-ai-search",
  "design-multi-tenant-agent-platform",
  "rag-system-design",
]);
