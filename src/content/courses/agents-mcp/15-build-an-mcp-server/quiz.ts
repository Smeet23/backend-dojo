import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-build-mcp-server-respawn-cost",
    lectures: [15],
    tags: ["build-an-mcp-server"],
    type: "number",
    prompt:
      "An agent run makes 25 tool calls to a local stdio MCP server that takes 1.2 seconds to start. Your framework adapter opens a fresh connection per tool call, which relaunches the server each time. If you switch to one connection kept open for the whole run, how many seconds of startup time do you save? Round to one decimal place.",
    answer: 28.8,
    unit: "seconds",
    explanation:
      "Per-call launches cost 25 × 1.2 = 30.0 s. One long-lived connection costs a single 1.2 s start. The saving is 30.0 − 1.2 = 28.8 s, before counting any state the server would otherwise lose between calls.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-build-mcp-server-error-choice",
    lectures: [15],
    tags: ["build-an-mcp-server"],
    type: "mcq",
    prompt:
      "Your book_meeting tool receives a date in the past. You want the agent to fix its arguments and retry without a human. With the MCP Python SDK v2, what should the tool do?",
    answer: "Raise ToolError with a message such as \"Date must be in the future; today is 2026-12-07\"",
    options: [
      "Raise ToolError with a message such as \"Date must be in the future; today is 2026-12-07\"",
      "Raise MCPError with INVALID_PARAMS so the client knows the arguments were wrong",
      "Return the string \"Error: date in the past\" as the tool's normal output",
      "Raise a plain ValueError and let the SDK convert it",
    ],
    explanation:
      "ToolError produces a result with isError true and your exact message, which the model can read and act on. MCPError becomes a protocol error the model never sees, a returned string has isError false, and a plain exception gives the model only a generic failure message.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-build-mcp-server-host-env",
    lectures: [15],
    tags: ["build-an-mcp-server"],
    type: "scenario",
    prompt:
      "Your stdio MCP server works when you run it from your shell, where NOTES_API_KEY is exported. When your Python agent launches it with Client(StdioServerParameters(command=\"uv\", args=[\"run\", \"notes_server.py\"])), every get_note call fails with a 401 from the notes API. The server's stderr shows the key is None.",
    fields: [
      {
        label: "Cause",
        options: [
          "The SDK's stdio client starts the child with a minimal environment allow-list, so NOTES_API_KEY is not inherited",
          "The MCP server needs an OAuth token from the client before it can read environment variables",
          "stdio servers cannot make outbound HTTP calls",
        ],
        answer: "The SDK's stdio client starts the child with a minimal environment allow-list, so NOTES_API_KEY is not inherited",
      },
      {
        label: "Fix",
        options: [
          "Pass the key explicitly with env={\"NOTES_API_KEY\": ...} in StdioServerParameters",
          "Add the key to the tool's inputSchema so the model supplies it",
          "Switch the server to Streamable HTTP so it reads the parent's environment",
        ],
        answer: "Pass the key explicitly with env={\"NOTES_API_KEY\": ...} in StdioServerParameters",
      },
    ],
    explanation:
      "The SDK passes only HOME, LOGNAME, PATH, SHELL, TERM and USER on POSIX, and env= merges extra variables on top. The spec says stdio servers take credentials from the environment, not OAuth. Putting a secret in a tool argument hands it to the model.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-build-mcp-server-tool-order",
    lectures: [15],
    tags: ["build-an-mcp-server"],
    type: "mcq",
    prompt:
      "Why does the 2026-07-28 spec say servers SHOULD return tools/list in a deterministic order?",
    answer: "Hosts put tool definitions in the prompt prefix, so a stable order keeps the prefix identical and prompt-cache hits high",
    options: [
      "Hosts put tool definitions in the prompt prefix, so a stable order keeps the prefix identical and prompt-cache hits high",
      "Models always call the first tool in the list, so order decides which tool runs",
      "JSON-RPC requires list results to be sorted alphabetically",
      "Clients match tools/call requests to tools by their index in the list",
    ],
    explanation:
      "Prompt caching only reuses byte-identical prefixes, and tool definitions usually sit near the top of the prompt. Models choose tools by description, JSON-RPC imposes no ordering, and tools/call names the tool rather than an index.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-build-mcp-server-test-plan",
    lectures: [15],
    tags: ["build-an-mcp-server"],
    type: "multiple",
    prompt:
      "An interviewer asks how you would verify your new MCP server before giving it to other teams. Which steps belong in a sound plan? Select all that apply.",
    answers: [
      "In-memory tests with Client(mcp) that assert isError and structured_content for good and bad inputs",
      "Open it in the MCP Inspector to check the generated schemas and error results by hand",
      "Run one end-to-end check through the exact stdio launch command a host will use",
    ],
    options: [
      "In-memory tests with Client(mcp) that assert isError and structured_content for good and bad inputs",
      "Open it in the MCP Inspector to check the generated schemas and error results by hand",
      "Run one end-to-end check through the exact stdio launch command a host will use",
      "Add print statements to every tool so the host shows what happened",
      "Return all failures as plain strings so tests can compare them exactly",
    ],
    explanation:
      "In-memory tests exercise the real protocol without a process, the Inspector shows what a host will see, and an end-to-end launch catches path and environment problems. Printing corrupts stdio, and returning error strings hides failures behind isError false.",
    lessonAnchor: "likely-follow-ups",
  },
];
