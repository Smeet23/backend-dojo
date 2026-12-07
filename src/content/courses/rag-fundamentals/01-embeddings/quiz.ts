import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-embeddings-storage-estimate",
    lectures: [1],
    tags: ["embeddings"],
    type: "number",
    prompt:
      "You will index 30 million chunks with a 1,024-dimension model, stored as float32. Estimate the raw vector storage, ignoring index and metadata overhead. Use 1 GB = 10^9 bytes and round to the nearest whole GB.",
    answer: 123,
    unit: "GB",
    explanation: "Bytes = N × d × 4 = 30,000,000 × 1,024 × 4 = 122,880,000,000 bytes, which is 122.88 GB and rounds to 123 GB.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-embeddings-shrink-vectors",
    lectures: [1],
    tags: ["embeddings"],
    type: "mcq",
    prompt:
      "Your 1,024-dim index no longer fits in memory and must shrink 4×. The vector store only accepts float32. Your current model was trained with Matryoshka representation learning. Which option keeps the most retrieval quality for the least work?",
    options: [
      "Keep the first 256 dims of each vector, re-normalize, and re-index",
      "Keep the first 256 dims and skip re-normalizing, since cosine handles length",
      "Switch to an unrelated 256-dim model and keep querying the old index",
      "Keep 1,024 dims and drop three of every four chunks from the index",
    ],
    answer: "Keep the first 256 dims of each vector, re-normalize, and re-index",
    explanation:
      "Matryoshka training packs most of the meaning into the leading dims, so a 256-dim prefix loses little. Re-normalizing keeps dot-product and cosine scores consistent for indexes that assume unit vectors.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-embeddings-tail-never-retrieved",
    lectures: [1],
    tags: ["embeddings"],
    type: "scenario",
    prompt:
      "You index 1,500-token help sections with an open model whose max input is 512 tokens. No errors appear in the ingestion logs. Questions answered in the first paragraph retrieve well, but questions answered near the end of a section almost never retrieve it.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Text past 512 tokens was silently truncated, so it was never embedded",
          "Cosine similarity penalizes long documents with a length term",
          "The ANN index only stores the first third of each vector",
        ],
        answer: "Text past 512 tokens was silently truncated, so it was never embedded",
      },
      {
        label: "Next step",
        options: [
          "Re-chunk so every chunk fits under the model's max input, then re-embed",
          "Raise the top-k from 5 to 50 and keep the same chunks",
          "Switch the similarity metric from cosine to dot product",
        ],
        answer: "Re-chunk so every chunk fits under the model's max input, then re-embed",
      },
    ],
    explanation:
      "Libraries such as Sentence Transformers truncate at max_seq_length without warning. Only chunking to fit the limit puts the tail text into some vector.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-embeddings-why-bi-encoder-scales",
    lectures: [1],
    tags: ["embeddings"],
    type: "mcq",
    prompt: "Why can a bi-encoder search 10 million documents in milliseconds when a cross-encoder cannot?",
    options: [
      "Documents are encoded once offline, independent of the query, so a query needs one forward pass plus a nearest-neighbor lookup",
      "Bi-encoders use much smaller transformers, so each query-document pair is cheaper to score",
      "Bi-encoders produce more accurate scores, so fewer documents need to be checked",
      "Cross-encoders cannot process documents longer than a sentence",
    ],
    answer:
      "Documents are encoded once offline, independent of the query, so a query needs one forward pass plus a nearest-neighbor lookup",
    explanation:
      "The speed comes from independence, not model size: document vectors are precomputed and indexed. A cross-encoder reads query and document together, so it needs a forward pass per pair and is usually more accurate, not less.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-embeddings-replace-an-embedding-model",
    lectures: [1],
    tags: ["embeddings"],
    type: "order",
    prompt: "An interviewer asks how you would move a live 10M-chunk index to a new embedding model without downtime. Put the steps in order.",
    steps: [
      "Re-embed the full corpus with the new model into a second index while the old one serves",
      "Dual-write new and updated documents to both indexes",
      "Compare Recall@10 of the two indexes on the same labeled queries",
      "Switch the query encoder and the index together",
      "Delete the old index once the new one is stable",
    ],
    explanation:
      "Query and document vectors must come from the same model, so the encoder and index switch as one unit. Building in parallel and dual-writing keep the new index complete when traffic moves.",
    lessonAnchor: "likely-follow-ups",
  },
];
