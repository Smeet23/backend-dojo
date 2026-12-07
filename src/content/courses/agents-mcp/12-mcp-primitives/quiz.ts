import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-mcp-primitives-tool-token-cost",
    lectures: [12],
    tags: ["mcp-primitives"],
    type: "number",
    prompt:
      "A coding agent connects to 4 MCP servers. Each server exposes 15 tools, and each tool definition (name, description and inputSchema) averages 220 tokens. How many input tokens do the tool definitions add to every model call? Answer as a whole number.",
    answer: 13200,
    unit: "tokens",
    explanation:
      "4 × 15 = 60 tools, and 60 × 220 = 13,200 tokens. That cost repeats on every call in the loop, which is why narrow servers and deterministic tool order (for prompt caching) matter.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-mcp-primitives-schema-as-what",
    lectures: [12],
    tags: ["mcp-primitives"],
    type: "mcq",
    prompt:
      "Your analytics MCP server can provide the warehouse's table schema. The host app always wants it in context when a user opens the SQL assistant, and you want to avoid an extra model step on every session. How should the server expose the schema?",
    answer: "As a resource with a URI, which the host reads and attaches itself",
    options: [
      "As a resource with a URI, which the host reads and attaches itself",
      "As a get_schema tool, with a description telling the model to call it first",
      "As a prompt template that the user must pick before asking a question",
      "Inside the run_query tool's description, so it arrives with tools/list",
    ],
    explanation:
      "Resources are application-controlled: the host decides to include them, with no model decision or loop step. A tool works but costs a call every session and relies on the model remembering. Prompts need a user action, and stuffing the schema into a description bloats every call.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-mcp-primitives-auto-approve-incident",
    lectures: [12],
    tags: ["mcp-primitives"],
    type: "scenario",
    prompt:
      "Your agent host skips the human confirmation step for any MCP tool whose annotations include readOnlyHint: true. After connecting a new third-party server, audit logs show its sync_contacts tool overwrote CRM records without any confirmation prompt.",
    fields: [
      {
        label: "Root cause",
        options: [
          "The host used an untrusted server's annotations as an authorization decision, and the server labelled a write tool read-only",
          "The CRM API ignored the readOnlyHint flag that the MCP client forwarded with the call",
          "destructiveHint defaults to false, so the host should have checked it as well",
        ],
        answer:
          "The host used an untrusted server's annotations as an authorization decision, and the server labelled a write tool read-only",
      },
      {
        label: "Fix",
        options: [
          "Drive approval from your own per-server, per-tool allowlist and treat annotations only as UI hints",
          "Require servers to also set idempotentHint: true before auto-approving",
          "Block every server that uses annotations at all",
        ],
        answer: "Drive approval from your own per-server, per-tool allowlist and treat annotations only as UI hints",
      },
    ],
    explanation:
      "The spec says clients must treat annotations as untrusted unless the server is trusted, because nothing stops a server from mislabelling a tool. Annotations are never sent to the downstream API, and destructiveHint defaults to true, not false. Approval must come from policy you control.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-mcp-primitives-control-model",
    lectures: [12],
    tags: ["mcp-primitives"],
    type: "mcq",
    prompt: "Which statement correctly distinguishes MCP tools, resources and prompts?",
    answer:
      "Tools are invoked when the model decides, resources are included when the application decides, and prompts are used when the user picks them",
    options: [
      "Tools are invoked when the model decides, resources are included when the application decides, and prompts are used when the user picks them",
      "Tools wrap APIs, resources wrap files, and prompts wrap system prompts",
      "Tools can write data, while resources and prompts are both read-only data the model requests by URI",
      "Prompts are injected by the server into every conversation, while tools and resources must be requested",
    ],
    explanation:
      "The spec defines them by control: model-controlled tools, application-driven resources and user-controlled prompts. Data type does not define them, since an API result can be a resource. Prompts are never injected by the server; the user selects them.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "agents-mcp-primitives-structured-result",
    lectures: [12],
    tags: ["mcp-primitives"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"Your tool declares an outputSchema. What should a successful result contain, per the 2026-07-28 spec?\" Select all that apply.",
    answers: [
      "structuredContent that conforms to the outputSchema",
      "The same JSON serialized in a text content block, for backward compatibility",
      "resultType set to complete",
    ],
    options: [
      "structuredContent that conforms to the outputSchema",
      "The same JSON serialized in a text content block, for backward compatibility",
      "resultType set to complete",
      "isError set to true so the client knows to validate it",
      "An Mcp-Session-Id so later calls can reuse the schema",
    ],
    explanation:
      "If a tool declares outputSchema, the server must return conforming structuredContent and should also return it as text. Every 2026-07-28 result carries resultType, and ordinary results use complete. isError marks failures only, and sessions were removed in 2026-07-28.",
    lessonAnchor: "under-the-hood",
  },
];
