import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-mrr-and-ndcg-normalize-discounted-gain",
    lectures: [20],
    tags: ["mrr-and-ndcg"],
    type: "number",
    prompt:
      "A query has three judged documents: A (grade 3), B (grade 2) and C (grade 1). The retriever returns C, then an irrelevant document, then A. B is not retrieved. Using linear gain, DCG@k = Σ rel_i / log2(i + 1), and an ideal built from all judged documents, what is nDCG@3? Round to two decimal places.",
    answer: 0.53,
    unit: "nDCG",
    explanation:
      "DCG@3 = 1/1 + 0/1.585 + 3/2 = 2.50. The ideal order is A, B, C: IDCG@3 = 3/1 + 2/1.585 + 1/2 ≈ 4.76. nDCG@3 = 2.50 ÷ 4.76 ≈ 0.53. An ideal built only from the retrieved list would give 2.50 ÷ 3.63 ≈ 0.69, hiding the missed document.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-mrr-and-ndcg-spot-a-difference-mrr-misses",
    lectures: [20],
    tags: ["mrr-and-ndcg"],
    type: "mcq",
    prompt:
      "Two rerankers return the same two passages. One puts the exact policy (grade 3) first and the overview (grade 1) second. The other reverses them. Both passages count as relevant. Which metric tells the two rankings apart?",
    options: [
      "nDCG@2 with graded relevance",
      "MRR@2",
      "Recall@2",
      "Precision@2",
    ],
    answer: "nDCG@2 with graded relevance",
    explanation:
      "Both rankings have a relevant result first and both contain the same two relevant passages, so MRR, recall and precision tie. Only nDCG uses the grades, scoring 1.00 for the first order and 0.80 for the reversed one with linear gain.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-mrr-and-ndcg-debug-ndcg-up-recall-down",
    lectures: [20],
    tags: ["mrr-and-ndcg"],
    type: "scenario",
    prompt:
      "After switching embedding models, offline nDCG@10 rose from 0.71 to 0.78, but recall@50 fell from 0.90 to 0.74 and users report missing answers. The eval code builds the ideal ranking by sorting the retrieved top 10 by grade.",
    fields: [
      {
        label: "Why did nDCG rise?",
        options: [
          "IDCG only uses retrieved documents, so nDCG measures ordering and does not penalize relevant documents the new model missed",
          "The new model ranks highly relevant documents earlier, so the regression must be in the generator",
          "nDCG uses exponential gain, which always inflates scores when recall falls",
        ],
        answer: "IDCG only uses retrieved documents, so nDCG measures ordering and does not penalize relevant documents the new model missed",
      },
      {
        label: "Best next step",
        options: [
          "Recompute IDCG from all judged documents for each query and compare the two models again",
          "Raise the cutoff to nDCG@50 with the same ideal computation",
          "Ship the new model, since nDCG is the more important metric",
        ],
        answer: "Recompute IDCG from all judged documents for each query and compare the two models again",
      },
    ],
    explanation:
      "When the ideal comes only from what was retrieved, missing documents cost nothing, so nDCG and recall can move in opposite directions. Standard IDCG uses all judged documents for the query, which restores the penalty for misses.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-mrr-and-ndcg-calculate-mrr-with-a-miss",
    lectures: [20],
    tags: ["mrr-and-ndcg"],
    type: "mcq",
    prompt:
      "For three queries, the first relevant result is at rank 1, at rank 4, and not within the cutoff. What is MRR?",
    options: [
      "About 0.42",
      "About 0.63",
      "0.40",
      "About 0.67",
    ],
    answer: "About 0.42",
    explanation:
      "Reciprocal ranks are 1, 0.25 and 0, and their mean is 1.25 ÷ 3 ≈ 0.42. Dropping the miss gives 0.63, inverting the mean rank of the two hits gives 0.40, and 0.67 is the hit rate.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-mrr-and-ndcg-pick-a-metric-for-two-tasks",
    lectures: [20],
    tags: ["mrr-and-ndcg"],
    type: "scenario",
    prompt:
      "Your pipeline retrieves 100 candidates, a cross-encoder reranks them to 10, and the generator reads the top 5. A separate feature maps an exact error code to its single help page. Pick the main offline metric for each.",
    fields: [
      {
        label: "First-stage retriever (100 candidates)",
        options: ["Recall@100", "nDCG@10", "MRR@10"],
        answer: "Recall@100",
      },
      {
        label: "Cross-encoder reranker with graded labels",
        options: ["Recall@100", "nDCG@10", "Hit rate@100"],
        answer: "nDCG@10",
      },
      {
        label: "Error-code lookup with one correct page",
        options: ["MAP", "Recall@100", "MRR@10"],
        answer: "MRR@10",
      },
    ],
    explanation:
      "The first stage only needs to get relevant documents into the pool, so recall at its cutoff fits. The reranker's job is order across graded results, which nDCG measures. A single-target lookup cares only about the first correct hit, which is MRR.",
    lessonAnchor: "under-the-hood",
  },
];
