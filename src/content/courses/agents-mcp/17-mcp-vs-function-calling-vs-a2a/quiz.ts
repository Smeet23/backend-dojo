import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-a2a-polling-calls",
    lectures: [17],
    tags: ["mcp-vs-function-calling-vs-a2a"],
    type: "number",
    prompt:
      "A partner's client delegates a booking to your A2A agent. The task takes 20 minutes to finish, and the client has no push notifications, so it calls GetTask every 5 seconds until the task is terminal. How many GetTask calls does one task cost? Whole number.",
    answer: 240,
    unit: "calls",
    explanation:
      "20 minutes = 1,200 seconds; 1,200 / 5 = 240 polls. Push notifications (a webhook per state change) or SubscribeToTask streaming replace them with a handful of messages.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-a2a-which-layer",
    lectures: [17],
    tags: ["mcp-vs-function-calling-vs-a2a"],
    type: "mcq",
    prompt:
      "Your support agent must hand refund disputes to the payments team's dispute agent. The dispute agent runs for up to a day, sometimes asks for more evidence mid-way, and the payments team will not expose its internal tools. Which integration fits?",
    answer:
      "Call the dispute agent over A2A: discover it via its Agent Card, send a message, and track the task through input-required to completion",
    options: [
      "Call the dispute agent over A2A: discover it via its Agent Card, send a message, and track the task through input-required to completion",
      "Have the payments team publish their internal tools as an MCP server so your support agent runs the dispute logic itself",
      "Add a function-calling tool that makes one blocking HTTP call to the dispute service and waits for the verdict",
      "Share one LangGraph state graph between both agents so they read each other's memory",
    ],
    explanation:
      "Long-running, multi-turn delegation to an opaque agent owned by another team is A2A's use case, with task states and artifacts. Exposing internal tools breaks the ownership boundary, and a blocking call cannot handle day-long work or mid-task questions.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-a2a-method-not-found",
    lectures: [17],
    tags: ["mcp-vs-function-calling-vs-a2a"],
    type: "scenario",
    prompt:
      "Your A2A client, built from a 2025 tutorial, gets JSON-RPC \"Method not found\" errors when it sends method \"message/send\" to a partner agent. The partner's Agent Card lists supportedInterfaces with protocolVersion \"1.0\".",
    fields: [
      {
        label: "Likely cause",
        options: [
          "Version drift: A2A 1.0 uses PascalCase methods such as SendMessage, while 0.x clients used slash names",
          "The partner agent's Agent Card is unsigned, so the server rejects all requests",
          "The partner only supports MCP, so it does not understand any A2A message",
        ],
        answer:
          "Version drift: A2A 1.0 uses PascalCase methods such as SendMessage, while 0.x clients used slash names",
      },
      {
        label: "Best next step",
        options: [
          "Upgrade to an A2A 1.0 SDK and choose the interface by reading protocolVersion from the card",
          "Retry the same request with exponential backoff",
          "Switch the request to the gRPC binding without changing the method name",
        ],
        answer: "Upgrade to an A2A 1.0 SDK and choose the interface by reading protocolVersion from the card",
      },
    ],
    explanation:
      "The card says 1.0, and 1.0 renamed JSON-RPC methods to PascalCase, so a 0.x client's method names are unknown. Retries or a different binding do not fix a protocol version mismatch.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-a2a-mcp-relationship",
    lectures: [17],
    tags: ["mcp-vs-function-calling-vs-a2a"],
    type: "mcq",
    prompt: "Which statement correctly describes how function calling and MCP relate in an agent that uses MCP tools?",
    answer:
      "The model still emits a tool call through the provider's function-calling interface; MCP standardizes how the host discovers and executes that tool on a server",
    options: [
      "The model still emits a tool call through the provider's function-calling interface; MCP standardizes how the host discovers and executes that tool on a server",
      "MCP replaces function calling: the model speaks JSON-RPC directly to the MCP server",
      "Function calling is for remote tools and MCP is for local tools on the same machine",
      "MCP is an A2A extension that lets one agent call another agent's functions",
    ],
    explanation:
      "Models do not speak MCP; the host translates the model's structured tool call into an MCP tools/call. MCP covers both local (stdio) and remote (Streamable HTTP) servers, and it is separate from A2A.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "agents-a2a-card-trust",
    lectures: [17],
    tags: ["mcp-vs-function-calling-vs-a2a"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"You're about to let your agent delegate work to agents discovered by Agent Card. What do you check?\" Select all that apply.",
    answers: [
      "Fetch the card over TLS from the expected domain and verify its JWS signature if present",
      "Authenticate using the card's declared securitySchemes before sending task data",
      "Treat artifacts returned by the remote agent as untrusted input to your own model",
    ],
    options: [
      "Fetch the card over TLS from the expected domain and verify its JWS signature if present",
      "Authenticate using the card's declared securitySchemes before sending task data",
      "Treat artifacts returned by the remote agent as untrusted input to your own model",
      "Trust the skills list as proof the remote agent can safely perform them",
      "Ask the remote agent to send its internal tool definitions so you can review them",
    ],
    explanation:
      "Cards can be spoofed, auth is declared on the card, and remote outputs can carry injected instructions. A skills list is a claim, not a proof, and A2A agents are opaque by design, so they do not share internal tools.",
    lessonAnchor: "failure-modes",
  },
];
