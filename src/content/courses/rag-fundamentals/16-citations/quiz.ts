import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-citations-citation-precision",
    lectures: [16],
    tags: ["citations"],
    type: "number",
    prompt:
      "An answer has 8 statements and 12 citations in total. Using the ALCE definition, an entailment check marks 3 of the 12 citations as irrelevant. What is the answer's citation precision? Give a whole-number percentage.",
    answer: 75,
    unit: "%",
    explanation:
      "Citation precision is relevant citations divided by all citations: (12 − 3) ÷ 12 = 9 ÷ 12 = 75%. The statement count matters for citation recall, not precision.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-citations-choose-a-citation-mechanism",
    lectures: [16],
    tags: ["citations"],
    type: "mcq",
    prompt:
      "A legal team wants each claim highlighted in the exact contract clause it came from. A wrong highlight is a serious bug. The model can be any provider, and you control the prompt. Which approach fits best?",
    options: [
      "Inline [n] markers in the answer, rendered as links to each contract's first page",
      "Structured output listing claim, source ID and quoted span, with code checking the ID is in the supplied set and the quote is an exact substring",
      "Post-hoc attribution that links each sentence to the contract with the highest embedding similarity",
      "Cite the full contract for every claim so no supporting clause is missed",
    ],
    answer:
      "Structured output listing claim, source ID and quoted span, with code checking the ID is in the supplied set and the quote is an exact substring",
    explanation:
      "Exact highlighting needs a span you can locate and verify. Structured claims with quotes let code reject invented IDs and mismatched quotes before rendering. Add a per-claim entailment check on top for support.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-citations-debug-valid-but-unsupported",
    lectures: [16],
    tags: ["citations"],
    type: "scenario",
    prompt:
      "Your dashboard shows 100% of citation IDs are valid. Users still report that the linked page \"doesn't say that\". An NLI audit of 300 answers finds citation recall of 58%. Most failing claims cite a page about the right feature.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The model cites topically related passages that do not entail the specific claim",
          "The model is inventing citation IDs that point outside the supplied passages",
          "Retrieval recall is low, so the relevant pages never reached the prompt",
        ],
        answer: "The model cites topically related passages that do not entail the specific claim",
      },
      {
        label: "Best next step",
        options: [
          "Add a per-claim entailment check and drop or flag claims that fail it",
          "Tighten the ID validation so it also checks the document title",
          "Raise top-k so more pages are available to cite",
        ],
        answer: "Add a per-claim entailment check and drop or flag claims that fail it",
      },
    ],
    explanation:
      "Valid IDs rule out invented citations, and the cited pages are on topic, so the gap is support. Only an entailment check per claim catches a real, relevant source that leaves the claim unstated.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-citations-alce-definitions",
    lectures: [16],
    tags: ["citations"],
    type: "multiple",
    prompt: "Which statements about ALCE-style citation metrics are correct?",
    options: [
      "A statement counts toward citation recall when the concatenation of its cited passages entails it",
      "A citation is irrelevant if it does not support the statement alone and the remaining citations still support it without it",
      "Citation recall is the fraction of retrieved passages that the answer cites",
      "If every cited ID exists in the supplied set, citation precision is 100%",
      "High citation precision and recall guarantee the answer is factually correct",
    ],
    answers: [
      "A statement counts toward citation recall when the concatenation of its cited passages entails it",
      "A citation is irrelevant if it does not support the statement alone and the remaining citations still support it without it",
    ],
    explanation:
      "Citation recall is per statement and checks entailment, not how many retrieved passages were used. Valid IDs say nothing about support, and citations show traceability, not truth: a wrong source gives a well-cited wrong answer.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-citations-verify-a-citation",
    lectures: [16],
    tags: ["citations"],
    type: "order",
    prompt: "Put the steps of a production citation pipeline in order.",
    steps: [
      "Send retrieved passages to the model as numbered blocks with stable IDs",
      "Have the model return claims, each with source IDs and a quoted span",
      "Reject any ID that is not in the supplied set and any quote that is not in its passage",
      "Run a per-claim entailment check against the cited passages",
      "Drop or flag unsupported claims, and abstain if none remain",
      "Render each kept claim with a link to the source location and version",
    ],
    explanation:
      "Cheap code checks (ID validity, quote substring) come before the costly entailment check. Unsupported claims are removed before anything is shown, and links carry location and version so the reader can verify them.",
    lessonAnchor: "interview-answer",
  },
];
