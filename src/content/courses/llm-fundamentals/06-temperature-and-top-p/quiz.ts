import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-temperature-and-top-p-compare-single-knob-changes",
    lectures: [6],
    tags: ["temperature-and-top-p"],
    type: "multiple",
    prompt: "Which changes can narrow the output choices while keeping the original prompt and model fixed?",
    answers: [
      "Lower top-p to retain a smaller cumulative set",
      "Lower the positive temperature to concentrate probability on higher-scoring tokens",
    ],
    options: [
      "Increase temperature to spread probability more evenly among candidates",
      "Increase the maximum reply length",
      "Lower the positive temperature to concentrate probability on higher-scoring tokens",
      "Lower top-p to retain a smaller cumulative set",
    ],
    explanation: "A lower cutoff can exclude more candidates. A lower temperature makes the distribution more concentrated, even before a cutoff.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-temperature-and-top-p-probability-after-filtering",
    lectures: [6],
    tags: ["temperature-and-top-p"],
    type: "number",
    prompt: "After top-p, the only eligible tokens had original probabilities of 0.50 and 0.25. Their combined probability was 0.75. After adjusting the eligible probabilities to sum to one, what percent chance does the first token have? Round to the nearest whole percent.",
    answer: 67,
    unit: "percent",
    explanation: "Divide 0.50 by 0.75. This gives two thirds, or 67% rounded to the nearest whole percent.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-temperature-and-top-p-follow-the-sampler",
    lectures: [6],
    tags: ["temperature-and-top-p"],
    type: "order",
    prompt: "Arrange the stages for a sampler that applies temperature and then top-p.",
    steps: [
      "Use temperature to form the next-token probability distribution",
      "Keep the smallest leading set that reaches the requested cumulative mass",
      "Rescale the kept probabilities so they add up to one",
      "Sample one of the kept tokens",
    ],
    explanation: "The top-p cutoff works on the temperature-adjusted distribution. Sampling happens on the resulting smaller distribution.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-temperature-and-top-p-4",
    lectures: [6],
    tags: ["temperature-and-top-p"],
    type: "scenario",
    prompt: "Your subject-line generator produces four candidates with probabilities of 45%, 35%, 15%, and 5%. You want to allow the first two and rule out the rest for this step.",
    fields: [
      {
        label: "Which top-p setting achieves that with the given distribution?",
        options: [
          "0.75",
          "0.45",
          "0.90",
        ],
        answer: "0.75",
      },
      {
        label: "Which knob would you test separately to sharpen or flatten the distribution itself?",
        options: [
          "Maximum output tokens",
          "Context window",
          "Temperature",
        ],
        answer: "Temperature",
      },
    ],
    explanation: "The first candidate reaches 45%, and the first two together reach 80%. The sampler needs both to reach 75%. Temperature changes the distribution before the cutoff.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-temperature-and-top-p-compare-quality-not-just-variance",
    lectures: [6],
    tags: ["temperature-and-top-p"],
    type: "mcq",
    prompt: "Lower temperature makes your ticket classifier repeat the same wrong label more often. What result would actually show that the change helped?",
    answer: "Higher classification accuracy on the same reviewed tickets",
    options: [
      "Shorter classification responses",
      "Identical responses from two runs on a single mislabeled ticket",
      "Higher classification accuracy on the same reviewed tickets",
      "Fewer different labels produced, regardless of correctness",
    ],
    explanation: "Consistency and correctness measure different outcomes. Compare the predictions against the same reviewed labels.",
    lessonAnchor: "where-it-shows-up",
  },
];
