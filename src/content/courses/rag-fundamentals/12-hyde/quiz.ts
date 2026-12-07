import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-hyde-found-the-hyde-step",
    lectures: [12],
    tags: ["hyde"],
    type: "mcq",
    prompt: "Both systems use a model before vector search. One asks it to restate the question. The other asks it to draft a short paragraph resembling a likely answer. Which step makes the second system HyDE?",
    options: [
      "Use the final answer as a filter for metadata",
      "Embed the hypothetical paragraph as the search input",
      "Embed the original question and discard the draft",
      "Add a source citation to the draft before searching",
    ],
    answer: "Embed the hypothetical paragraph as the search input",
    explanation: "HyDE searches with the embedding of a plausible document, so that paragraph provides document-like search wording.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "ragf-hyde-from-draft-to-evidence",
    lectures: [12],
    tags: ["hyde"],
    type: "order",
    prompt: "Arrange the HyDE retrieval and answer steps.",
    steps: [
      "Draft a plausible passage for the user’s question",
      "Embed the hypothetical passage",
      "Search the index and retrieve matching real passages",
      "Answer the original question from the real evidence",
    ],
    explanation: "The draft supplies the search vector. The retrieved corpus provides evidence for the answer.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-hyde-draft-conflicts-with-policy",
    lectures: [12],
    tags: ["hyde"],
    type: "scenario",
    prompt: "A generated draft says any member can regenerate a link. The real passage retrieved afterward says only administrators can do so.",
    fields: [
      {
        label: "Which role goes in the answer?",
        options: [
          "Any member, as stated by the draft",
          "Both equally",
          "Administrators only, as stated by the retrieved policy",
        ],
        answer: "Administrators only, as stated by the retrieved policy",
      },
      {
        label: "How can you evaluate this retrieval choice?",
        options: [
          "Score whether the draft sounds natural",
          "Check relevant hits and extra latency against embedding the original query",
          "Count how long the final answer is",
        ],
        answer: "Check relevant hits and extra latency against embedding the original query",
      },
    ],
    explanation: "Use the verified policy for the answer and measure whether the hypothetical input improved retrieval.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-hyde-know-when-to-try-hyde",
    lectures: [12],
    tags: ["hyde"],
    type: "multiple",
    prompt: "Which observations make HyDE worth testing on a query group?",
    options: [
      "The product can tolerate another model call for those queries",
      "The user already supplies a code resolved by an exact lookup",
      "Short paraphrased questions often miss documents with very different wording",
      "The evaluation would use only the draft itself as evidence",
    ],
    answers: [
      "Short paraphrased questions often miss documents with very different wording",
      "The product can tolerate another model call for those queries",
    ],
    explanation: "HyDE can enrich the search input but adds work. Measure evidence quality and cost on queries where that enrichment may help.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "ragf-hyde-debug-biased-hypotheses",
    lectures: [12],
    tags: ["hyde"],
    type: "mcq",
    prompt: "Drafts repeatedly assume a paid plan even when users ask about the Free plan. Real Free-plan passages rarely appear in results. What should you inspect first?",
    options: [
      "Whether the draft retains the plan constraint and directs search toward the right documents",
      "Whether answers cite a larger number of passages",
      "Whether the answer model can output the plan name in uppercase",
      "Whether the corpus can be sorted by recency instead of relevance",
    ],
    answer: "Whether the draft retains the plan constraint and directs search toward the right documents",
    explanation: "A guess in the hypothetical document can bias what gets retrieved. Compare the query and draft with the original constraint.",
    lessonAnchor: "where-it-shows-up",
  },
];
