import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-self-attention-causal-positions",
    lectures: [3],
    tags: ["self-attention"],
    type: "multiple",
    prompt: "For the causal model sequence “Ravi / found / the / key”, which listed positions may the token “found” attend to?",
    answers: [
      "Ravi",
      "found",
    ],
    options: [
      "Ravi",
      "found",
      "key",
      "the",
    ],
    explanation: "At the second position, causal attention can use the first position and itself. The later positions fall outside its allowed context.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-self-attention-one-attention-step",
    lectures: [3],
    tags: ["self-attention"],
    type: "order",
    prompt: "Put the operations for how one position gathers information through self-attention in order.",
    steps: [
      "Compare the current query with the allowed keys",
      "Convert the comparison scores into attention weights",
      "Combine the associated value vectors using those weights",
    ],
    explanation: "Query and key comparisons produce the weights. The weights control how much of each value is combined.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-self-attention-interpret-a-weight",
    lectures: [3],
    tags: ["self-attention"],
    type: "mcq",
    prompt: "In one attention head, position A gets a higher weight than position B. What can you conclude about this operation?",
    answer: "The value from A is multiplied by a larger coefficient than the value from B",
    options: [
      "The final output must contain the word at A",
      "The token at B was removed from the input",
      "Every attention head used A more than B",
      "The value from A is multiplied by a larger coefficient than the value from B",
    ],
    explanation: "The weights describe this particular mix of values. Later computation and other heads also influence the final output.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-self-attention-4",
    lectures: [3],
    tags: ["self-attention"],
    type: "scenario",
    prompt: "An assistant reads a long transcript about two orders and assigns the cancellation to the wrong customer. The transcript includes both order IDs and both statuses.",
    fields: [
      {
        label: "Which mechanism can bring earlier order information into the model’s current representation?",
        options: [
          "Self-attention",
          "Vocabulary decoding",
          "Output token pricing",
        ],
        answer: "Self-attention",
      },
      {
        label: "What should you try feeding it first?",
        options: [
          "More records so the model has more examples of orders",
          "Only the customer’s name and the latest status for any order",
          "The matching order ID and its status in a clearly labeled record",
        ],
        answer: "The matching order ID and its status in a clearly labeled record",
      },
    ],
    explanation: "Attention can use context across positions. Supplying the relevant record makes it easier for the model to associate the right ID with the right status.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-self-attention-the-thing-that-flows",
    lectures: [3],
    tags: ["self-attention"],
    type: "mcq",
    prompt: "You already have the attention weight for each allowed token position. Which vectors do you need to build the information that moves to the current position?",
    answer: "The values",
    options: [
      "The raw numeric token IDs",
      "The values",
      "The keys",
      "The queries",
    ],
    explanation: "Queries and keys helped decide the weights. The values are the vectors you actually mix.",
    lessonAnchor: "what-it-means",
  },
];
