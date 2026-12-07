import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-why-mcp-integration-count",
    lectures: [11],
    tags: ["why-mcp"],
    type: "number",
    prompt:
      "A company has 6 AI apps and 9 internal services, and every app needs every service. Without MCP, each app writes its own integration per service. With MCP, count the work the way the lesson does: one MCP client implementation per app plus one server per service. How many fewer integration pieces does MCP need? Answer as a whole number.",
    answer: 39,
    unit: "integrations",
    explanation:
      "Without MCP: 6 × 9 = 54 bespoke integrations. With MCP: 6 clients + 9 servers = 15. The difference is 54 − 15 = 39. The gap grows with both N and M because one is a product and the other a sum.",
    lessonAnchor: "example",
  },
  {
    id: "agents-why-mcp-local-tool-or-server",
    lectures: [11],
    tags: ["why-mcp"],
    type: "mcq",
    prompt:
      "Your team owns an internal billing API. Three different agent products, built by three teams, need to look up invoices and issue refunds through it. What should you build?",
    answer: "One MCP server owned by the billing team, which all three products connect to",
    options: [
      "One MCP server owned by the billing team, which all three products connect to",
      "A shared Python module of function tools that each product vendors into its codebase",
      "Function tools written separately inside each product, so each team controls its own prompts",
      "An OpenAPI spec that each product's model reads at runtime to construct HTTP calls itself",
    ],
    explanation:
      "Several hosts and a different owning team are exactly the N×M case: one server keeps the billing logic, credentials and API changes in one place. A vendored module still couples every product to each release. Letting the model build raw HTTP calls from an OpenAPI spec gives up schemas, discovery and a consent boundary.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-why-mcp-version-mismatch",
    lectures: [11],
    tags: ["why-mcp"],
    type: "scenario",
    prompt:
      "After a dependency upgrade, your agent's MCP client sends tools/list with io.modelcontextprotocol/protocolVersion set to 2026-07-28 in _meta. An older internal server replies with a JSON-RPC error saying it expected an initialize request first. Other servers still work.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The server only speaks a handshake-era spec (2025-11-25 or earlier) and the client is sending stateless 2026-07-28 requests",
          "The server's tool list is empty, so it rejects tools/list",
          "The client is missing an Mcp-Session-Id header that every 2026-07-28 request needs",
        ],
        answer:
          "The server only speaks a handshake-era spec (2025-11-25 or earlier) and the client is sending stateless 2026-07-28 requests",
      },
      {
        label: "Best next step",
        options: [
          "Use a client that probes with server/discover and falls back to the legacy initialize handshake, then plan the server upgrade",
          "Add a session ID header to every request so the old server accepts them",
          "Remove the protocol version from _meta so the server picks its own",
        ],
        answer:
          "Use a client that probes with server/discover and falls back to the legacy initialize handshake, then plan the server upgrade",
      },
    ],
    explanation:
      "The 2026-07-28 spec removed the initialize handshake and sessions, so legacy servers reject self-contained requests. The spec's backward-compatibility rule is to probe and fall back to initialize when the server is legacy. Session IDs no longer exist in the current spec, and every request must carry its version.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-why-mcp-roles",
    lectures: [11],
    tags: ["why-mcp"],
    type: "mcq",
    prompt: "An IDE connects to a GitHub MCP server, a Postgres MCP server and a local filesystem MCP server. Which description of the roles is correct?",
    answer: "The IDE is the host and runs three clients, one per server",
    options: [
      "The IDE is the host and runs three clients, one per server",
      "The IDE is the client, and it holds one connection that multiplexes all three servers",
      "The LLM is the client, and the IDE is a proxy between it and the servers",
      "Each server is a host, and the IDE is a client of all three hosts",
    ],
    explanation:
      "The host is the user-facing LLM application. A client is a connector inside the host with a one-to-one connection to a single server. The model never talks to servers directly; the host mediates every call.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "agents-why-mcp-true-statements",
    lectures: [11],
    tags: ["why-mcp"],
    type: "multiple",
    prompt: "An interviewer asks you to state what is true about MCP as of the 2026-07-28 spec. Select all that apply.",
    answers: [
      "Messages are JSON-RPC 2.0 requests, responses and notifications",
      "It is governed under the Linux Foundation's Agentic AI Foundation",
      "The host still exposes MCP tools to the model through the provider's function calling",
    ],
    options: [
      "Messages are JSON-RPC 2.0 requests, responses and notifications",
      "It is governed under the Linux Foundation's Agentic AI Foundation",
      "The host still exposes MCP tools to the model through the provider's function calling",
      "The protocol enforces that tool descriptions are safe before the model sees them",
      "Every request must follow an initialize handshake on the same session",
    ],
    explanation:
      "MCP is JSON-RPC 2.0 and has been under the AAIF since December 2025, and hosts present MCP tools to the model as ordinary function-calling tools. The spec says it cannot enforce security at the protocol level, and the 2026-07-28 revision removed the initialize handshake and sessions.",
    lessonAnchor: "under-the-hood",
  },
];
