import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-guardrails-retry-odds",
    lectures: [20],
    tags: ["input-and-output-guardrails"],
    type: "number",
    prompt:
      "A vendor's injection classifier catches 97% of attack attempts. Assume each attempt is independent. An attacker tries 30 variants. What is the probability, as a percentage rounded to the nearest whole number, that at least one gets through?",
    answer: 60,
    unit: "%",
    explanation:
      "1 − 0.97^30 ≈ 1 − 0.401 = 0.599, so about 60%. A per-attempt catch rate that sounds high still loses to a patient attacker, which is why classifiers are a layer and not the guarantee.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-guardrails-image-exfil-fix",
    lectures: [20],
    tags: ["input-and-output-guardrails"],
    type: "mcq",
    prompt:
      "Your chat UI renders model markdown. Red-teamers show that a poisoned document makes the model emit an image whose URL carries conversation data. Users need to keep seeing images from your own CDN. Which fix is most reliable?",
    answer:
      "Strip images and links to non-allowlisted hosts in the renderer, and set a CSP img-src that only allows your own origins",
    options: [
      "Strip images and links to non-allowlisted hosts in the renderer, and set a CSP img-src that only allows your own origins",
      "Add an instruction to the system prompt forbidding the model from outputting images",
      "Run an injection classifier on every retrieved document before it enters context",
      "Run an LLM-as-judge on each reply to decide whether any image looks suspicious",
    ],
    explanation:
      "The leak happens when the browser fetches the URL, so deterministic controls at render time and in the CSP close it regardless of what the model writes. Prompt rules, input classifiers and judges are probabilistic and can be bypassed.",
    lessonAnchor: "example",
  },
  {
    id: "agents-guardrails-pii-traces",
    lectures: [20],
    tags: ["input-and-output-guardrails"],
    type: "scenario",
    prompt:
      "A compliance review finds full customer emails, phone numbers and Aadhaar numbers in your third-party tracing vendor, going back 11 months. Your app redacts PII in the final answer shown to users. Spans capture prompts, retrieved chunks and tool results.",
    fields: [
      {
        label: "Why did PII reach the vendor?",
        options: [
          "Redaction ran only on the user-facing output, while spans exported raw prompts, chunks and tool results",
          "The model memorized the PII and repeated it in later answers",
          "The tracing vendor scraped the production database directly",
        ],
        answer:
          "Redaction ran only on the user-facing output, while spans exported raw prompts, chunks and tool results",
      },
      {
        label: "Best next step",
        options: [
          "Add redaction in the logging layer or an OpenTelemetry Collector processor before export, purge old spans, and shorten retention",
          "Ask the model to avoid repeating personal data in its reasoning",
          "Turn off tracing for all LLM calls",
        ],
        answer:
          "Add redaction in the logging layer or an OpenTelemetry Collector processor before export, purge old spans, and shorten retention",
      },
    ],
    explanation:
      "Telemetry is a separate data path from the reply, so it needs its own redaction before data leaves your boundary. Turning tracing off loses debugging, and prompting the model does not touch what the tracer records.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-guardrails-schema-limits",
    lectures: [20],
    tags: ["input-and-output-guardrails"],
    type: "mcq",
    prompt:
      "A refund agent's tool call passes JSON Schema validation: order_id is a string and amount is a positive number. Why is that not enough before executing it?",
    answer:
      "A schema checks shape, not whether the amount fits the order or the caller is authorized, so business rules and authorization must run too",
    options: [
      "A schema checks shape, not whether the amount fits the order or the caller is authorized, so business rules and authorization must run too",
      "JSON Schema cannot express numeric ranges, so the amount was never checked",
      "Provider structured outputs already guarantee correct values, so the extra validation is redundant",
      "Schema validation only works on the user's input, not on model output",
    ],
    explanation:
      "Valid structure says nothing about correctness or permission: an injected but well-formed refund still validates. JSON Schema can express ranges, structured outputs guarantee format rather than truth, and schemas apply to outputs too.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-guardrails-layers",
    lectures: [20],
    tags: ["input-and-output-guardrails"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"Your agent streams answers and can call a send_invoice tool. Which guardrail choices are sound?\" Select all that apply.",
    answers: [
      "Validate send_invoice arguments against schema, business rules and the user's permissions before executing",
      "Sanitize links and images in the client renderer, since streamed tokens reach the browser before server-side checks finish",
      "Run the injection classifier blocking, not in parallel, before the agent can call side-effect tools",
    ],
    options: [
      "Validate send_invoice arguments against schema, business rules and the user's permissions before executing",
      "Sanitize links and images in the client renderer, since streamed tokens reach the browser before server-side checks finish",
      "Run the injection classifier blocking, not in parallel, before the agent can call side-effect tools",
      "Rely on the output moderation check on the final answer to stop a bad send_invoice call",
      "Stack two injection classifiers so the miss rate multiplies to near zero",
    ],
    explanation:
      "Tool-call validation, client-side sanitizing and blocking checks before side effects all act before harm. A final-answer check runs after the tool already fired, and stacked classifiers tend to miss the same attacks, so the product overstates the gain.",
    lessonAnchor: "under-the-hood",
  },
];
