import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-agentic-rag-worst-case-latency",
    lectures: [18],
    tags: ["agentic-rag"],
    type: "number",
    prompt:
      "A corrective RAG loop runs up to 3 rounds. Each round is retrieve (200 ms) then grade (800 ms, documents graded in parallel). A query rewrite (600 ms) runs only before rounds 2 and 3. After the last round, the answer is generated (1,500 ms). There is no router. What is the worst-case latency, when all three rounds fail grading? Answer in whole milliseconds.",
    answer: 5700,
    unit: "ms",
    explanation:
      "3 × (200 + 800) = 3,000 ms for the rounds, 2 × 600 = 1,200 ms for the rewrites, plus 1,500 ms to generate: 5,700 ms. The one-shot path is 200 + 1,500 = 1,700 ms, so the worst case is about 3.4× slower.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-agentic-rag-choose-a-fallback",
    lectures: [18],
    tags: ["agentic-rag"],
    type: "mcq",
    prompt:
      "An internal HR assistant answers questions about confidential policies. No query may leave the company network, you cannot fine-tune the model, and p95 latency must stay under 4 seconds. First-pass retrieval sometimes misses. Which design fits?",
    options: [
      "Corrective RAG with a web-search fallback when the grader rejects every document",
      "A grader on retrieved documents; on failure, one rewritten internal search, then abstain with what was not found",
      "Self-RAG, training the model to emit reflection tokens for retrieval and support",
      "A ReAct agent with an internal search tool and no step limit, so it can keep searching until it finds the policy",
    ],
    answer: "A grader on retrieved documents; on failure, one rewritten internal search, then abstain with what was not found",
    explanation:
      "Web fallback breaks the confidentiality rule, Self-RAG needs fine-tuning, and an unbounded loop breaks the latency budget. A graded, single internal retry with a defined abstain answer meets all three constraints.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-agentic-rag-follow-the-stop-rule",
    lectures: [18],
    tags: ["agentic-rag"],
    type: "scenario",
    prompt:
      "18% of queries now hit the 3-round budget. Traces for one failure show the queries: \"member renew scheduled export link\", then \"export link permissions\", then \"export features overview\". The grader rejects all documents from rounds 2 and 3.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Query drift: each rewrite drops constraints from the original question",
          "The grader's thresholds are too loose, so it accepts irrelevant documents",
          "The retrieval budget is too small for this kind of question",
        ],
        answer: "Query drift: each rewrite drops constraints from the original question",
      },
      {
        label: "Best next step",
        options: [
          "Rewrite from the original question each round and require its key entities to stay in the query",
          "Raise the budget to 6 rounds so more rewrites can run",
          "Skip the grader on later rounds so the loop ends sooner",
        ],
        answer: "Rewrite from the original question each round and require its key entities to stay in the query",
      },
    ],
    explanation:
      "The trace shows the query getting more generic each round, so later retrievals return generic pages the grader rightly rejects. Anchoring each rewrite to the original question fixes the cause. More rounds would only drift further.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-agentic-rag-self-rag-vs-crag",
    lectures: [18],
    tags: ["agentic-rag"],
    type: "multiple",
    prompt: "Which statements about Self-RAG and Corrective RAG are correct?",
    options: [
      "Self-RAG fine-tunes the generator to emit reflection tokens for retrieval, relevance, support and usefulness",
      "CRAG uses a separate lightweight evaluator whose scores choose between Correct, Incorrect and Ambiguous actions",
      "Self-RAG is a prompting pattern that works unchanged on any off-the-shelf model",
      "Adding more retrieval rounds reliably increases answer accuracy",
      "Because retrieval is cheap, each extra loop adds little latency",
    ],
    answers: [
      "Self-RAG fine-tunes the generator to emit reflection tokens for retrieval, relevance, support and usefulness",
      "CRAG uses a separate lightweight evaluator whose scores choose between Correct, Incorrect and Ambiguous actions",
    ],
    explanation:
      "The Self-RAG paper trains Llama 2 models to emit reflection tokens; prompted graders only imitate it. Extra rounds often drift or add noise, and each loop adds serial LLM calls for grading and rewriting, not just a retrieval.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-agentic-rag-compare-to-one-search",
    lectures: [18],
    tags: ["agentic-rag"],
    type: "scenario",
    prompt:
      "An interviewer asks: \"Your agentic RAG beats one-shot RAG on accuracy. How do you show it is worth shipping?\"",
    fields: [
      {
        label: "What should you log for every query?",
        options: [
          "The full trajectory: route, each query, documents, grader verdicts, tokens and time per step",
          "Only the final answer and whether a judge marked it correct",
          "Only the total latency and total cost",
        ],
        answer: "The full trajectory: route, each query, documents, grader verdicts, tokens and time per step",
      },
      {
        label: "Which comparison decides where to use the loop?",
        options: [
          "Accuracy, p95 latency and cost per query, against the one-shot baseline, broken down by query type",
          "Average accuracy over all queries, since a higher average means the loop should run on every query",
          "The number of queries where the agent ran at least two rounds",
        ],
        answer: "Accuracy, p95 latency and cost per query, against the one-shot baseline, broken down by query type",
      },
    ],
    explanation:
      "Trajectories show why the loop helped or wasted steps. A per-type comparison with latency and cost shows which queries earn the loop, so a router can send the rest down the cheap path.",
    lessonAnchor: "likely-follow-ups",
  },
];
