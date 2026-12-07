import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-document-parsing-throughput-estimate",
    lectures: [15],
    tags: ["document-parsing"],
    type: "number",
    prompt:
      "You must parse 2,000,000 PDF pages with a layout-aware parser that takes 0.5 seconds per page per worker. You run 40 workers in parallel with no other overhead. How long does the job take? Answer in hours, rounded to the nearest whole hour.",
    answer: 7,
    unit: "hours",
    explanation: "wall_time = pages × s/page ÷ workers = 2,000,000 × 0.5 ÷ 40 = 25,000 s ≈ 6.94 h, which rounds to 7 hours.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-document-parsing-pick-an-approach",
    lectures: [15],
    tags: ["document-parsing"],
    type: "mcq",
    prompt:
      "A corpus is 50,000 sales slide decks. Most meaning sits in charts, diagrams and short labels spread across the slide. Text-based retrieval scores poorly even after layout-aware parsing. The answer model is multimodal. Which approach fits best?",
    options: [
      "ColPali-style retrieval over page images, passing retrieved slides to the multimodal model",
      "Plain text extraction with smaller chunks",
      "OCR every slide and index the recognized text with BM25 only",
      "Parent-child chunking over the parsed slide text",
    ],
    answer: "ColPali-style retrieval over page images, passing retrieved slides to the multimodal model",
    explanation:
      "When meaning lives in visual layout, text pipelines lose it no matter how it is chunked. Page-image retrieval uses the visual content directly, and a multimodal model can read the slides it returns.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-document-parsing-recover-a-scanned-page",
    lectures: [15],
    tags: ["document-parsing"],
    type: "scenario",
    prompt:
      "Ingestion metrics show 18% of documents from one vendor produce under 20 characters per page, and those documents never appear in retrieval results. They open normally in a PDF viewer.",
    fields: [
      {
        label: "What is the most likely cause?",
        options: [
          "They are scanned images with no usable text layer",
          "The embedding model rejects documents from that vendor",
          "The chunker drops pages that contain tables",
        ],
        answer: "They are scanned images with no usable text layer",
      },
      {
        label: "What should you do next?",
        options: [
          "Route pages with low characters-per-page to OCR, then spot-check key numbers against the scan",
          "Increase top-k so the near-empty chunks get retrieved",
          "Run OCR on every page of every document to be safe",
        ],
        answer: "Route pages with low characters-per-page to OCR, then spot-check key numbers against the scan",
      },
    ],
    explanation:
      "Near-empty extraction from visible pages means there is no text layer. Detecting that and routing only those pages to OCR fixes them without paying OCR cost and error risk on good pages.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-document-parsing-diagnose-a-swapped-column",
    lectures: [15],
    tags: ["document-parsing"],
    type: "mcq",
    prompt:
      "Users report wrong plan limits. The answer cites the correct page, and the retrieved chunk reads “Plan Seats Basic Plus 2 10”. What is the real problem and fix?",
    options: [
      "Plain extraction flattened the table; re-parse with a layout-aware parser and serialize tables as Markdown or HTML rows",
      "The reranker ranked the right chunk too low; increase the candidate count",
      "The answer model is hallucinating; lower its temperature",
      "The chunk is too small; raise the chunk size so more of the page is included",
    ],
    answer: "Plain extraction flattened the table; re-parse with a layout-aware parser and serialize tables as Markdown or HTML rows",
    explanation:
      "Retrieval worked: the right page was found. The flattened text no longer says which number belongs to which plan, so the model guessed. Only fixing the parsed representation removes the ambiguity.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-document-parsing-verify-the-extraction",
    lectures: [15],
    tags: ["document-parsing"],
    type: "multiple",
    prompt: "You are designing ingestion for 5 million mixed PDFs (manuals, scanned contracts, rate tables). Which design choices are sound?",
    options: [
      "Strip lines that repeat in the top or bottom band on most pages before chunking",
      "Carry page number, section path and document version on every chunk",
      "Index a short summary of each large table and return the raw table for answering",
      "Run OCR on every page, including those with a good text layer",
      "Drop tables from the index because embeddings handle them poorly",
    ],
    answers: [
      "Strip lines that repeat in the top or bottom band on most pages before chunking",
      "Carry page number, section path and document version on every chunk",
      "Index a short summary of each large table and return the raw table for answering",
    ],
    explanation:
      "Removing boilerplate keeps embeddings distinct, provenance makes citations checkable, and table summaries aid retrieval while raw rows keep exact values. Blanket OCR adds cost and errors, and dropping tables discards key facts.",
    lessonAnchor: "under-the-hood",
  },
];
