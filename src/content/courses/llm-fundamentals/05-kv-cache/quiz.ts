import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-kv-cache-warm-state-and-new-work",
    lectures: [5],
    tags: ["kv-cache"],
    type: "mcq",
    prompt: "A model serving log shows that a longer reply still takes extra time even when its KV cache is enabled. Which explanation fits?",
    answer: "Each new token still needs prediction work and its own attention state",
    options: [
      "A cache hit returns the complete answer at once",
      "The server reloads all model weights for every output token",
      "The cache replaces attention with a word counter",
      "Each new token still needs prediction work and its own attention state",
    ],
    explanation: "The cache saves work on earlier positions. The server still computes the model step for each newly processed token.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-kv-cache-trace-one-generation",
    lectures: [5],
    tags: ["kv-cache"],
    type: "order",
    prompt: "For a standard causal transformer generating a fresh reply, trace the first output token through the next generation step.",
    steps: [
      "Process the input prompt and keep its keys and values",
      "Select the first output token from the prompt’s next-token scores",
      "Process that new token using the cached prompt entries and add its entries",
      "Use the resulting scores to select the second output token",
    ],
    explanation: "The initial prompt builds the cache. Once the first output token has been selected, it can be processed to extend the cache and get the next scores.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-kv-cache-4",
    lectures: [5],
    tags: ["kv-cache"],
    type: "scenario",
    prompt: "A self-hosted model answers a single long request successfully. At peak time, many simultaneous long requests cause GPU memory errors even though the same model weights are loaded.",
    fields: [
      {
        label: "Which data grows with many active long sequences?",
        options: [
          "The tokenizer’s vocabulary size",
          "The keys and values cached for their token positions",
          "The number of trained model parameters",
        ],
        answer: "The keys and values cached for their token positions",
      },
      {
        label: "What is a useful next experiment?",
        options: [
          "Compare memory as you reduce concurrency or the maximum sequence length",
          "Increase the maximum output for every request",
          "Switch the order of two words in the user’s prompt",
        ],
        answer: "Compare memory as you reduce concurrency or the maximum sequence length",
      },
    ],
    explanation: "Each active sequence needs attention state. Shorter sequences or fewer simultaneous requests can reduce the amount held at once.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-kv-cache-what-increases-cache",
    lectures: [5],
    tags: ["kv-cache"],
    type: "multiple",
    prompt: "Assume active requests each keep their own cache and use the same model. Which changes increase the number of token positions held in cache?",
    answers: [
      "Keeping more prior tokens per active request",
      "Running more same-length requests concurrently",
    ],
    options: [
      "Keeping more prior tokens per active request",
      "Running more same-length requests concurrently",
      "Switching the font of the chat page",
      "Changing token sampling settings while request count and sequence lengths stay fixed",
    ],
    explanation: "The number of retained token positions depends on active sequences and their lengths. That is separate from the user interface and sampling behavior.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-kv-cache-count-cached-positions",
    lectures: [5],
    tags: ["kv-cache"],
    type: "number",
    prompt: "A simplified server keeps separate caches for four active requests with 300 already processed tokens each. How many token positions does it retain across all four requests?",
    answer: 1200,
    unit: "positions",
    explanation: "Four requests with 300 cached positions each give 4 × 300 = 1,200 positions. The actual bytes per position depend on the model.",
    lessonAnchor: "example",
  },
];
