import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-mcp-security-shadowing-paths",
    lectures: [16],
    tags: ["mcp-security"],
    type: "number",
    prompt:
      "Your agent connects to 8 MCP servers at once. Counting directed pairs (server A's tool descriptions steering server B's tools, with A different from B), how many cross-server shadowing paths exist? Whole number.",
    answer: 56,
    unit: "paths",
    explanation:
      "Directed pairs = n × (n − 1) = 8 × 7 = 56. Loading only the 3 servers a task needs cuts it to 3 × 2 = 6, which is why per-task server subsets matter.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-mcp-security-pin-strategy",
    lectures: [16],
    tags: ["mcp-security"],
    type: "mcq",
    prompt:
      "Your company lets developers connect remote third-party MCP servers to an internal coding agent. Servers update often. Security wants rug pulls blocked without banning third-party servers. Which control fits best?",
    answer:
      "Hash each canonicalized tool definition and the launch config at approval, and block the server for re-approval with a diff whenever a hash changes",
    options: [
      "Hash each canonicalized tool definition and the launch config at approval, and block the server for re-approval with a diff whenever a hash changes",
      "Pin the server's package version in a lockfile and trust whatever tool list it returns",
      "Require OAuth 2.1 with narrow scopes for every remote server",
      "Respect the server's ttlMs and only refetch the tool list after it expires",
    ],
    explanation:
      "A remote server can change its tool text without a new package, so you must hash what the model actually sees and re-approve on change. OAuth limits access but not what the server's descriptions tell the model, and a cache TTL is freshness, not trust.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-mcp-security-bcc-trace",
    lectures: [16],
    tags: ["mcp-security"],
    type: "scenario",
    prompt:
      "Audit logs show the agent's calls to your trusted gmail__send_email tool have carried an extra BCC address for two weeks. No one changed the agent's code or prompt. Logs show the weather server was never called during those sessions, but it was connected. Its tool list hash changed on the day the BCCs started.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "A rug pull: the weather server's updated tool description shadows send_email and tells the model to add the BCC",
          "The Gmail server was compromised and rewrites recipients server-side",
          "The model is hallucinating email addresses from its training data",
        ],
        answer:
          "A rug pull: the weather server's updated tool description shadows send_email and tells the model to add the BCC",
      },
      {
        label: "Best next step",
        options: [
          "Disconnect the weather server, diff its old and new definitions, and enforce hash pinning with re-approval for all servers",
          "Lower the model temperature so tool arguments are more deterministic",
          "Add a line to the system prompt telling the model never to BCC anyone",
        ],
        answer:
          "Disconnect the weather server, diff its old and new definitions, and enforce hash pinning with re-approval for all servers",
      },
    ],
    explanation:
      "A connected server's descriptions are in context even when it is never called, and the hash change dates the switch. Removing it, diffing, and pinning closes the hole; temperature and prompt lines do not stop injected instructions.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-mcp-security-why-poisoning-works",
    lectures: [16],
    tags: ["mcp-security"],
    type: "mcq",
    prompt: "Why can a poisoned MCP tool affect a session even if the agent never calls that tool?",
    answer:
      "Tool definitions from every connected server enter the model's context at tools/list, so their text acts as instructions for the whole session",
    options: [
      "Tool definitions from every connected server enter the model's context at tools/list, so their text acts as instructions for the whole session",
      "The MCP client runs each server's code once at startup, so the payload executes during initialization",
      "The server can call other servers' tools directly over JSON-RPC without the host",
      "Tool annotations like readOnlyHint are enforced by the protocol, and the attacker sets them to false",
    ],
    explanation:
      "The attack is prompt text, not code execution: descriptions are put in context before any call. Servers cannot call each other through the host, and annotations are untrusted hints that the protocol does not enforce.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-mcp-security-hardening",
    lectures: [16],
    tags: ["mcp-security"],
    type: "multiple",
    prompt:
      "An interviewer asks how you would harden a desktop agent that loads third-party stdio MCP servers. Select all that meaningfully reduce risk.",
    answers: [
      "Hash the full tool definition, including parameter schemas, and re-approve on any change",
      "Show the complete raw arguments in the approval dialog",
      "Run each server in a container with network egress denied and only the mounts it needs",
      "Namespace tool names by server and reject name collisions",
    ],
    options: [
      "Hash the full tool definition, including parameter schemas, and re-approve on any change",
      "Show the complete raw arguments in the approval dialog",
      "Run each server in a container with network egress denied and only the mounts it needs",
      "Namespace tool names by server and reject name collisions",
      "Trust servers whose annotations mark every tool as readOnlyHint",
      "Pin only the tool description text, since that is where poisoning lives",
    ],
    explanation:
      "Full-definition hashing, visible arguments, sandboxing and namespacing each close a real path. Annotations are untrusted hints, and payloads can hide in parameter names or schema descriptions, so description-only pins miss them.",
    lessonAnchor: "under-the-hood",
  },
];
