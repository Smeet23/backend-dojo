import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-chunking-strategies-pick-the-complete-passage",
    lectures: [3],
    tags: ["chunking-strategies"],
    type: "mcq",
    prompt: "A shipping guide says “Free returns apply to domestic orders. International orders follow the seller’s return policy.” Which index entry best answers whether an international order has free returns?",
    options: [
      "The full return paragraph with its heading",
      "Only “International orders”",
      "A neighboring paragraph about the label printer",
      "Only “Free returns apply to domestic orders”",
    ],
    answer: "The full return paragraph with its heading",
    explanation: "The paragraph contains the policy distinction and its context. Small isolated fragments can lose the exception.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-chunking-strategies-inspect-the-boundaries",
    lectures: [3],
    tags: ["chunking-strategies"],
    type: "multiple",
    prompt: "You notice a lot of plausible but incomplete answers from your long manual. Which tests are relevant to chunking?",
    options: [
      "Change the answer model before examining any retrieved text",
      "Check whether chunks keep conditions with the rule they qualify",
      "Check whether repeated overlap fills the top results with near-duplicates",
      "Use the file’s modified date as the only test of chunk quality",
    ],
    answers: [
      "Check whether chunks keep conditions with the rule they qualify",
      "Check whether repeated overlap fills the top results with near-duplicates",
    ],
    explanation: "Examine both evidence completeness and repetition. Each can be affected by how the index was split.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "ragf-chunking-strategies-repair-a-split",
    lectures: [3],
    tags: ["chunking-strategies"],
    type: "order",
    prompt: "Trace a focused test after discovering that a paragraph was split in the middle of an exception.",
    steps: [
      "Inspect the original section and its current chunks",
      "Change the split so the rule and exception stay together",
      "Reindex the affected text",
      "Run the same questions and compare the retrieved passages",
    ],
    explanation: "A change to chunk boundaries affects what is indexed. Rebuild the affected entries before rerunning the comparison.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-chunking-strategies-two-query-shapes",
    lectures: [3],
    tags: ["chunking-strategies"],
    type: "scenario",
    prompt: "Your docs include brief error-code entries and legal policy sections with many exceptions. A single split setting looks good on codes but misses qualifiers in policies.",
    fields: [
      {
        label: "What would you try on policy pages?",
        options: [
          "Split on sections or paragraphs that retain their exceptions",
          "Remove headings to make all chunks shorter",
          "Split every sentence into individual words",
        ],
        answer: "Split on sections or paragraphs that retain their exceptions",
      },
      {
        label: "How should you evaluate the change?",
        options: [
          "Count only how many chunks exist",
          "Check both code lookups and exception-heavy questions",
          "Test only questions answered by article titles",
        ],
        answer: "Check both code lookups and exception-heavy questions",
      },
    ],
    explanation: "Different document structures have different needs. Use representative cases from both groups.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "ragf-chunking-strategies-choose-an-overlap-tradeoff",
    lectures: [3],
    tags: ["chunking-strategies"],
    type: "mcq",
    prompt: "Adding overlap recovers answers across boundaries, but the top five now contain three copies of almost the same text. What would you measure next?",
    options: [
      "How often the duplicated text gets a slightly different score",
      "Useful distinct evidence after reducing overlap or combining near-duplicates",
      "Only the total number of repeated chunks",
      "The maximum model output size without inspecting retrieval",
    ],
    answer: "Useful distinct evidence after reducing overlap or combining near-duplicates",
    explanation: "Overlap can preserve context and repeat evidence. Evaluate how much new information the final list gives the answer model.",
    lessonAnchor: "example",
  },
];
