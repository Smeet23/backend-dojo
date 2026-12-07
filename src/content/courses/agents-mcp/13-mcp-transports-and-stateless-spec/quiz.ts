import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-mcp-transports-mrtr-post-count",
    lectures: [13],
    tags: ["mcp-transports-and-stateless-spec"],
    type: "number",
    prompt:
      "An agent talks to a 2026-07-28 MCP server over Streamable HTTP. It calls server/discover once, then makes 30 tools/call requests. Four of those calls return resultType \"input_required\" exactly once each, and the client retries each of them once with inputResponses, which then complete. No notifications or subscriptions are used. How many HTTP POST requests does the client send in total? Answer as a whole number.",
    answer: 35,
    unit: "POSTs",
    explanation:
      "Every JSON-RPC message is its own POST: 1 server/discover + 30 tools/call + 4 retries carrying inputResponses = 35. Under Multi Round-Trip Requests the server never sends its own request; the client re-issues the original call with a new id.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-mcp-transports-pick-transport",
    lectures: [13],
    tags: ["mcp-transports-and-stateless-spec"],
    type: "mcq",
    prompt:
      "You are shipping an MCP server that lets 2,000 employees query the company wiki from several different AI hosts. It runs on Kubernetes behind your standard load balancer, and you are targeting the 2026-07-28 spec. Which design fits?",
    answer: "Streamable HTTP on a single /mcp endpoint, stateless replicas behind round-robin load balancing, OAuth in front",
    options: [
      "Streamable HTTP on a single /mcp endpoint, stateless replicas behind round-robin load balancing, OAuth in front",
      "Streamable HTTP with sticky sessions keyed on Mcp-Session-Id and a Redis session store",
      "The HTTP+SSE transport with a GET event stream per user, since hosts already support it",
      "A stdio server distributed to each employee's laptop, which calls the wiki API with a shared service token",
    ],
    explanation:
      "Under 2026-07-28 every request is self-contained, so replicas need no affinity and a plain load balancer works. Mcp-Session-Id no longer exists, HTTP+SSE is deprecated, and a stdio server with a shared token on every laptop loses per-user authorization and central updates.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-mcp-transports-stdio-broken",
    lectures: [13],
    tags: ["mcp-transports-and-stateless-spec"],
    type: "scenario",
    prompt:
      "A local stdio MCP server works when you run its functions in a unit test. Inside the desktop host it connects, then the host drops the connection with a parse error the first time a tool runs. The tool's code contains print(f\"fetched {len(rows)} rows\").",
    fields: [
      {
        label: "Cause",
        options: [
          "The print writes a non-JSON line to stdout, which is reserved for MCP messages",
          "The tool returns too many rows for the stdio buffer",
          "The host expected an Mcp-Session-Id that the server never sent",
        ],
        answer: "The print writes a non-JSON line to stdout, which is reserved for MCP messages",
      },
      {
        label: "Fix",
        options: [
          "Log with the logging module to stderr and keep stdout for protocol messages only",
          "Switch to protocol-level logging with notifications/message for every log line",
          "Flush stdout after each print so the line arrives as one message",
        ],
        answer: "Log with the logging module to stderr and keep stdout for protocol messages only",
      },
    ],
    explanation:
      "The stdio transport forbids writing anything to stdout that is not a valid MCP message; stderr is for logs. Flushing still sends a non-JSON line. Protocol-level Logging is deprecated in 2026-07-28, and stdio has no sessions.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-mcp-transports-what-changed",
    lectures: [13],
    tags: ["mcp-transports-and-stateless-spec"],
    type: "mcq",
    prompt: "Which statement about the 2026-07-28 MCP spec is accurate?",
    answer:
      "It removed the initialize handshake and Mcp-Session-Id, and every request carries its protocol version and client capabilities in _meta",
    options: [
      "It removed the initialize handshake and Mcp-Session-Id, and every request carries its protocol version and client capabilities in _meta",
      "It replaced HTTP+SSE with Streamable HTTP and introduced the Mcp-Session-Id header for load balancing",
      "It made SSE streams resumable with Last-Event-ID so a dropped tool call continues where it stopped",
      "It moved sampling into the core so servers can request completions without a session",
    ],
    explanation:
      "2026-07-28 made the core stateless: no handshake, no sessions, version and capabilities per request. Streamable HTTP replaced HTTP+SSE back in 2025-03-26, resumability was removed rather than added, and sampling was deprecated.",
    lessonAnchor: "what-changed-between-spec-versions",
  },
  {
    id: "agents-mcp-transports-deprecated",
    lectures: [13],
    tags: ["mcp-transports-and-stateless-spec"],
    type: "multiple",
    prompt:
      "An interviewer asks which features the 2026-07-28 spec marked Deprecated (still present, scheduled for removal). Select all that apply.",
    answers: [
      "Sampling",
      "Roots",
      "The HTTP+SSE transport",
      "Dynamic Client Registration",
    ],
    options: [
      "Sampling",
      "Roots",
      "The HTTP+SSE transport",
      "Dynamic Client Registration",
      "Elicitation",
      "Streamable HTTP",
    ],
    explanation:
      "The changelog deprecates Roots, Sampling and Logging, reclassifies HTTP+SSE as Deprecated, and deprecates Dynamic Client Registration in favor of Client ID Metadata Documents. Elicitation remains the active client feature, and Streamable HTTP is the current remote transport.",
    lessonAnchor: "what-changed-between-spec-versions",
  },
];
