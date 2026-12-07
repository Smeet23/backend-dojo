import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-chain-of-thought-find-the-uncheckable-claim",
    lectures: [9],
    tags: ["chain-of-thought"],
    type: "mcq",
    prompt: "A planning assistant says it chose Supplier A because it delivers sooner, but the answer only shows Supplier A’s delivery date. What would make the explanation checkable?",
    answer: "Show both relevant delivery dates from the quotes and compare them",
    options: [
      "Add a longer description of why fast delivery matters",
      "Repeat the supplier’s name in the final answer",
      "Replace the quote dates with the model’s confidence score",
      "Show both relevant delivery dates from the quotes and compare them",
    ],
    explanation: "The decision depends on a comparison. The explanation needs the relevant evidence from both options.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-chain-of-thought-audit-order-total",
    lectures: [9],
    tags: ["chain-of-thought"],
    type: "number",
    prompt: "A repair order contains four parts at $9 each and $7 shipping. An assistant claims “4 × $9 = $32, plus $7 shipping.” Calculate the correct total.",
    answer: 43,
    unit: "US dollars",
    explanation: "Four parts cost $36. Adding $7 shipping gives $43. The assistant’s subtotal used the right price and incorrect arithmetic.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-chain-of-thought-choose-an-audit-check",
    lectures: [9],
    tags: ["chain-of-thought"],
    type: "multiple",
    prompt: "A customer asks for an explanation of an invoice. Which checks would help you verify the answer itself?",
    answers: [
      "Check that its quantities and unit prices match the invoice",
      "Recalculate the subtotal and any stated fees",
    ],
    options: [
      "Check whether the same answer appears on two identical calls",
      "Count the number of words in its explanation",
      "Check that its quantities and unit prices match the invoice",
      "Recalculate the subtotal and any stated fees",
    ],
    explanation: "A useful audit verifies both the inputs and the calculation. Length and repetition cannot establish either.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-chain-of-thought-trace-the-reliable-calculation",
    lectures: [9],
    tags: ["chain-of-thought"],
    type: "order",
    prompt: "Your checkout assistant needs to show how a final amount was calculated. Trace the product workflow from order data to a checkable answer.",
    steps: [
      "Fetch the authoritative quantity, prices, and fees",
      "Calculate the subtotal and total in application code",
      "Pass those values to the assistant for a concise explanation",
      "Display the verified total with the supporting amounts",
    ],
    explanation: "Use trusted data and code for the arithmetic. The explanation shows the checked inputs and results to the customer.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-chain-of-thought-4",
    lectures: [9],
    tags: ["chain-of-thought"],
    type: "scenario",
    prompt: "A shop assistant gives a confident total for a three-item order. Its explanation shows the right formula but uses an out-of-date price for one item.",
    fields: [
      {
        label: "What should be checked first?",
        options: [
          "The input prices against the current catalogue",
          "Whether the explanation has three steps",
          "Whether the answer uses enough technical vocabulary",
        ],
        answer: "The input prices against the current catalogue",
      },
      {
        label: "How could the product make this calculation reliable?",
        options: [
          "Ask for more prose before showing the same figures",
          "Increase temperature and keep the old price list",
          "Use pricing data and code to compute the total, then explain the result",
        ],
        answer: "Use pricing data and code to compute the total, then explain the result",
      },
    ],
    explanation: "A checkable explanation exposes the input error. Exact billing is a good fit for trusted data and deterministic arithmetic.",
    lessonAnchor: "example",
  },
];
