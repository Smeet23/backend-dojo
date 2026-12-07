import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-debugging-rag-stage-product",
    lectures: [24],
    tags: ["debugging-rag"],
    type: "number",
    prompt:
      "Traces over your golden set give these conditional pass rates: fact in corpus 0.95, parsed correctly 0.98, gold chunk in top 50 candidates 0.90, survives reranking to top 5 0.85, answered faithfully 0.92. What end-to-end accuracy do you expect? Answer as a percentage, rounded to the nearest whole number.",
    answer: 66,
    unit: "percent",
    explanation:
      "0.95 × 0.98 × 0.90 × 0.85 × 0.92 ≈ 0.655, or 66%. The rerank stage at 0.85 is the weakest factor, so improving the generator alone cannot get far.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-debugging-rag-first-fix",
    lectures: [24],
    tags: ["debugging-rag"],
    type: "mcq",
    prompt:
      "You bucket 80 wrong answers by first failing stage: parsing 31, candidate retrieval 18, rerank and filters 9, prompt assembly 6, generation 16. You have one sprint. What do you work on?",
    options: [
      "Parsing, starting with the document types behind those 31 failures",
      "Generation, by moving to a larger model, since the model writes every answer",
      "Candidate retrieval, by switching to a new embedding model and reindexing",
      "All five stages a little, so each bucket shrinks evenly",
    ],
    answer: "Parsing, starting with the document types behind those 31 failures",
    explanation:
      "Parsing is the largest bucket and sits upstream of everything else, so fixing it also helps later stages. A bigger model cannot recover facts that parsing destroyed.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-debugging-rag-acl-post-filter",
    lectures: [24],
    tags: ["debugging-rag"],
    type: "scenario",
    prompt:
      "Users in a small department get vague answers, while other departments are fine. Traces show ANN returns 50 candidates, and the ACL filter then removes 47 of them. The final prompt holds 3 weak chunks, and the department's own relevant documents never appear.",
    fields: [
      {
        label: "Which stage fails first?",
        options: [
          "Rerank and filters: the ACL filter runs after the top-k search",
          "Generation: the model ignores the department's documents",
          "Parsing: the department's documents were extracted incorrectly",
        ],
        answer: "Rerank and filters: the ACL filter runs after the top-k search",
      },
      {
        label: "Fix",
        options: [
          "Apply the ACL filter inside the vector search, or over-fetch until enough permitted candidates remain",
          "Tell the model in the prompt to prefer the department's documents",
          "Increase the number of chunks the model receives from 5 to 20",
        ],
        answer: "Apply the ACL filter inside the vector search, or over-fetch until enough permitted candidates remain",
      },
    ],
    explanation:
      "Post-filtering a global top 50 leaves almost nothing for a small permission scope. Filtering during the search keeps the candidate pool inside the user's scope. Prompt instructions cannot retrieve documents that were never fetched.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-debugging-rag-blame-hallucination",
    lectures: [24],
    tags: ["debugging-rag"],
    type: "mcq",
    prompt:
      "An answer states a wrong number. The trace shows the final prompt contains a chunk with exactly that wrong number, extracted from a table whose columns shifted. How do you classify this failure?",
    options: [
      "A parsing failure: the model faithfully used a garbled context",
      "A generation failure: the model hallucinated the number",
      "A retrieval failure: the retriever ranked the wrong chunk first",
      "A prompt-assembly failure: the chunk was placed in the middle of the prompt",
    ],
    answer: "A parsing failure: the model faithfully used a garbled context",
    explanation:
      "The number came from the context, so the model was faithful. The first stage that lost the correct fact is extraction, where the table columns shifted. Calling it a hallucination sends the fix to the wrong stage.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-debugging-rag-triage-order",
    lectures: [24],
    tags: ["debugging-rag"],
    type: "order",
    prompt: "An interviewer hands you one wrong answer and its trace. Order the checks you would make.",
    steps: [
      "Confirm the fact exists in an indexed source document",
      "Compare the parsed text with the source page",
      "Find the chunk that holds the fact and check it is complete",
      "Check that the chunk is in the top-k candidates before reranking",
      "Check that it survives reranking and metadata or ACL filters",
      "Check that it appears in the final prompt without truncation",
      "Check that the answer and its citations match the chunk",
    ],
    explanation:
      "Each check assumes the earlier stages passed. Stop at the first stage that fails, because every later stage only sees what that stage produced.",
    lessonAnchor: "what-it-means",
  },
];
