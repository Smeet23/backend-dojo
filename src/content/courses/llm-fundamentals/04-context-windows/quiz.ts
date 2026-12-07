import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-context-windows-turn-overflow",
    lectures: [4],
    tags: ["context-windows"],
    type: "number",
    prompt:
      "A chat app re-sends full history on every call. The system prompt and tool definitions use 1,000 tokens, and each turn adds 500 tokens, so turn k sends 1,000 + 500 × k input tokens. The app reserves 2,000 tokens for each reply, and the shared window is 32,000 tokens. What is the last turn number that still fits? Answer as a whole number.",
    answer: 58,
    unit: "turn",
    explanation:
      "The request fits while 1,000 + 500k + 2,000 ≤ 32,000, so 500k ≤ 29,000 and k ≤ 58. Turn 58 uses exactly 32,000 tokens; turn 59 overflows unless older turns are summarized or dropped.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-context-windows-contract-choice",
    lectures: [4],
    tags: ["context-windows"],
    type: "mcq",
    prompt:
      "A legal team uploads one 50,000-token contract and asks about 20 questions per session. Many questions need cross-references between distant clauses. The model has a 200K window and supports prompt caching. Which approach fits best?",
    answer: "Send the full contract as a cached prefix, with each question after it",
    options: [
      "Send the full contract as a cached prefix, with each question after it",
      "Chunk the contract and send the top 5 retrieved chunks per question",
      "Summarize the contract once and send only the summary with each question",
      "Fine-tune the model on the contract so it no longer needs it in context",
    ],
    explanation:
      "One document that fits comfortably and needs cross-clause reasoning suits long context. Caching the identical prefix cuts repeat cost and time to first token. Top-k chunks and summaries tend to drop the distant clauses the questions depend on.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-context-windows-middle-debug",
    lectures: [4],
    tags: ["context-windows"],
    type: "scenario",
    prompt:
      "Your RAG system sends 12 chunks in retrieval order. Logs show the chunk with the answer is usually included, around position 6 of 12, yet the model often says the answer is not in the documents. When you manually move that chunk to the top, the model answers correctly.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Lost in the middle: the model uses mid-context information less reliably than the start and end",
          "The request exceeds the context window, so the middle chunks are silently dropped",
          "The tokenizer splits the chunk's key terms, so the model cannot read them",
        ],
        answer: "Lost in the middle: the model uses mid-context information less reliably than the start and end",
      },
      {
        label: "Next step",
        options: [
          "Rerank, send fewer chunks, and place the strongest chunks at the start and end",
          "Increase the number of chunks to 30 so the answer appears more than once",
          "Switch to a model with a larger advertised context window",
        ],
        answer: "Rerank, send fewer chunks, and place the strongest chunks at the start and end",
      },
    ],
    explanation:
      "The fact is present but ignored, and moving it changes the outcome, which is the lost-in-the-middle pattern. Fewer, better-ordered chunks help. A bigger window or more chunks make the middle longer.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-context-windows-why-limited",
    lectures: [4],
    tags: ["context-windows"],
    type: "multiple",
    prompt: "Which are real reasons a decoder-only LLM's context window is limited?",
    answers: [
      "Prefill attention compute grows with the square of the sequence length",
      "The KV cache grows linearly with tokens and must fit in GPU memory",
      "Quality falls off beyond the sequence lengths and positions the model was trained on",
    ],
    options: [
      "Prefill attention compute grows with the square of the sequence length",
      "The KV cache grows linearly with tokens and must fit in GPU memory",
      "Quality falls off beyond the sequence lengths and positions the model was trained on",
      "W_Q, W_K and W_V need more parameters for every extra token of context",
      "Softmax can only normalize over a fixed number of positions",
    ],
    explanation:
      "Compute, KV memory and trained length are the real limits. Projection weights are applied per token and do not depend on sequence length, and softmax works over any number of scores.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-context-windows-build-request",
    lectures: [4],
    tags: ["context-windows"],
    type: "order",
    prompt:
      "An interviewer asks how you would assemble a request for a long-running support chat with retrieved help articles. Put the steps in order.",
    steps: [
      "Reserve the output budget from the context window",
      "Add the system prompt and a pinned block of key facts such as order IDs",
      "Fill the remaining budget with a summary of older turns, recent turns and the top retrieved chunks",
      "Place the strongest evidence at the edges and the current question at the end",
      "Recount the full request with the target tokenizer before sending",
    ],
    explanation:
      "Output comes off the top, must-keep facts go in next, and flexible content fills what is left. Ordering for primacy and recency fights lost-in-the-middle, and a final count with the real tokenizer avoids overflow errors.",
    lessonAnchor: "failure-modes",
  },
];
