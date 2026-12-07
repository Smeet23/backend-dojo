import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-conversations-and-multi-tenancy-history-fit",
    lectures: [4],
    tags: ["conversations-and-multi-tenancy"],
    type: "number",
    prompt:
      "Your prompt has a fixed history budget of 6,000 tokens. The system prompt and retrieved context are budgeted separately. Each turn (one user message plus one assistant reply) averages 400 tokens, using the provider-reported counts stored on each message. How many of the most recent full turns fit in the history budget? Give a whole number.",
    answer: 15,
    unit: "turns",
    explanation:
      "6,000 ÷ 400 = 15 turns. Older turns are replaced by a stored summary. Stored per-message token counts let you do this sum without re-tokenizing the history on every request.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "shipping-conversations-and-multi-tenancy-isolation-model",
    lectures: [4],
    tags: ["conversations-and-multi-tenancy"],
    type: "mcq",
    prompt:
      "You are launching a B2B assistant expected to reach 2,000 small business tenants in the first year. No tenant has data residency or dedicated-encryption requirements yet. The team is four engineers. Which isolation model do you start with?",
    answer: "Shared tables with tenant_id on every row and Postgres row-level security",
    options: [
      "Shared tables with tenant_id on every row and Postgres row-level security",
      "A separate Postgres schema for each tenant",
      "A separate database for each tenant",
      "Shared tables with tenant_id filters added by the ORM, without database policies",
    ],
    explanation:
      "Thousands of small tenants make per-schema or per-database setups costly to migrate and operate. Shared tables with RLS are cheap and have the database enforce isolation. ORM filters alone leak data the first time a query skips the scope.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-conversations-and-multi-tenancy-pool-leak",
    lectures: [4],
    tags: ["conversations-and-multi-tenancy"],
    type: "scenario",
    prompt:
      "After moving to PgBouncer in transaction pooling mode, a few users intermittently see another company's conversation titles. RLS is enabled. Each request runs SET app.tenant_id = '<id>' as its own statement right after getting a connection, then runs its queries.",
    fields: [
      {
        label: "Cause",
        options: [
          "The session-level SET runs on one server connection while later statements in the request can run on a connection still carrying another request's tenant",
          "RLS policies don't apply to SELECT queries, only to INSERT and UPDATE",
          "PgBouncer strips the WHERE clause from queries in transaction mode",
        ],
        answer: "The session-level SET runs on one server connection while later statements in the request can run on a connection still carrying another request's tenant",
      },
      {
        label: "Fix",
        options: [
          "Run set_config('app.tenant_id', id, true) inside the same transaction as the queries, so the setting is transaction-local",
          "Switch PgBouncer to statement pooling so every statement gets a fresh connection",
          "Disable RLS and add tenant_id filters to every query instead",
        ],
        answer: "Run set_config('app.tenant_id', id, true) inside the same transaction as the queries, so the setting is transaction-local",
      },
    ],
    explanation:
      "In transaction pooling, a statement outside a transaction can land on any server connection, and session settings persist on that connection for the next client. A transaction-local setting lives and dies with the queries that use it. RLS does apply to SELECT through the USING clause.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-conversations-and-multi-tenancy-cursor",
    lectures: [4],
    tags: ["conversations-and-multi-tenancy"],
    type: "mcq",
    prompt:
      "Why is a keyset cursor (WHERE seq < :cursor ORDER BY seq DESC LIMIT n) better than OFFSET for paging a conversation's history?",
    answer: "It reads only the rows it returns through the index and stays stable when new messages are appended",
    options: [
      "It reads only the rows it returns through the index and stays stable when new messages are appended",
      "OFFSET is not supported together with ORDER BY in Postgres",
      "Cursors cache the full result set on the server between requests",
      "Cursors let the client jump directly to any page number",
    ],
    explanation:
      "OFFSET scans and throws away every skipped row, and new messages shift page boundaries, causing duplicates or gaps. A keyset cursor seeks directly via the index. It holds no server-side state, and it trades away page-number jumps, which chat history does not need.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-conversations-and-multi-tenancy-quota-design",
    lectures: [4],
    tags: ["conversations-and-multi-tenancy"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"One tenant's script used most of your provider token limit and everyone else got 429s. Design the fix.\" Select all parts of a good answer.",
    answers: [
      "A per-tenant token bucket for requests and tokens per minute, checked before each provider call",
      "A per-tenant usage ledger recording the provider-reported tokens for daily or monthly budgets",
      "A global limit below the provider's TPM so the sum of tenant bursts cannot exceed it",
    ],
    options: [
      "A per-tenant token bucket for requests and tokens per minute, checked before each provider call",
      "A per-tenant usage ledger recording the provider-reported tokens for daily or monthly budgets",
      "A global limit below the provider's TPM so the sum of tenant bursts cannot exceed it",
      "More SDK retries so other tenants' requests survive the 429s",
      "Estimating each tenant's usage with a local tokenizer and billing on that instead of provider usage",
    ],
    explanation:
      "Per-tenant rate buckets stop one tenant hogging capacity, a ledger enforces budgets with the numbers you are billed on, and a global cap keeps the fleet under the provider limit. Extra retries add load during the overload, and a local tokenizer can disagree with the provider's count.",
    lessonAnchor: "under-the-hood",
  },
];
