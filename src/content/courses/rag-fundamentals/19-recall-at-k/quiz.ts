import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-recall-at-k-average-recall-across-queries",
    lectures: [19],
    tags: ["recall-at-k"],
    type: "number",
    prompt:
      "Three queries. Q1 has 2 relevant passages and 1 is in the top 5. Q2 has 4 relevant and 3 are in the top 5. Q3 has 1 relevant and it is not in the top 5. What is the mean Recall@5 across the three queries? Give a percentage rounded to the nearest whole number.",
    answer: 42,
    unit: "%",
    explanation:
      "Per-query recall is 1/2 = 0.50, 3/4 = 0.75 and 0/1 = 0. The mean is 1.25 ÷ 3 ≈ 0.4167, or 42%. Hit rate@5 on the same queries is 2/3 ≈ 67%, which is why reporting hit rate as recall flatters the system.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-recall-at-k-hit-rate-or-recall",
    lectures: [19],
    tags: ["recall-at-k"],
    type: "mcq",
    prompt:
      "Most of your users ask multi-part questions that need 3 or 4 passages to answer fully. Retriever A has hit rate@10 = 0.94 and recall@10 = 0.58. Retriever B has hit rate@10 = 0.89 and recall@10 = 0.81. Latency and cost are equal. Which do you ship?",
    options: [
      "Retriever B, because multi-part answers need most of their passages, which recall measures",
      "Retriever A, because a higher hit rate means more queries get some evidence",
      "Retriever A, because hit rate and recall are the same metric and A scores higher on it",
      "Neither can be chosen without first measuring precision@10",
    ],
    answer: "Retriever B, because multi-part answers need most of their passages, which recall measures",
    explanation:
      "Hit rate only checks that one relevant passage arrived. For questions needing several passages, recall tracks whether the generator gets enough evidence, and B delivers much more of it.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "ragf-recall-at-k-interpret-a-perfect-retrieval-score",
    lectures: [19],
    tags: ["recall-at-k"],
    type: "scenario",
    prompt:
      "On a slice of 40 queries, Recall@5 is 100%, yet 12 answers state the wrong refund window. The logs show the context is built from the top 5 chunks and then truncated to 1,500 tokens before generation.",
    fields: [
      {
        label: "Where is the problem most likely?",
        options: [
          "After retrieval: context assembly or the generator lost or misread the evidence",
          "In retrieval: the labeled relevant chunks are being ranked too low",
          "In the eval set: Recall@5 cannot reach 100% unless labels are wrong",
        ],
        answer: "After retrieval: context assembly or the generator lost or misread the evidence",
      },
      {
        label: "Best next step",
        options: [
          "Check whether the refund fact survives truncation into the final prompt, then measure faithfulness on the slice",
          "Raise k to 20 so even more relevant chunks are retrieved",
          "Switch to a larger embedding model and re-index",
        ],
        answer: "Check whether the refund fact survives truncation into the final prompt, then measure faithfulness on the slice",
      },
    ],
    explanation:
      "Perfect recall means the evidence was retrieved, so retrieval changes won't help. Truncation can cut the fact before the model sees it, and if it survives, the generator is misusing it.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-recall-at-k-make-a-fair-comparison",
    lectures: [19],
    tags: ["recall-at-k"],
    type: "multiple",
    prompt: "Which statements about building a retrieval eval set are correct?",
    options: [
      "Synthetic questions generated from a chunk tend to overstate recall because they reuse the chunk's wording",
      "Labeling only the source chunk of each synthetic question can count a valid alternative chunk as a miss",
      "Pooling the top results from every compared system before labeling reduces bias against a new retriever",
      "Thirty queries are enough to detect a 3-point recall difference if they are hand-picked",
      "An LLM judge's relevance labels are unbiased as long as it is a larger model than the retriever's embedder",
    ],
    answers: [
      "Synthetic questions generated from a chunk tend to overstate recall because they reuse the chunk's wording",
      "Labeling only the source chunk of each synthetic question can count a valid alternative chunk as a miss",
      "Pooling the top results from every compared system before labeling reduces bias against a new retriever",
    ],
    explanation:
      "With 30 queries the 95% interval is about ±14 points near recall 0.8, far wider than 3 points. Judge bias does not go away with model size; calibrate the judge against human labels.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-recall-at-k-set-the-stage-cutoffs",
    lectures: [19],
    tags: ["recall-at-k"],
    type: "scenario",
    prompt: "A pipeline retrieves 50 candidates, reranks them, and sends the top 4 to the answer model.",
    fields: [
      {
        label: "What should you measure to judge the first-stage retriever?",
        options: [
          "Recall@50 before reranking",
          "Recall@4 after reranking",
          "Precision@50 before reranking",
        ],
        answer: "Recall@50 before reranking",
      },
      {
        label: "What measures the evidence the answer model actually sees?",
        options: [
          "Recall@50 before reranking",
          "Recall@4 and precision@4 after reranking",
          "Hit rate@50 before reranking",
        ],
        answer: "Recall@4 and precision@4 after reranking",
      },
    ],
    explanation:
      "The reranker can only reorder its 50 inputs, so first-stage quality is recall at 50. The generator sees 4 chunks, so coverage and noise in the final context are recall and precision at 4.",
    lessonAnchor: "likely-follow-ups",
  },
];
