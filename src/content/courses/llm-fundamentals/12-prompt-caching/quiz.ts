import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-prompt-caching-read-the-shared-prefix",
    lectures: [12],
    tags: ["prompt-caching"],
    type: "number",
    prompt: "Two requests start with the same 1,500 instruction tokens and the same 700-token policy excerpt. They first differ at the start of their customer questions. How many initial tokens match before provider eligibility rules are applied?",
    answer: 2200,
    unit: "tokens",
    explanation: "The shared input covers both blocks. Their lengths add up to 2,200, then the prompts diverge.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-prompt-caching-4",
    lectures: [12],
    tags: ["prompt-caching"],
    type: "scenario",
    prompt: "A team sends a long policy guide on every call. A random session label is inserted before the guide, and the provider reports few cache hits.",
    fields: [
      {
        label: "What change could create a reusable prefix?",
        options: [
          "Put the shared guide before the changing session label",
          "Randomize the opening sentence of the guide",
          "Add longer replies to every call",
        ],
        answer: "Put the shared guide before the changing session label",
      },
      {
        label: "How would you verify the effect?",
        options: [
          "Compare whether two questions receive identical answers",
          "Count only the generated output tokens",
          "Compare reported cached input and latency for matched workloads",
        ],
        answer: "Compare reported cached input and latency for matched workloads",
      },
    ],
    explanation: "Putting the stable input first can improve prefix matching with a compatible provider. Usage and latency tell you what changed.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-prompt-caching-spot-the-prefix-breakers",
    lectures: [12],
    tags: ["prompt-caching"],
    type: "multiple",
    prompt: "A provider matches the exact opening token sequence. Which changes can shorten the common prefix compared with yesterday’s successful requests?",
    answers: [
      "Add the current timestamp before the policy",
      "Edit the first paragraph of the repeated policy",
    ],
    options: [
      "Edit the first paragraph of the repeated policy",
      "Update a request ID kept in metadata outside the tokenized input",
      "Add the current timestamp before the policy",
      "Change a customer’s question after the entire shared prefix",
    ],
    explanation: "An early difference ends the common sequence. Changes after all shared material can leave the full prefix available.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-prompt-caching-interpret-cache-telemetry",
    lectures: [12],
    tags: ["prompt-caching"],
    type: "mcq",
    prompt: "After you reorder the prompt, cached input rises and the first token arrives sooner. The rest of the answer is equally long. What changed most directly?",
    answer: "The server reused more processing for the input prefix",
    options: [
      "The new layout enlarged the context window",
      "The server reused more processing for the input prefix",
      "The app reused a prior final answer",
      "The model generated fewer tokens to finish the same answer",
    ],
    explanation: "Prompt caching targets repeated input processing. The fresh response still has to be generated.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-prompt-caching-trace-a-prefix-hit",
    lectures: [12],
    tags: ["prompt-caching"],
    type: "order",
    prompt: "Assume the provider stores an eligible prefix from the first request and it remains available. Put the later request’s cache-hit steps in order.",
    steps: [
      "Receive the second request with the same opening tokens",
      "Match the eligible prefix to stored processing",
      "Use the matched state while processing the new question",
      "Generate a fresh answer to that question",
    ],
    explanation: "The server matches the prefix after receiving the input. Reusing that work still leaves the new question and its answer to process.",
    lessonAnchor: "what-it-means",
  },
];
