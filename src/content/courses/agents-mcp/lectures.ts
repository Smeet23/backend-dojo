import type { Course, Lecture } from "@/lib/types";

export const course: Course = {
  id: "agents-mcp",
  track: "ai",
  title: "Agents, MCP and Guardrails",
  summary: "Framework-neutral agent engineering: the agent loop, workflow and multi-agent patterns, context and memory, MCP end to end, prompt-injection defense, guardrails and agent evaluation.",
};

export const lectures: Lecture[] = [
  { id: 1, slug: "what-makes-a-system-agentic", title: "What makes a system agentic", summary: "Workflows vs agents, the augmented LLM, and when not to build an agent.", minutes: 9, available: true },
  { id: 2, slug: "the-agent-loop", title: "The agent loop", summary: "A raw tool-calling loop: step limits, errors as observations and loop detection.", minutes: 9, available: true },
  { id: 3, slug: "workflow-patterns", title: "Five workflow patterns", summary: "Chaining, routing, parallelization, orchestrator-workers and evaluator-optimizer.", minutes: 9, available: true },
  { id: 4, slug: "react-plan-execute-reflection", title: "ReAct, plan-and-execute and reflection", summary: "Three agent strategies and their cost, latency and robustness trade-offs.", minutes: 9, available: true },
  { id: 5, slug: "tool-design", title: "Designing tools for agents", summary: "Tool descriptions, safe parameters, error messages and how many tools an agent can handle.", minutes: 10, available: true },
  { id: 6, slug: "context-engineering", title: "Context engineering", summary: "Context rot, attention budget, just-in-time retrieval, compaction, notes and sub-agents.", minutes: 10, available: true },
  { id: 7, slug: "agent-memory", title: "Agent memory", summary: "Thread state vs long-term memory, memory types, and memory poisoning.", minutes: 9, available: true },
  { id: 8, slug: "durable-execution", title: "Durable execution and checkpoints", summary: "Resume an agent after a crash or a day-long approval, with idempotent tools.", minutes: 9, available: true },
  { id: 9, slug: "human-in-the-loop", title: "Human in the loop", summary: "Interrupts, approvals and showing reviewers the raw action.", minutes: 8, available: true },
  { id: 10, slug: "multi-agent-patterns", title: "Multi-agent patterns", summary: "Orchestrator-worker, handoffs and agents-as-tools, their token cost and when they win.", minutes: 9, available: true },
  { id: 11, slug: "why-mcp", title: "Why MCP exists", summary: "The N\u00d7M integration problem, hosts, clients and servers, JSON-RPC and governance.", minutes: 9, available: true, verified: { what: "MCP spec 2026-07-28", on: "2026-12" } },
  { id: 12, slug: "mcp-primitives", title: "MCP tools, resources and prompts", summary: "The three server primitives, who controls each, schemas and annotations.", minutes: 9, available: true, verified: { what: "MCP spec 2026-07-28", on: "2026-12" } },
  { id: 13, slug: "mcp-transports-and-stateless-spec", title: "MCP transports and the stateless spec", summary: "stdio vs Streamable HTTP, the stateless 2026 spec and what got deprecated.", minutes: 11, available: true, verified: { what: "MCP spec 2026-07-28", on: "2026-12" } },
  { id: 14, slug: "mcp-auth", title: "Auth for remote MCP servers", summary: "OAuth 2.1 resource servers, client registration and the confused deputy problem.", minutes: 10, available: true, verified: { what: "MCP spec 2026-07-28", on: "2026-12" } },
  { id: 15, slug: "build-an-mcp-server", title: "Build an MCP server", summary: "A small server with a tool and a resource, error handling and testing.", minutes: 9, available: true, verified: { what: "MCP spec 2026-07-28", on: "2026-12" } },
  { id: 16, slug: "mcp-security", title: "MCP security", summary: "Tool poisoning, rug pulls, cross-server shadowing and how to pin and review tools.", minutes: 9, available: true, verified: { what: "MCP spec 2026-07-28", on: "2026-12" } },
  { id: 17, slug: "mcp-vs-function-calling-vs-a2a", title: "MCP vs function calling vs A2A", summary: "How the three layers fit together, with Agent Cards and tasks in A2A.", minutes: 8, available: true, verified: { what: "MCP 2026-07-28 and A2A 1.0", on: "2026-12" } },
  { id: 18, slug: "prompt-injection-and-lethal-trifecta", title: "Prompt injection and the lethal trifecta", summary: "Direct vs indirect injection vs jailbreaks, and the private data, untrusted content and exfiltration combination.", minutes: 8, available: true },
  { id: 19, slug: "secure-agent-design-patterns", title: "Secure agent design", summary: "Plan-then-execute, quarantined LLMs, capabilities, sandboxes and scoped identity.", minutes: 9, available: true },
  { id: 20, slug: "input-and-output-guardrails", title: "Input and output guardrails", summary: "Moderation, schema validation, PII redaction, exfiltration via links and images, and defense in depth.", minutes: 8, available: true },
  { id: 21, slug: "owasp-top-10s-and-red-teaming", title: "OWASP Top 10s and red-teaming", summary: "The OWASP LLM and Agentic Top 10 risks with mitigations, and how to red-team an agent.", minutes: 8, available: true, verified: { what: "OWASP LLM Top 10 2025 and Agentic Top 10", on: "2026-12" } },
  { id: 22, slug: "agent-frameworks-compared", title: "Agent frameworks compared", summary: "LangGraph, OpenAI Agents SDK, Claude Agent SDK, Microsoft Agent Framework, CrewAI and Pydantic AI on the same primitives.", minutes: 10, available: true, verified: { what: "framework docs and PyPI versions", on: "2026-12" } },
  { id: 23, slug: "langgraph-in-practice", title: "LangGraph in practice", summary: "State graphs, checkpointers and interrupts in one condensed lesson.", minutes: 9, available: true },
  { id: 24, slug: "how-coding-agents-work", title: "How coding agents work", summary: "The loop, file and shell tools, instruction files, permissions and sandboxing.", minutes: 11, available: true },
  { id: 25, slug: "evaluating-agents", title: "Evaluating and monitoring agents", summary: "End-state vs trajectory evals, tool-call checks, failure funnels and drift.", minutes: 11, available: true },
  { id: 26, slug: "project-mcp-agent", title: "Project: an MCP-powered agent", summary: "Build your own MCP server and agent loop with approvals and an eval set.", minutes: 8, available: true },
];
