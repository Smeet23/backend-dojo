import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-structured-outputs-retry-budget",
    lectures: [11],
    tags: ["structured-outputs"],
    type: "number",
    prompt: "A prompted-JSON pipeline fails schema validation on 10% of attempts, independently. Each request gets up to 3 attempts and stops at the first valid one. How many model calls do you expect for 10,000 requests? Answer as a whole number.",
    answer: 11100,
    unit: "calls",
    explanation: "Expected calls per request are 1 + p + p² = 1 + 0.1 + 0.01 = 1.11. Across 10,000 requests that is 11,100 calls, and only 10,000 × 0.1³ = 10 requests fail all three attempts.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-structured-outputs-pick-the-interface",
    lectures: [11],
    tags: ["structured-outputs"],
    type: "mcq",
    prompt: "A support agent may look up an order, issue a refund, or just reply. Each action needs typed arguments. A separate nightly job classifies every ticket into one of five categories. Which setup fits both?",
    answer: "Strict tool calling for the agent, and a strict response schema with an enum for the nightly classifier",
    options: [
      "Strict tool calling for the agent, and a strict response schema with an enum for the nightly classifier",
      "JSON mode for both, since valid JSON is what the code needs",
      "A strict response schema for the agent that always fills all three actions' fields, and tool calling for the classifier",
      "Prompted JSON for both, with a regex that extracts the fields afterwards",
    ],
    explanation: "Tool calling lets the model choose whether and which action to take with typed arguments. A fixed classification is one shape every time, which is what a response schema is for. JSON mode would not enforce the enum.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-structured-outputs-debug-cutoff",
    lectures: [11],
    tags: ["structured-outputs"],
    type: "scenario",
    prompt: "You use a strict schema. About 2% of responses fail to parse. All failures have finish_reason = \"length\", and they come from long documents where the summary field is very long.",
    fields: [
      {
        label: "What is the most likely cause?",
        options: [
          "The output hit max_tokens, so the JSON was cut off mid-object",
          "Strict mode only enforces the schema on short documents",
          "The schema compiler failed on the long input",
        ],
        answer: "The output hit max_tokens, so the JSON was cut off mid-object",
      },
      {
        label: "What is the best next step?",
        options: [
          "Switch to JSON mode so the output always parses",
          "Raise max_tokens and cap the summary length, then recheck the failure rate",
          "Retry the same request with the same settings until it parses",
        ],
        answer: "Raise max_tokens and cap the summary length, then recheck the failure rate",
      },
    ],
    explanation: "Constrained decoding cannot finish a document the token limit cuts off. finish_reason = length points straight at max_tokens, and JSON mode has the same limit.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-structured-outputs-how-it-guarantees",
    lectures: [11],
    tags: ["structured-outputs"],
    type: "mcq",
    prompt: "How does strict-schema structured output guarantee that the response matches the schema?",
    answer: "At each step the engine masks the logits of tokens that would make the output invalid, so only valid continuations can be sampled",
    options: [
      "At each step the engine masks the logits of tokens that would make the output invalid, so only valid continuations can be sampled",
      "The server validates the finished output and silently regenerates until it passes",
      "The model was fine-tuned on JSON, so it almost never makes format errors",
      "The schema is added to the system prompt, which the model is required to obey",
    ],
    explanation: "Constrained decoding edits the token distribution during generation using a grammar or FSM. Fine-tuning and prompting raise the odds but guarantee nothing, and validate-and-retry is a separate, weaker loop.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-structured-outputs-field-order",
    lectures: [11],
    tags: ["structured-outputs"],
    type: "scenario",
    prompt: "A team moved a classifier from free text with step-by-step reasoning to a strict schema {\"label\", \"reasoning\"}. Accuracy dropped on the same eval set. The interviewer asks what you would change.",
    fields: [
      {
        label: "Why did accuracy most likely drop?",
        options: [
          "The model writes keys in order, so it commits to the label before any reasoning",
          "Constrained decoding lowers the sampling temperature",
          "JSON keys use more tokens than free text, so the context ran out",
        ],
        answer: "The model writes keys in order, so it commits to the label before any reasoning",
      },
      {
        label: "What change do you test first?",
        options: [
          "Reorder the schema to {\"reasoning\", \"label\"} and rerun the eval",
          "Remove the reasoning field to save tokens",
          "Drop strict mode and parse free text with a regex",
        ],
        answer: "Reorder the schema to {\"reasoning\", \"label\"} and rerun the eval",
      },
    ],
    explanation: "Decoding is autoregressive, so an answer field placed first is chosen without the reasoning that follows it. Putting reasoning first restores chain-of-thought inside the schema.",
    lessonAnchor: "under-the-hood",
  },
];
