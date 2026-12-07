import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-evaluating-rag-answers-golden-set-interval",
    lectures: [23],
    tags: ["evaluating-rag-answers"],
    type: "number",
    prompt:
      "Your golden set has 400 questions and the current pass rate is 90%. Using 95% interval half-width = 1.96 × √(p(1 − p) ÷ n), how wide is the interval on each side, in percentage points? Round to one decimal place.",
    answer: 2.9,
    unit: "percentage points",
    explanation:
      "√(0.9 × 0.1 ÷ 400) = √0.000225 = 0.015. 1.96 × 0.015 = 0.0294, or about 2.9 points. A change smaller than that is hard to tell apart from noise.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-evaluating-rag-answers-judge-scale",
    lectures: [23],
    tags: ["evaluating-rag-answers"],
    type: "mcq",
    prompt:
      "You are setting up an LLM judge for faithfulness and need its scores to be stable enough to gate releases. Which setup do you choose?",
    options: [
      "A PASS/FAIL label per answer with a short rubric, reasoning before the verdict, validated against human labels with Cohen's kappa",
      "A 1–10 score per answer, averaged across the golden set, with no human labels needed because the judge is a stronger model",
      "A 1–10 score per answer from three different judges, keeping the highest score to reduce false failures",
      "BLEU against a reference answer, because it is deterministic and costs nothing to run",
    ],
    answer:
      "A PASS/FAIL label per answer with a short rubric, reasoning before the verdict, validated against human labels with Cohen's kappa",
    explanation:
      "Binary labels with a narrow rubric are more consistent than fine-grained scales, and agreement with humans must be measured, not assumed. BLEU measures word overlap, not support by the context.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-evaluating-rag-answers-diagnose-metrics",
    lectures: [23],
    tags: ["evaluating-rag-answers"],
    type: "scenario",
    prompt:
      "After a prompt change, your dashboard shows context recall unchanged at 0.92, faithfulness down from 0.95 to 0.81 and answer relevance unchanged. Retrieval code and index did not change.",
    fields: [
      {
        label: "What failed?",
        options: [
          "The generator now makes claims the retrieved context does not support",
          "Retrieval stopped finding the evidence needed for the reference answers",
          "The answers stopped addressing the user's question",
        ],
        answer: "The generator now makes claims the retrieved context does not support",
      },
      {
        label: "Next step",
        options: [
          "Read the failing answers' unsupported claims and diff the old and new prompts",
          "Increase k so more chunks reach the model",
          "Retrain the embedding model on the golden set",
        ],
        answer: "Read the failing answers' unsupported claims and diff the old and new prompts",
      },
    ],
    explanation:
      "Context recall held, so the evidence still arrives. Faithfulness fell, so the model adds unsupported claims. That points at the prompt change, not retrieval.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-evaluating-rag-answers-judge-biases",
    lectures: [23],
    tags: ["evaluating-rag-answers"],
    type: "multiple",
    prompt: "Which are documented biases of LLM judges that your evaluation design should control for?",
    options: [
      "Preferring whichever answer appears first in a pairwise comparison",
      "Preferring longer, more verbose answers",
      "Rating outputs from its own model family higher",
      "Always scoring lower than human raters, so pass rates are pessimistic",
      "Being unable to judge answers that contain citations",
    ],
    answers: [
      "Preferring whichever answer appears first in a pairwise comparison",
      "Preferring longer, more verbose answers",
      "Rating outputs from its own model family higher",
    ],
    explanation:
      "Position, verbosity and self-preference biases are documented in the MT-Bench study. Judges are not uniformly harsher than humans, so you measure agreement instead of assuming a direction. Citations do not stop a judge from working.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-evaluating-rag-answers-ci-gate",
    lectures: [23],
    tags: ["evaluating-rag-answers"],
    type: "order",
    prompt:
      "An interviewer asks how you would set up evaluation for a new RAG assistant from scratch. Put the steps in order.",
    steps: [
      "Collect 200–500 real questions, stratified by type, including unanswerable ones",
      "Write reference answers and relevance labels for those questions",
      "Hand-label a sample and validate the LLM judge's rubric against it with Cohen's kappa",
      "Run retrieval and generation metrics on every prompt, model or index change as a CI gate",
      "Monitor production with sampled judge runs, thumbs, citation clicks and escalations, and add failures to the golden set",
    ],
    explanation:
      "You need questions before labels, and labels before you can validate a judge. Only a validated judge can gate CI. Production signals then feed new failures back into the golden set.",
    lessonAnchor: "interview-answer",
  },
];
