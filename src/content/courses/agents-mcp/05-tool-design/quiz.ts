import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-tool-design-definition-tokens",
    lectures: [5],
    tags: ["tool-design"],
    type: "number",
    prompt:
      "An agent loads 40 tool definitions averaging 700 tokens each, and a typical session makes 20 model calls. All definitions are sent on every call. How many input tokens per session go to tool definitions alone? Answer in thousands of tokens, as a whole number.",
    answer: 560,
    unit: "K tokens",
    explanation:
      "40 × 700 = 28,000 tokens per call, and × 20 calls = 560,000 tokens, so 560 thousand. Prompt caching can cut the price of that prefix, but the 28K tokens still occupy context on every call.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-tool-design-contacts-tool",
    lectures: [5],
    tags: ["tool-design"],
    type: "mcq",
    prompt:
      "Your agent must find a specific customer and log a call against them. The CRM has 120,000 contacts. Which tool design gives the best accuracy and token use?",
    answer: "crm_search_contacts(query, limit ≤ 20, response_format) returning ids and names, plus crm_log_activity(contact_id, ...)",
    options: [
      "crm_search_contacts(query, limit ≤ 20, response_format) returning ids and names, plus crm_log_activity(contact_id, ...)",
      "list_contacts(page) returning 300 full contact records per page, plus log_activity(contact_id, ...)",
      "One crm(action, payload) tool whose description lists every CRM operation",
      "One tool per CRM REST endpoint, so the agent can combine them however it needs",
    ],
    explanation:
      "A search tool returns only the few matches the agent needs, and a separate write tool keeps approvals clean. Paging through lists floods context, a do-everything tool makes the model guess an action vocabulary, and endpoint-per-tool sets bloat definitions and confuse selection.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-tool-design-422-retries",
    lectures: [5],
    tags: ["tool-design"],
    type: "scenario",
    prompt:
      "Traces show create_invoice failing with \"422 Unprocessable Entity\" and the agent retrying it 4 to 6 times with slightly different arguments before giving up. The tool's schema has a free-text currency field, and the API accepts only ISO 4217 codes such as INR and USD. The model often sends \"rupees\" or \"Rs\".",
    fields: [
      {
        label: "Root cause",
        options: [
          "The interface allows invalid values and the error doesn't say what is valid, so the model guesses",
          "The model is too small to know ISO 4217 currency codes",
          "The step limit is too high, which lets the model keep retrying",
        ],
        answer: "The interface allows invalid values and the error doesn't say what is valid, so the model guesses",
      },
      {
        label: "Best fix",
        options: [
          "Make currency an enum of supported codes with strict mode, and return errors naming the bad field and valid values",
          "Add 'use ISO currency codes' to the system prompt and keep the free-text field",
          "Catch the 422 in the tool and retry the API call with the same arguments three times",
        ],
        answer: "Make currency an enum of supported codes with strict mode, and return errors naming the bad field and valid values",
      },
    ],
    explanation:
      "Poka-yoke the parameter so wrong values can't be expressed, and make any remaining error actionable. Prompt reminders help less than a schema constraint, and retrying identical invalid arguments can never succeed.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-tool-design-caching-misconception",
    lectures: [5],
    tags: ["tool-design"],
    type: "mcq",
    prompt:
      "A teammate says: \"We cache the prompt prefix, so adding 30 more MCP tools is free.\" What is the best correction?",
    answer: "Caching lowers the price of repeated definitions, but they still fill the context window and make tool selection harder",
    options: [
      "Caching lowers the price of repeated definitions, but they still fill the context window and make tool selection harder",
      "Correct: cached tokens neither cost money nor count toward the context window",
      "Caching doesn't apply to tool definitions, only to the system prompt",
      "Tool definitions are sent once per conversation, so their count never matters after the first turn",
    ],
    explanation:
      "Cached input is cheaper but still sits in context on every call, and more similar tools lower selection accuracy. Tool definitions are part of the cacheable prefix and are sent with every request, which is why deferred loading and routing exist.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-tool-design-poka-yoke",
    lectures: [5],
    tags: ["tool-design"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"Give examples of poka-yoke changes to an agent's tools.\" Which of these qualify? Select all that apply.",
    answers: [
      "Require absolute file paths instead of relative ones",
      "Replace a free-text status argument with an enum of allowed values",
      "Derive the acting user from the authenticated session instead of a user_id argument",
      "Require an idempotency key on the charge_card tool so retries can't double-charge",
    ],
    options: [
      "Require absolute file paths instead of relative ones",
      "Replace a free-text status argument with an enum of allowed values",
      "Derive the acting user from the authenticated session instead of a user_id argument",
      "Require an idempotency key on the charge_card tool so retries can't double-charge",
      "Add 'be careful with file paths' in bold to the system prompt",
      "Return full stack traces so the model can see exactly what went wrong",
    ],
    explanation:
      "Poka-yoke changes the interface so a class of mistakes becomes impossible or harmless. Prompt warnings leave the mistake possible, and stack traces are noise that wastes tokens rather than preventing errors.",
    lessonAnchor: "what-it-means",
  },
];
