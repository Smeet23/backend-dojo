import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-multi-tenant-agent-platform-sandboxes",
    lectures: [43],
    tags: ["design-multi-tenant-agent-platform"],
    type: "number",
    prompt:
      "The platform runs 40,000 agent runs a day. 25% of runs execute code, each in its own sandbox that lives 12 minutes on average. Peak load is 3× the daily average. How many sandboxes run concurrently at peak? Give a whole number.",
    answer: 250,
    unit: "sandboxes",
    explanation:
      "40,000 × 25% = 10,000 sandboxes a day. Average concurrency = 10,000 × 12 minutes ÷ 1,440 minutes ≈ 83.3. At 3× peak that is 250 concurrent sandboxes.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-multi-tenant-agent-platform-sandbox-choice",
    lectures: [43],
    tags: ["design-multi-tenant-agent-platform"],
    type: "mcq",
    prompt:
      "Agents from thousands of tenants run model-written Python that you have never reviewed. Each run needs its own environment, and start-up must stay well under a second with a warm pool. Which isolation boundary do you choose?",
    options: [
      "A fresh microVM per run with its own kernel, no network egress by default, and resource limits",
      "A container per run in a shared Kubernetes namespace per tenant",
      "One long-lived container per tenant that all of that tenant's runs share",
      "Run the code in the agent worker process with a restricted Python interpreter",
    ],
    answer: "A fresh microVM per run with its own kernel, no network egress by default, and resource limits",
    explanation:
      "Untrusted multi-tenant code needs a boundary stronger than a shared kernel, and microVMs like Firecracker start fast enough for a per-run VM. Containers and namespaces share the host kernel. A shared per-tenant container leaks state between runs, and in-process sandboxes for Python are routinely escaped.",
    lessonAnchor: "3-the-tool-layer-mcp-gateway-and-sandboxes",
  },
  {
    id: "sd-design-multi-tenant-agent-platform-double-refund",
    lectures: [43],
    tags: ["design-multi-tenant-agent-platform"],
    type: "scenario",
    prompt:
      "A tenant reports that some customers were refunded twice. Traces show the 'issue_refund' activity timed out after 30 s, was retried, and both attempts reached the payment API. The payment API logs show the first call succeeded after 32 s.",
    fields: [
      {
        label: "Cause",
        options: [
          "The retried activity sent a new request without an idempotency key, so the payment API treated it as a second refund",
          "The workflow replayed from history and re-executed every completed activity",
          "The LLM decided to call the refund tool twice",
        ],
        answer:
          "The retried activity sent a new request without an idempotency key, so the payment API treated it as a second refund",
      },
      {
        label: "Fix",
        options: [
          "Send run_id plus step_index as the idempotency key on every side-effecting call, and set the activity timeout above the API's p99",
          "Disable retries on all activities",
          "Move refunds out of the workflow into a cron job",
        ],
        answer:
          "Send run_id plus step_index as the idempotency key on every side-effecting call, and set the activity timeout above the API's p99",
      },
    ],
    explanation:
      "A timeout doesn't mean the call failed. The first refund landed after the activity gave up. A stable idempotency key makes the retry safe, and a realistic timeout avoids needless retries. Replay skips completed activities, and disabling retries trades duplicates for lost work.",
    lessonAnchor: "2-durable-runs",
  },
  {
    id: "sd-design-multi-tenant-agent-platform-mcp-gateway",
    lectures: [43],
    tags: ["design-multi-tenant-agent-platform"],
    type: "multiple",
    prompt: "Why do agents call tenant MCP servers through a platform MCP gateway? Select all that apply.",
    options: [
      "The gateway holds OAuth tokens and attaches them per call, so secrets never enter the model's context or the sandbox",
      "It hashes approved tool definitions and disables a tool whose description changes until it is re-approved",
      "It enforces per-tool scopes and argument validation outside the model, on every call",
      "MCP requires a gateway because servers cannot authenticate clients on their own",
      "It removes the need for human approvals, because every tool call is already logged",
    ],
    answers: [
      "The gateway holds OAuth tokens and attaches them per call, so secrets never enter the model's context or the sandbox",
      "It hashes approved tool definitions and disables a tool whose description changes until it is re-approved",
      "It enforces per-tool scopes and argument validation outside the model, on every call",
    ],
    explanation:
      "Token custody, definition pinning against rug pulls, and policy enforcement are the platform's reasons for a gateway. MCP servers can act as OAuth resource servers themselves, so the protocol doesn't require one. Logging records what happened, but it doesn't replace approval for consequential actions.",
    lessonAnchor: "3-the-tool-layer-mcp-gateway-and-sandboxes",
  },
  {
    id: "sd-design-multi-tenant-agent-platform-trifecta",
    lectures: [43],
    tags: ["design-multi-tenant-agent-platform"],
    type: "scenario",
    prompt:
      "A tenant builds an agent that reads inbound customer emails, looks up account details in their CRM, and has a 'send_email' tool to reply. The interviewer asks what the platform's policy engine should require.",
    fields: [
      {
        label: "Risk",
        options: [
          "It combines untrusted input, private data and an external send channel, so an injected email could exfiltrate CRM data",
          "Email is slow, so the run might exceed its wall-time budget",
          "The CRM lookup may return stale data",
        ],
        answer:
          "It combines untrusted input, private data and an external send channel, so an injected email could exfiltrate CRM data",
      },
      {
        label: "Policy",
        options: [
          "Require human approval of the raw outgoing email, or restrict send_email to the original sender with templated content",
          "Add a system-prompt line telling the agent never to reveal account data",
          "Allow it, but log every sent email for weekly review",
        ],
        answer:
          "Require human approval of the raw outgoing email, or restrict send_email to the original sender with templated content",
      },
    ],
    explanation:
      "This is the lethal trifecta: untrusted content, private data and a way to send data out. The platform breaks it outside the model with approval or a narrowed tool. Prompt instructions are not a control, and after-the-fact logs don't stop the leak.",
    lessonAnchor: "4-evaluation-plan-and-guardrails",
  },
];
