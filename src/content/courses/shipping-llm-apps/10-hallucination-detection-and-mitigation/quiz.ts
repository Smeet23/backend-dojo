import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-hallucination-detection-sample-size",
    lectures: [10],
    tags: ["hallucination-detection-and-mitigation"],
    type: "number",
    prompt:
      "You expect a response-level hallucination rate of about 5% on one product line and want to measure it within ±1 percentage point at 95% confidence. Using n = 1.96² × p(1 − p) / e², how many sampled responses do you need? Round up to the next whole number.",
    answer: 1825,
    unit: "responses",
    explanation:
      "1.96² = 3.8416. p(1 − p) = 0.05 × 0.95 = 0.0475. e² = 0.01² = 0.0001. n = 3.8416 × 0.0475 / 0.0001 = 1,824.76, so 1,825 responses for that slice.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "shipping-hallucination-detection-inline-check",
    lectures: [10],
    tags: ["hallucination-detection-and-mitigation"],
    type: "mcq",
    prompt:
      "A streaming support assistant handles 2 million answers a day with a tight latency budget. You need an inline check that every sentence is supported by the chunk it cites. Accurate offline measurement already runs on a sample. Which inline design fits best?",
    answer: "A code check that cited IDs were retrieved, plus a small NLI-style classifier per sentence before it is streamed",
    options: [
      "A code check that cited IDs were retrieved, plus a small NLI-style classifier per sentence before it is streamed",
      "A strong LLM judge on every full answer before any token is shown",
      "Chain-of-Verification on every answer, with independent verification questions",
      "No inline check; rely on the offline sample and thumbs-down feedback",
    ],
    explanation:
      "Existence checks are free and a small classifier is cheap enough per sentence at this volume, so verified sentences can still stream. A strong judge or Chain-of-Verification on every answer adds full model calls to the latency path. Offline sampling alone lets wrong answers reach users.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "shipping-hallucination-detection-over-refusal",
    lectures: [10],
    tags: ["hallucination-detection-and-mitigation"],
    type: "scenario",
    prompt:
      "After you raise the groundedness threshold from 0.5 to 0.8, the measured hallucination rate falls from 3% to 0.8%. Two weeks later, support reports the bot \"won't answer anything\", and the ticket deflection rate has dropped by a third.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The stricter threshold blocks many correct answers, so the abstention rate rose sharply",
          "The groundedness classifier silently stopped running, letting bad answers through",
          "Retrieval quality degraded at the same time, unrelated to the threshold",
        ],
        answer: "The stricter threshold blocks many correct answers, so the abstention rate rose sharply",
      },
      {
        label: "Best next step",
        options: [
          "Plot answer rate against hallucination rate on labeled dev data and pick the lowest threshold that meets the agreed risk target",
          "Remove the groundedness check, since users prefer answers",
          "Raise the threshold further so that the remaining answers are always correct",
        ],
        answer: "Plot answer rate against hallucination rate on labeled dev data and pick the lowest threshold that meets the agreed risk target",
      },
    ],
    explanation:
      "Hallucination rate and abstention rate trade off, and only one was being watched. A coverage-risk curve on labeled data finds the threshold that meets the risk target while answering as much as possible. Removing the check or tightening it further just moves to an extreme.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-hallucination-detection-citations",
    lectures: [10],
    tags: ["hallucination-detection-and-mitigation"],
    type: "mcq",
    prompt:
      "Your RAG answers now include a chunk ID after every sentence, and a code check confirms every cited ID was in the retrieved set. A teammate says this guarantees the answers are grounded. What is wrong with that claim?",
    answer: "A real, retrieved chunk can be cited for a claim it does not contain, so support must be checked separately",
    options: [
      "A real, retrieved chunk can be cited for a claim it does not contain, so support must be checked separately",
      "Nothing is wrong; if the ID exists in the retrieved set, the sentence must come from that chunk",
      "IDs are insufficient only when temperature is above 0; at temperature 0 citations are always accurate",
      "The check is wrong only for long chunks; short chunks guarantee the cited claim is present",
    ],
    explanation:
      "Existence and support are separate checks. Models attach real citations to claims the source does not state, which is a convincing form of hallucination. A classifier or judge must test whether each claim is entailed by its cited chunk. Temperature and chunk length do not change this.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-hallucination-detection-measure",
    lectures: [10],
    tags: ["hallucination-detection-and-mitigation"],
    type: "multiple",
    prompt:
      "An interviewer asks how you would measure hallucination rate in production. Which of these belong in a strong answer? Select all that apply.",
    answers: [
      "Sample traces stratified by intent, and report a separate flagged slice from thumbs-down and escalations",
      "Split answers into atomic claims and verify each against the retrieved context",
      "Validate the verifier on human-labeled claims and correct its raw rate with TPR and TNR",
      "Slice the rate by product line and document source",
    ],
    options: [
      "Sample traces stratified by intent, and report a separate flagged slice from thumbs-down and escalations",
      "Split answers into atomic claims and verify each against the retrieved context",
      "Validate the verifier on human-labeled claims and correct its raw rate with TPR and TNR",
      "Slice the rate by product line and document source",
      "Use the thumbs-down rate as the hallucination rate",
      "Score whole answers 1–10 for factuality and average them",
    ],
    explanation:
      "A defensible rate needs a representative sample, claim-level verification, a validated and corrected verifier, and slices that reveal where it concentrates. Thumbs-down is sparse and skewed, and 1–10 whole-answer scores are noisy and miss single bad claims in long answers.",
    lessonAnchor: "under-the-hood",
  },
];
