import type { Course, Lecture } from "@/lib/types";

export const course: Course = {
  id: "shipping-llm-apps",
  track: "ai",
  title: "Shipping LLM Apps",
  summary: "The backend, evaluation and operations layer of LLM products: streaming APIs, provider limits, long-running jobs, evals, tracing, gateways, caching, cost and rollouts.",
};

export const lectures: Lecture[] = [
  { id: 1, slug: "streaming-llm-responses", title: "Streaming LLM responses", summary: "SSE vs WebSockets for tokens, time to first token, disconnects, cancellation and resumable streams.", minutes: 10, available: true },
  { id: 2, slug: "provider-rate-limits-and-retries", title: "Provider rate limits and retries", summary: "RPM and TPM limits, which errors to retry, Retry-After, backoff with jitter and retry budgets.", minutes: 10, available: true, verified: { what: "OpenAI and Anthropic rate-limit docs", on: "2026-12" } },
  { id: 3, slug: "long-running-llm-jobs", title: "Long-running LLM jobs", summary: "202 plus a job resource, polling vs webhooks vs streamed progress, queues and workers.", minutes: 9, available: true },
  { id: 4, slug: "conversations-and-multi-tenancy", title: "Conversations and multi-tenancy", summary: "Storing chat history, token accounting, tenant isolation with row-level security and per-tenant quotas.", minutes: 10, available: true },
  { id: 5, slug: "api-design-drill-llm-endpoints", title: "API design drill: chat and ingestion", summary: "A timed drill: a streaming chat API, idempotent messages and async document ingestion with clean errors.", minutes: 10, available: true },
  { id: 6, slug: "evals-fundamentals", title: "Evals fundamentals", summary: "Why LLM apps need evals, the eval lifecycle and golden sets.", minutes: 9, available: true },
  { id: 7, slug: "error-analysis", title: "Error analysis", summary: "Read traces, open-code failures, build a failure taxonomy and count what is broken.", minutes: 10, available: true },
  { id: 8, slug: "automated-evaluators", title: "Code checks and LLM judges", summary: "When an assertion is enough and when you need a rubric-based LLM judge.", minutes: 9, available: true },
  { id: 9, slug: "trusting-your-judge", title: "Calibrating the judge", summary: "Measure an LLM judge against human labels with TPR and TNR, and correct for its bias.", minutes: 10, available: true },
  { id: 10, slug: "hallucination-detection-and-mitigation", title: "Hallucination in production", summary: "Measure hallucination rate, check groundedness, abstain, cite and verify.", minutes: 10, available: true },
  { id: 11, slug: "evals-in-ci-and-production", title: "Evals in CI and production", summary: "Regression gates on prompt and model changes, online sampling and guardrail metrics.", minutes: 10, available: true },
  { id: 12, slug: "human-review-and-feedback-loops", title: "Human review and feedback", summary: "Annotation queues, domain experts, implicit feedback and A/B tests.", minutes: 10, available: true },
  { id: 13, slug: "llm-tracing-and-observability", title: "LLM tracing and observability", summary: "OpenTelemetry GenAI spans, tokens, latency and cost per request, and how tracing tools compare.", minutes: 10, available: true, verified: { what: "OTel GenAI conventions v0.1.0", on: "2026-12" } },
  { id: 14, slug: "llm-gateway-routing-and-fallbacks", title: "LLM gateway, routing and fallbacks", summary: "One API in front of many providers: fallbacks, routing by difficulty, budgets and key management.", minutes: 10, available: true },
  { id: 15, slug: "caching-llm-apps", title: "Caching for LLM apps", summary: "Provider prompt caching, exact caches and semantic caches, and when each goes stale.", minutes: 9, available: true },
  { id: 16, slug: "cutting-llm-cost", title: "Cutting LLM cost", summary: "Attribute tokens to features, then use batch APIs, caching, smaller models and shorter outputs.", minutes: 10, available: true, verified: { what: "provider pricing docs", on: "2026-12" } },
  { id: 17, slug: "prompt-versioning-and-rollouts", title: "Prompt versioning and rollouts", summary: "Prompts as code, canary and shadow rollouts for prompt and model changes, and rollback.", minutes: 9, available: true },
  { id: 18, slug: "managed-apis-vs-self-hosting", title: "Managed APIs vs self-hosting", summary: "Data residency, quotas, provisioned vs on-demand vs batch, and GPU sizing rules of thumb.", minutes: 10, available: true, verified: { what: "Azure, AWS and Google docs", on: "2026-12" } },
  { id: 19, slug: "capstone-rag-take-home", title: "Capstone: a RAG take-home", summary: "Build a small RAG service with FastAPI, pgvector, an eval set and Docker, then defend it.", minutes: 8, available: true },
];
