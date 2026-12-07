import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-contextual-retrieval-cached-cost",
    lectures: [13],
    tags: ["contextual-retrieval"],
    type: "number",
    prompt:
      "A 12,000-token document is split into 400-token chunks, and each chunk gets its own contextualizing call that includes the whole document. With prompt caching, the first call writes the document to cache at 1.25× the base input price and every later call reads it at 0.1×. Counting only the document tokens, how many base-price-equivalent tokens are billed for this document? Answer in whole tokens.",
    answer: 49800,
    unit: "tokens",
    explanation:
      "C = 12,000 ÷ 400 = 30 chunks. Billed ≈ 1.25 × 12,000 + 29 × 0.1 × 12,000 = 15,000 + 34,800 = 49,800, versus 30 × 12,000 = 360,000 without caching.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-contextual-retrieval-use-a-heading-first",
    lectures: [13],
    tags: ["contextual-retrieval"],
    type: "scenario",
    prompt:
      "Corpus A is 2,000 short FAQ entries, each with a descriptive title and self-contained answer. Corpus B is 300 long contracts where clauses say “the Party,” “such Fees,” and refer to definitions pages earlier.",
    fields: [
      {
        label: "Where should you spend on LLM-generated context prefixes?",
        options: [
          "Corpus B, where chunks depend on references defined elsewhere in the document",
          "Corpus A, because it has more documents to benefit",
          "Both equally, since the published gains apply to any corpus",
        ],
        answer: "Corpus B, where chunks depend on references defined elsewhere in the document",
      },
      {
        label: "What should Corpus A get instead?",
        options: [
          "The document title and section path prepended to each chunk",
          "Parent-child chunking so whole FAQs are returned",
          "HyDE on every query",
        ],
        answer: "The document title and section path prepended to each chunk",
      },
    ],
    explanation:
      "Generated context pays off when chunks lose meaning outside their document, as contract clauses do. Self-contained FAQs already carry their identity, so a free title prefix is enough.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-contextual-retrieval-correct-a-stale-prefix",
    lectures: [13],
    tags: ["contextual-retrieval"],
    type: "scenario",
    prompt:
      "A pricing guide was edited to rename the Beta tier to Standard. The pipeline re-embedded only the two chunks whose text changed. Weeks later, queries about the Standard tier still retrieve chunks whose indexed text says “Beta tier pricing.”",
    fields: [
      {
        label: "What is the cause?",
        options: [
          "Unchanged chunks kept context prefixes generated from the old version of the document",
          "The BM25 index does not support renamed terms until a full corpus rebuild",
          "The embedding model cached the old query vectors",
        ],
        answer: "Unchanged chunks kept context prefixes generated from the old version of the document",
      },
      {
        label: "What is the fix?",
        options: [
          "On any document change, regenerate prefixes for all its chunks and store the document version with each",
          "Regenerate prefixes only for chunks whose own text changed, but more often",
          "Drop the prefixes from the BM25 index and keep them in the embeddings only",
        ],
        answer: "On any document change, regenerate prefixes for all its chunks and store the document version with each",
      },
    ],
    explanation:
      "Each prefix is generated from the whole document, so an edit anywhere can make any chunk's context stale. Regeneration has to be per document, not per changed chunk.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-contextual-retrieval-published-results",
    lectures: [13],
    tags: ["contextual-retrieval"],
    type: "mcq",
    prompt: "Which statement correctly describes Anthropic's published contextual retrieval results?",
    options: [
      "Top-20 retrieval failures fell 35% with contextual embeddings, 49% adding contextual BM25, and 67% adding reranking",
      "Answer accuracy rose 67% once contextual embeddings were used",
      "Contextual BM25 alone gave the largest gain, and embeddings added little on top",
      "Failures fell 67% because each query retrieved the whole document instead of chunks",
    ],
    answer: "Top-20 retrieval failures fell 35% with contextual embeddings, 49% adding contextual BM25, and 67% adding reranking",
    explanation:
      "The metric was retrieval failure (1 − recall@20), not answer accuracy, and the gains stacked: embeddings, then BM25 on the same contextualized text, then a reranker over 150 candidates.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-contextual-retrieval-write-a-grounded-prefix",
    lectures: [13],
    tags: ["contextual-retrieval"],
    type: "mcq",
    prompt:
      "A chunk says “It expires after ten minutes.” Its section is about emailed one-time sign-in links. Which generated prefix should a reviewer approve?",
    options: [
      "This passage is from the product documentation and describes an important security feature.",
      "This passage describes the one-time sign-in link sent by email; enterprise admins can extend it.",
      "This passage describes link and token expiry rules across the product.",
      "This passage describes the expiration of the one-time sign-in link sent by email.",
    ],
    answer: "This passage describes the expiration of the one-time sign-in link sent by email.",
    explanation:
      "The approved prefix resolves “it” from the section and adds nothing else. The others are generic boilerplate, add an unsupported rule, or broaden the chunk so it ranks for queries it cannot answer.",
    lessonAnchor: "example",
  },
];
