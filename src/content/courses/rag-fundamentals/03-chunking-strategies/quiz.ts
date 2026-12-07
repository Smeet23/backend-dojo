import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-chunking-strategies-count-chunks",
    lectures: [3],
    tags: ["chunking-strategies"],
    type: "number",
    prompt:
      "Your corpus has 50 million tokens. You chunk it into 500-token windows with 100 tokens of overlap. Ignoring document boundaries, estimate the number of chunks as total tokens ÷ (chunk size − overlap). Give a whole number.",
    answer: 125000,
    unit: "chunks",
    explanation: "The step between chunk starts is 500 − 100 = 400 tokens. 50,000,000 ÷ 400 = 125,000 chunks.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-chunking-strategies-size-under-limit",
    lectures: [3],
    tags: ["chunking-strategies"],
    type: "mcq",
    prompt:
      "Your embedder accepts at most 512 tokens. Policy sections run 1,500–3,000 tokens, and answers often need the full section's conditions. A teammate wants 2,000-token chunks to keep context. What do you propose?",
    options: [
      "About 400-token structure-aware chunks for retrieval, then expand each hit to its parent section for the prompt",
      "2,000-token chunks, since the model will embed the most important part of each chunk anyway",
      "2,000-token chunks with 50% overlap so no condition is lost",
      "Whole sections as single chunks, with a larger top-k to compensate",
    ],
    answer: "About 400-token structure-aware chunks for retrieval, then expand each hit to its parent section for the prompt",
    explanation:
      "Anything past 512 tokens is truncated before embedding, so big chunks are never fully represented. Small chunks that fit the limit retrieve precisely, and parent expansion restores the section context for the answer model.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-chunking-strategies-headerless-rows",
    lectures: [3],
    tags: ["chunking-strategies"],
    type: "scenario",
    prompt:
      "Questions like “How long is the refund window on the Pro plan?” fail. The retrieved chunk is “Pro | 30 days | Yes | No” from the middle of a pricing table, with no column names. A fixed 512-token splitter produced it.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The fixed splitter cut the table mid-way, so later chunks lost the header row that gives each value its meaning",
          "The embedding model cannot represent numbers, so any chunk with digits retrieves poorly",
          "The overlap was too small, so the row was embedded twice with different scores",
        ],
        answer: "The fixed splitter cut the table mid-way, so later chunks lost the header row that gives each value its meaning",
      },
      {
        label: "Next step",
        options: [
          "Chunk tables separately, repeating the header row on every chunk or writing each row as column: value text",
          "Increase overlap to 50% for the whole corpus",
          "Switch the whole corpus to semantic chunking",
        ],
        answer: "Chunk tables separately, repeating the header row on every chunk or writing each row as column: value text",
      },
    ],
    explanation:
      "A row without headers has no meaning to the embedder or the answer model. Tables need a table-aware splitter; corpus-wide overlap or semantic splitting does not restore the header.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-chunking-strategies-late-chunking",
    lectures: [3],
    tags: ["chunking-strategies"],
    type: "mcq",
    prompt: "What does late chunking change compared with splitting first and embedding each chunk separately?",
    options: [
      "The whole document is encoded by a long-context model first, then token embeddings are pooled per chunk span, so each chunk vector reflects document context",
      "Chunks are split after retrieval, so the vector store holds whole documents and the LLM picks the relevant part",
      "An LLM reads the document and decides chunk boundaries at topic shifts before embedding",
      "Each chunk is embedded separately and then averaged with a document-level vector",
    ],
    answer:
      "The whole document is encoded by a long-context model first, then token embeddings are pooled per chunk span, so each chunk vector reflects document context",
    explanation:
      "Late chunking moves the split after the transformer pass: attention sees the full document, then pooling happens per chunk. LLM-chosen boundaries and averaging with a document vector are different techniques.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-chunking-strategies-sweep-sizes",
    lectures: [3],
    tags: ["chunking-strategies"],
    type: "order",
    prompt: "An interviewer asks: “How would you choose the chunk size for a new corpus?” Put your process in order.",
    steps: [
      "Collect a few hundred real queries and label the passages that answer them",
      "Index the corpus at several sizes, such as 256, 512 and 1,024 tokens, changing nothing else",
      "Measure Recall@k and end-to-end answer quality for each size",
      "Pick the smallest size that keeps recall and answer quality, and check top-k × size fits the prompt budget",
    ],
    explanation:
      "Labels come first so every configuration is judged on the same queries. Changing one variable at a time isolates the effect of size, and smaller chunks leave more room in the prompt.",
    lessonAnchor: "likely-follow-ups",
  },
];
