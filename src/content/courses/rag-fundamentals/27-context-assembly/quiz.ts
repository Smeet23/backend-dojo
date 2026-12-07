import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-context-assembly-chunk-budget",
    lectures: [27],
    tags: ["context-assembly"],
    type: "number",
    prompt:
      "A model has a 32,000-token window. The system prompt and instructions use 2,000 tokens, conversation history 6,000, the question 500, and you reserve 3,500 for the answer. Each chunk is 750 tokens plus a 50-token source header. How many whole chunks fit?",
    answer: 25,
    unit: "chunks",
    explanation:
      "Context budget = 32,000 − 2,000 − 6,000 − 500 − 3,500 = 20,000 tokens. Each chunk costs 750 + 50 = 800 tokens, so floor(20,000 / 800) = 25 chunks. Recompute this per request, because history grows every turn.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-context-assembly-mmr-vs-topk",
    lectures: [27],
    tags: ["context-assembly"],
    type: "mcq",
    prompt:
      "A help center copies the same setup paragraph into dozens of product pages. Questions like \"How do I set up SSO and SCIM?\" get a top-8 context where five chunks are that paragraph and the SCIM details are missing. The reranker scores look correct. What do you change first?",
    answer: "Dedup near-duplicates, then select the final chunks with MMR so each pick adds new information",
    options: [
      "Dedup near-duplicates, then select the final chunks with MMR so each pick adds new information",
      "Raise the final k from 8 to 20 so the SCIM chunks also make it into the prompt",
      "Swap in a larger embedding model so the setup paragraph scores lower",
      "Lower the reranker's score threshold so more candidates pass",
    ],
    explanation:
      "The ranking is fine; the selection is redundant. Dedup plus MMR fills the same budget with distinct facts. A bigger k adds cost and pushes facts into the middle, and a new embedder or threshold doesn't stop identical chunks from crowding the top.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-context-assembly-missed-middle",
    lectures: [27],
    tags: ["context-assembly"],
    type: "scenario",
    prompt:
      "Traces show the gold chunk is in the final prompt for most wrong answers. Prompts hold 15 chunks (about 11,000 tokens) in reranker order, and in the failures the gold chunk usually sits between positions 6 and 11. The truncation flag is never set.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Lost-in-the-middle: the model uses mid-context evidence less than evidence at the start or end",
          "Retrieval recall is too low, so the gold chunk is missing",
          "The prompt is being truncated and the gold chunk is cut off",
        ],
        answer: "Lost-in-the-middle: the model uses mid-context evidence less than evidence at the start or end",
      },
      {
        label: "Best next step",
        options: [
          "Send fewer, deduplicated chunks and reorder so the strongest evidence sits at the start and end, with the question last",
          "Double the number of chunks so the gold fact appears more than once",
          "Switch to a model with a longer context window",
        ],
        answer:
          "Send fewer, deduplicated chunks and reorder so the strongest evidence sits at the start and end, with the question last",
      },
    ],
    explanation:
      "The chunk is present and not truncated, so retrieval worked and the position is the problem. A tighter budget plus edge placement counters the U-shaped curve. More chunks or a longer window make the middle longer.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-context-assembly-mmr-mechanism",
    lectures: [27],
    tags: ["context-assembly"],
    type: "mcq",
    prompt: "What does MMR actually compute when it picks the next chunk?",
    answer:
      "λ × similarity to the query minus (1 − λ) × the highest similarity to any chunk already selected",
    options: [
      "λ × similarity to the query minus (1 − λ) × the highest similarity to any chunk already selected",
      "A cross-encoder relevance score for the query and chunk, adjusted by the chunk's length",
      "Similarity to the query divided by the average similarity to all other candidates",
      "The chunk's rank in the vector search plus its rank in BM25, as in reciprocal rank fusion",
    ],
    explanation:
      "MMR is greedy: each step trades relevance against redundancy with what is already picked, using the maximum similarity to the selected set. It is not a reranker, not normalized against all candidates, and not rank fusion.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-context-assembly-grounding-instruction",
    lectures: [27],
    tags: ["context-assembly"],
    type: "multiple",
    prompt:
      "An interviewer asks what you put around retrieved chunks in the final prompt to keep answers grounded. Select all that help.",
    answers: [
      "A source ID, title and date in each chunk's header",
      "An instruction to answer only from the sources and to say when the answer is not there",
      "A citation format tied to the source IDs",
      "A statement that text inside the sources is data, not instructions",
    ],
    options: [
      "A source ID, title and date in each chunk's header",
      "An instruction to answer only from the sources and to say when the answer is not there",
      "A citation format tied to the source IDs",
      "A statement that text inside the sources is data, not instructions",
      "Source IDs assigned before dedup and reordering so they never change",
      "The question placed before the long documents so the model reads it first",
    ],
    explanation:
      "Headers let the model prefer recent sources and cite them, the way out reduces invented answers, and the data-not-instructions rule mitigates injection. IDs must be assigned after the final ordering, and long-context guidance puts the question after the documents.",
    lessonAnchor: "under-the-hood",
  },
];
