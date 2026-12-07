import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-evals-fundamentals-noise-band",
    lectures: [6],
    tags: ["evals-fundamentals"],
    type: "number",
    prompt:
      "Your golden set has 400 items and the allergy eval passes 90% of them. Using SE = √(p(1 − p)/n) and a 95% interval of ±1.96 × SE, what is the half-width of the interval in percentage points? Round to one decimal place.",
    answer: 2.9,
    unit: "points",
    explanation:
      "SE = √(0.9 × 0.1 / 400) = √0.000225 = 0.015. 1.96 × 0.015 = 0.0294, so about ±2.9 points. A 2-point drop between two independent runs would be inside the noise.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-evals-fundamentals-code-or-judge",
    lectures: [6],
    tags: ["evals-fundamentals"],
    type: "mcq",
    prompt:
      "Error analysis shows the assistant sometimes returns output your parser cannot read. The prompt already asks for JSON with fields name, ingredients and steps. You want an eval that runs on every CI build and on sampled production traffic at minimal cost. Which do you build?",
    answer: "A code check that parses the JSON and verifies the three required fields",
    options: [
      "A code check that parses the JSON and verifies the three required fields",
      "An LLM judge that rates format quality from 1 to 5",
      "An LLM judge asked whether the response is well structured, pass or fail",
      "A reference-based comparison of each output against a hand-written golden JSON",
    ],
    explanation:
      "The criterion is objective, so a deterministic check is exact, free and works on live traffic without references. A judge adds cost and its own errors, and golden outputs do not exist for production queries.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-evals-fundamentals-flat-average",
    lectures: [6],
    tags: ["evals-fundamentals"],
    type: "scenario",
    prompt:
      "After a prompt change, the overall pass rate on your 300-item golden set moves from 91% to 90%, inside the noise band, so CI passes. Within a week, support tickets about refund answers double.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "A regression concentrated in refund queries, hidden by the overall average",
          "Random sampling noise in production that the golden set cannot detect",
          "The LLM judge drifted because its provider updated the model",
        ],
        answer: "A regression concentrated in refund queries, hidden by the overall average",
      },
      {
        label: "Best next step",
        options: [
          "Slice results by query category and read the items that flipped from pass to fail between versions",
          "Grow the golden set to 3,000 items so the overall average becomes more precise",
          "Switch the judges to a 1–10 scale to capture smaller quality differences",
        ],
        answer: "Slice results by query category and read the items that flipped from pass to fail between versions",
      },
    ],
    explanation:
      "A small slice can collapse while the overall average barely moves. Per-category results and a paired list of flipped items show exactly where the change hurt. A bigger set or finer scale does not localize the problem.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-evals-fundamentals-gulfs",
    lectures: [6],
    tags: ["evals-fundamentals"],
    type: "mcq",
    prompt:
      "The prompt says \"suggest an easy recipe\". Some replies are three-ingredient dishes and others are 15-minute dishes with 14 ingredients. A teammate proposes switching to a larger model. What is the better diagnosis?",
    answer: "A specification failure: \"easy\" was never defined, so define it in the prompt before changing models",
    options: [
      "A specification failure: \"easy\" was never defined, so define it in the prompt before changing models",
      "A generalization failure: the model knows the rule but cannot apply it, so a larger model is the right fix",
      "A sampling problem: lowering temperature to 0 will make the interpretation of \"easy\" consistent",
      "A data problem: fine-tune on examples of easy recipes so the model learns the meaning",
    ],
    explanation:
      "The model is guessing because the requirement is ambiguous, and a larger model just guesses more expensively. Temperature 0 makes one guess repeatable, not correct for every input. Fine-tuning is a generalization fix, used only after the specification is clear.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-evals-fundamentals-build-order",
    lectures: [6],
    tags: ["evals-fundamentals"],
    type: "order",
    prompt:
      "An interviewer asks how you would set up evals for an LLM feature that has just launched. Put the steps in order.",
    steps: [
      "Sample and read about 100 real traces, noting what went wrong",
      "Group the notes into a taxonomy of failure modes and count each",
      "Fix obvious specification failures directly in the prompt",
      "Build a code check or validated LLM judge for each remaining frequent failure",
      "Run the evals on a versioned golden set as a gate on every prompt or model change",
    ],
    explanation:
      "Evals come from observed failures, so analysis comes first. Cheap prompt fixes come before evaluator work. Evaluators then become regression gates on the golden set.",
    lessonAnchor: "under-the-hood",
  },
];
