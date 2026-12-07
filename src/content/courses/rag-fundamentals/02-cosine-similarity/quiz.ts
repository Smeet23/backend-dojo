import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-cosine-similarity-distance-to-l2",
    lectures: [2],
    tags: ["cosine-similarity"],
    type: "number",
    prompt:
      "Your vectors are L2-normalized. The database reports a cosine distance of 0.35 between a query and a passage. What is the squared Euclidean distance between them? Answer to two decimal places.",
    answer: 0.7,
    unit: "squared L2 distance",
    explanation:
      "For unit vectors ‖a − b‖² = 2 − 2·cos = 2 × (1 − cos). Cosine distance is 0.35, so the squared L2 distance is 2 × 0.35 = 0.70.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-cosine-similarity-pick-index-metric",
    lectures: [2],
    tags: ["cosine-similarity"],
    type: "mcq",
    prompt:
      "Your embedding model outputs unit-length vectors and was trained with cosine similarity. The vector store offers cosine, inner product and L2 indexes. You want the same ranking as cosine at the lowest compute per comparison. Which index metric do you choose?",
    options: [
      "Inner product",
      "Cosine, because inner product would favor longer document vectors",
      "L2, because ANN indexes are only accurate with Euclidean distance",
      "Cosine, because inner product can return negative values that break the sort",
    ],
    answer: "Inner product",
    explanation:
      "For unit vectors the inner product equals cosine, so the ranking is identical, and it skips the norm computation. The length argument only applies to unnormalized vectors.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-cosine-similarity-threshold-after-model-swap",
    lectures: [2],
    tags: ["cosine-similarity"],
    type: "scenario",
    prompt:
      "Your RAG service drops retrieved chunks with cosine below 0.8, a cutoff tuned on your old embedding model. After switching to an E5 model, logs show nearly every chunk scores between 0.75 and 0.92, and the answer model now receives many irrelevant chunks.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The new model's scores are bunched in a narrow high band, so the old cutoff no longer separates relevant from irrelevant",
          "The new model produces unnormalized vectors, which pushes every cosine above 0.8",
          "The ANN index returns approximate scores that are inflated by about 0.1",
        ],
        answer:
          "The new model's scores are bunched in a narrow high band, so the old cutoff no longer separates relevant from irrelevant",
      },
      {
        label: "Next step",
        options: [
          "Recalibrate the cutoff on labeled query-passage pairs for this model, or rely on top-k plus a reranker",
          "Raise the cutoff to 0.9 for every model going forward",
          "Normalize the vectors again, which will spread the scores out",
        ],
        answer: "Recalibrate the cutoff on labeled query-passage pairs for this model, or rely on top-k plus a reranker",
      },
    ],
    explanation:
      "Embedding spaces are anisotropic, and E5's model card notes scores mostly fall between 0.7 and 1.0. Cosine ignores length, so normalization cannot change the scores; a cutoff only means something for the model it was tuned on.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-cosine-similarity-normalized-facts",
    lectures: [2],
    tags: ["cosine-similarity"],
    type: "multiple",
    prompt: "All vectors in your index are L2-normalized. Which statements are true?",
    options: [
      "Cosine similarity equals the dot product",
      "Ranking by smallest L2 distance gives the same order as ranking by largest cosine",
      "Cosine distance can range from 0 to 2",
      "Euclidean distance ranks differently from cosine because it also measures length",
      "A cosine of 0.8 means an 80% chance the passage is relevant",
    ],
    answers: [
      "Cosine similarity equals the dot product",
      "Ranking by smallest L2 distance gives the same order as ranking by largest cosine",
      "Cosine distance can range from 0 to 2",
    ],
    explanation:
      "With unit lengths the denominator of cosine is 1, and ‖a − b‖² = 2 − 2·cos, so all three metrics rank identically. Opposite vectors have cosine distance 2. Scores are not probabilities.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-cosine-similarity-dot-product-model",
    lectures: [2],
    tags: ["cosine-similarity"],
    type: "scenario",
    prompt:
      "A teammate proposes normalizing every vector from a retrieval model whose model card says it was trained with dot-product scoring, so the team can standardize on a cosine index.",
    fields: [
      {
        label: "What should the index use?",
        options: [
          "Raw inner product on unnormalized vectors, matching training",
          "Cosine, since it is always at least as good as dot product",
          "L2 on normalized vectors, which preserves the dot-product ranking",
        ],
        answer: "Raw inner product on unnormalized vectors, matching training",
      },
      {
        label: "What happens if you normalize anyway?",
        options: [
          "Vector length, which the model learned to use as signal, is discarded and recall can drop",
          "Nothing, because normalization never changes rankings",
          "Scores become calibrated probabilities",
        ],
        answer: "Vector length, which the model learned to use as signal, is discarded and recall can drop",
      },
    ],
    explanation:
      "Use the metric the model was trained with. A dot-product model encodes information in vector length; normalizing turns it into a cosine model it was never trained to be.",
    lessonAnchor: "likely-follow-ups",
  },
];
