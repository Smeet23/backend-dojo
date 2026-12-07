import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-embeddings-match-the-intent",
    lectures: [1],
    tags: ["embeddings"],
    type: "mcq",
    prompt: "A shopper searches “where is my package?” Which article is the best semantic candidate for their problem?",
    options: [
      "Packaging sizes for warehouse staff",
      "Track a shipment",
      "Request packaging materials",
      "Edit a saved shipping address",
    ],
    answer: "Track a shipment",
    explanation: "The question is about the location of a shipment. “Track” is a useful match in meaning even though the wording differs.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-embeddings-retrieve-before-answering",
    lectures: [1],
    tags: ["embeddings"],
    type: "order",
    prompt: "Trace a search from an already-indexed corpus to an answer with evidence.",
    steps: [
      "Encode the customer question as a vector",
      "Rank the stored passage vectors against the question",
      "Fetch the original text behind the best candidates",
      "Give the evidence and original question to the answer model",
    ],
    explanation: "The vectors help select passages. The original text is what the answer model reads.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-embeddings-choose-the-retrieval-signal",
    lectures: [1],
    tags: ["embeddings"],
    type: "multiple",
    prompt: "Which searches are strong candidates for testing embedding retrieval?",
    options: [
      "Check whether a user has an administrator role in a database",
      "Find help articles that describe the same issue in different wording",
      "Look up a single ticket by its exact unique ID",
      "Match “I can’t get in” with a guide titled “Recover your account”",
    ],
    answers: [
      "Match “I can’t get in” with a guide titled “Recover your account”",
      "Find help articles that describe the same issue in different wording",
    ],
    explanation: "Semantic search helps when wording varies. Unique IDs and authoritative account fields are usually better handled by exact lookup.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "ragf-embeddings-replace-an-embedding-model",
    lectures: [1],
    tags: ["embeddings"],
    type: "scenario",
    prompt: "You replace the question encoder with a new embedding model. Its vectors have the same dimension as the old vectors, but search quality collapses.",
    fields: [
      {
        label: "What should you verify first?",
        options: [
          "The query and indexed vectors come from compatible encoders",
          "The answer model can write markdown",
          "The vector index still returns exactly five titles",
        ],
        answer: "The query and indexed vectors come from compatible encoders",
      },
      {
        label: "What is a safe recovery?",
        options: [
          "Re-embed with the new model or query the old index with a compatible encoder",
          "Change the answer prompt and keep comparing incompatible vectors",
          "Attach both models’ vectors to each query without a matching index",
        ],
        answer: "Re-embed with the new model or query the old index with a compatible encoder",
      },
    ],
    explanation: "Same dimension does not establish a common vector space. Search relies on comparable representations.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "ragf-embeddings-open-the-evidence",
    lectures: [1],
    tags: ["embeddings"],
    type: "mcq",
    prompt: "The search result for a refund question is top-ranked. Its passage explains payment methods and gives no refund rule. Which next action makes sense?",
    options: [
      "Use the top result as proof that the policy is present",
      "Inspect other results or look for the refund policy before answering",
      "Cite the payment-method passage for any refund answer",
      "Convert the similarity score into a refund amount",
    ],
    answer: "Inspect other results or look for the refund policy before answering",
    explanation: "Ranking finds candidates. The evidence needs to contain the requested fact.",
    lessonAnchor: "takeaway",
  },
];
