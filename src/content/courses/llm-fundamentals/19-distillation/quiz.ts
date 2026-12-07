import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-distillation-soften-with-temperature",
    lectures: [19],
    tags: ["distillation"],
    type: "number",
    prompt: "A teacher outputs logits 4.0 for Account and 0.0 for Billing (two classes only). Using p_i = exp(z_i / T) / Σ exp(z_j / T) with T = 2, what probability does the softened teacher give Account? Answer as a percent rounded to the nearest whole number. (e ≈ 2.718)",
    answer: 88,
    unit: "%",
    explanation: "Dividing by T gives logits 2 and 0. e² ≈ 7.389, so p = 7.389 / (7.389 + 1) ≈ 0.881, or 88%. At T = 1 it would be about 98%, so the higher temperature exposes more of the Billing signal.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-distillation-token-or-sequence",
    lectures: [19],
    tags: ["distillation"],
    type: "scenario",
    prompt: "You want an 8B student for ticket routing and summarization. Option 1: the teacher is your own fine-tuned 70B open-weight model, which uses the same tokenizer family as the student. Option 2: the teacher is a closed API model that returns text and the top 5 log-probabilities per token.",
    fields: [
      {
        label: "Which distillation method does the open-weight teacher allow that the API teacher does not?",
        options: [
          "Token-level KD that matches the full next-token distribution at every position",
          "Sequence-level KD, training the student on teacher-generated text",
          "Hard-label cross-entropy on human-labeled tickets",
        ],
        answer: "Token-level KD that matches the full next-token distribution at every position",
      },
      {
        label: "What must you check before using the API teacher's outputs?",
        options: [
          "Whether the provider's terms permit training a model on its outputs",
          "Whether the API's context window is at least as long as the student's",
          "Whether the API model uses the same temperature as your training run",
        ],
        answer: "Whether the provider's terms permit training a model on its outputs",
      },
    ],
    explanation: "Token-level KD needs the full logits and a compatible vocabulary, which you have with your own weights. Sequence-level KD works with either teacher. Closed-model terms commonly restrict training competing models on outputs, so that is a gating check.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-distillation-debug-copied-errors",
    lectures: [19],
    tags: ["distillation"],
    type: "scenario",
    prompt: "A distilled 8B ticket router agrees with the 70B teacher on 97% of a teacher-labeled test set. In production, escalations for password-reset tickets doubled. A human audit shows the teacher itself misroutes 30% of password tickets to Billing, and the student does the same.",
    fields: [
      {
        label: "Root cause",
        options: [
          "The student learned the teacher's errors, and the test set measured agreement with the teacher, not correctness",
          "The temperature was too high, which made the student over-confident on Billing",
          "The T² factor overweighted the hard labels, which pushed tickets toward Billing",
        ],
        answer: "The student learned the teacher's errors, and the test set measured agreement with the teacher, not correctness",
      },
      {
        label: "Next step",
        options: [
          "Correct or filter the teacher's password labels, keep a hard-label loss on human labels, and score against human labels",
          "Raise T so the student sees more of the teacher's distribution for password tickets",
          "Distill again from the same teacher with twice as many password examples",
        ],
        answer: "Correct or filter the teacher's password labels, keep a hard-label loss on human labels, and score against human labels",
      },
    ],
    explanation: "A student imitates its teacher, including systematic mistakes, and teacher agreement hides them. Fixing the targets and measuring against independent labels addresses both. Higher T flattens rather than sharpens, and T² scales the soft term, not the hard term.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-distillation-why-soft-targets",
    lectures: [19],
    tags: ["distillation"],
    type: "mcq",
    prompt: "Why can a student learn more from the teacher's softened probabilities than from the teacher's top label alone?",
    answer: "The probabilities on wrong classes show which answers are nearly right, which a one-hot label discards",
    options: [
      "The probabilities on wrong classes show which answers are nearly right, which a one-hot label discards",
      "Soft targets copy the teacher's internal weights into the student through the gradients",
      "Softened targets are always more accurate than the true labels, so the hard-label loss can be dropped",
      "A higher temperature makes the student's own predictions sharper at inference time",
    ],
    explanation: "Relative probabilities of incorrect classes, the dark knowledge, encode similarity structure the student can generalize from. No weights are transferred, the teacher can be wrong so the hard-label term still helps, and the student runs at T = 1 at inference.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-distillation-compress-the-pipeline",
    lectures: [19],
    tags: ["distillation"],
    type: "order",
    prompt: "Your 70B teacher meets quality on a narrow high-volume task but is too expensive. You decide to distill into an 8B student and serve it in 4-bit. Put the steps in order.",
    steps: [
      "Collect representative prompts and generate teacher outputs, filtering out wrong or low-quality ones",
      "Train the 8B student on the filtered teacher outputs (plus human labels where available)",
      "Evaluate the student against human labels on the target task",
      "Quantize the trained student and re-check quality and latency",
    ],
    explanation: "Teacher data comes first and should be filtered, since the student copies errors. Validate the student at full precision before quantizing, so you can tell distillation losses apart from quantization losses.",
    lessonAnchor: "trade-offs",
  },
];
