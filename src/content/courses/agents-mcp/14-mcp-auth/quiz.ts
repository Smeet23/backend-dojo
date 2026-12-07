import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-mcp-auth-refresh-count",
    lectures: [14],
    tags: ["mcp-auth"],
    type: "number",
    prompt:
      "An agent holds a connection to a remote MCP server for an 8-hour run. The authorization server issues 15-minute access tokens. The first token comes from the authorization code flow, and the client refreshes exactly when each token expires. How many refresh-token exchanges does the client make during the run? Answer as a whole number.",
    answer: 31,
    unit: "refreshes",
    explanation:
      "8 hours = 480 minutes, and 480 ÷ 15 = 32 access tokens cover the run. The first comes from the code exchange, so 32 − 1 = 31 come from refreshes. Short lifetimes bound the damage of a leaked token at the cost of more token-endpoint calls.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-mcp-auth-registration-choice",
    lectures: [14],
    tags: ["mcp-auth"],
    type: "mcq",
    prompt:
      "You are building an MCP client that users can point at any remote MCP server on the internet. The client has no prior relationship with those servers' authorization servers. A target AS's metadata includes client_id_metadata_document_supported: true and also a registration_endpoint. Following the 2026-07-28 spec, how should the client get a client ID?",
    answer: "Use a Client ID Metadata Document: an HTTPS URL to a JSON document the client hosts, used as the client_id",
    options: [
      "Use a Client ID Metadata Document: an HTTPS URL to a JSON document the client hosts, used as the client_id",
      "Call the registration_endpoint with Dynamic Client Registration, since the AS offers it",
      "Ask every user to register an OAuth app with the AS and paste in the client ID",
      "Reuse the client ID you already registered with a different authorization server",
    ],
    explanation:
      "With no pre-registration, the priority order puts CIMD before DCR when the AS supports it, and DCR is deprecated as of 2026-07-28. Manual entry is the last resort. Client IDs from DCR or pre-registration are bound to the AS that issued them and must not be reused elsewhere.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-mcp-auth-passthrough-incident",
    lectures: [14],
    tags: ["mcp-auth"],
    type: "scenario",
    prompt:
      "Your remote Jira MCP server forwards the bearer token it receives from MCP clients directly to the Jira API. A security review shows tokens issued to an unrelated internal app also work through your server, and Jira's audit log attributes every action to that app rather than to your server.",
    fields: [
      {
        label: "What is wrong",
        options: [
          "Token passthrough: the server skips audience validation and forwards tokens not issued for it",
          "The client forgot PKCE, so the token was intercepted in transit",
          "The server should have put the token in the query string so Jira could log it",
        ],
        answer: "Token passthrough: the server skips audience validation and forwards tokens not issued for it",
      },
      {
        label: "Fix",
        options: [
          "Accept only tokens whose audience is this MCP server, and call Jira with a separate per-user token from Jira's own OAuth flow",
          "Keep forwarding the token but add a rate limit on the MCP server",
          "Switch the server to stdio so tokens never cross the network",
        ],
        answer:
          "Accept only tokens whose audience is this MCP server, and call Jira with a separate per-user token from Jira's own OAuth flow",
      },
    ],
    explanation:
      "The spec says MCP servers must only accept tokens issued for them and must not pass them through upstream. Forwarding breaks the audience boundary and the audit trail. PKCE protects the code exchange, not this; tokens never go in query strings; and a remote multi-user server cannot become stdio.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-mcp-auth-resource-param",
    lectures: [14],
    tags: ["mcp-auth"],
    type: "mcq",
    prompt: "Why must an MCP client send the RFC 8707 resource parameter in both the authorization request and the token request?",
    answer:
      "So the authorization server can issue a token whose audience is that specific MCP server, which the server then checks",
    options: [
      "So the authorization server can issue a token whose audience is that specific MCP server, which the server then checks",
      "So the MCP server can find the authorization server, which it cannot do without the parameter",
      "So the token can be reused across all MCP servers registered with the same authorization server",
      "So the authorization server can skip PKCE for clients that identify their target",
    ],
    explanation:
      "Resource indicators bind the token to one audience, so a token stolen from or sent to one server is useless at another. Discovery uses protected resource metadata, not this parameter. Cross-server reuse is exactly what it prevents, and PKCE stays mandatory.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-mcp-auth-flow-order",
    lectures: [14],
    tags: ["mcp-auth"],
    type: "order",
    prompt:
      "An interviewer asks you to walk through how an MCP client first gets access to a protected remote MCP server. Put the steps in order.",
    steps: [
      "Send an MCP request without a token and receive 401 with a WWW-Authenticate resource_metadata URL",
      "Fetch the protected resource metadata and read authorization_servers",
      "Fetch the authorization server's metadata and confirm PKCE support",
      "Obtain a client ID, preferring pre-registration, then a Client ID Metadata Document",
      "Send the user to authorize with a PKCE challenge and the resource parameter",
      "Validate iss, then exchange the code with the code_verifier and resource for an access token",
      "Call the MCP server with Authorization: Bearer on every request",
    ],
    explanation:
      "Discovery runs from the MCP server to its metadata to the authorization server's metadata. Registration happens before the authorization request, which carries PKCE and resource. The client checks iss before redeeming the code, then sends the bearer token on every request.",
    lessonAnchor: "example",
  },
];
