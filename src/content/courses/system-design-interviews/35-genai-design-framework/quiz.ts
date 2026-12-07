import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-genai-design-framework-monthly-cost",
    lectures: [35],
    tags: ["genai-design-framework"],
    type: "number",
    prompt:
      "An assistant serves 3 million requests a month. Each request sends 5,000 input tokens and gets 400 output tokens. Prices are $3 per million input tokens and $15 per million output tokens, with no caching. What is the monthly model cost, in thousands of dollars? Give a whole number.",
    answer: 63,
    unit: "thousand $",
    explanation:
      "Per request: 5,000 × $3/M = $0.015 and 400 × $15/M = $0.006, so $0.021. Times 3M requests = $63,000, which is 63 thousand dollars.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-genai-design-framework-approach-choice",
    lectures: [35],
    tags: ["genai-design-framework"],
    type: "mcq",
    prompt:
      "A legal team wants answers about its 40,000 internal contracts. Contracts are added daily, every answer must cite the clause, and the assistant takes no actions. Which AI approach should you propose first?",
    options: [
      "RAG over the contracts, with citations to retrieved clauses",
      "Fine-tune a model on the contracts so it memorises them",
      "An autonomous agent that browses the contract store with tools",
      "A long prompt that pastes all contracts into the context window",
    ],
    answer: "RAG over the contracts, with citations to retrieved clauses",
    explanation:
      "The knowledge is private, changes daily and needs citations, which is exactly what RAG gives by updating an index. Fine-tuning teaches behaviour, not reliable facts, and goes stale. An agent adds cost and failure modes for no needed actions, and 40,000 contracts do not fit in any context window.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-genai-design-framework-peak-429",
    lectures: [35],
    tags: ["genai-design-framework"],
    type: "scenario",
    prompt:
      "A support assistant launches. Off-peak it is fine. At the daily peak of 30 QPS, about 20% of model calls return HTTP 429 and p95 latency triples. Each request sends about 6,000 input tokens. The provider quota is 8M input tokens per minute.",
    fields: [
      {
        label: "Cause",
        options: [
          "Peak demand is about 10.8M input tokens per minute, above the 8M quota",
          "The vector database is overloaded and slows every request",
          "The model's context window is too small for 6,000 tokens",
        ],
        answer: "Peak demand is about 10.8M input tokens per minute, above the 8M quota",
      },
      {
        label: "Next step",
        options: [
          "Cut tokens per request with prompt caching and a smaller context, route easy queries to a smaller model, and request a quota increase",
          "Retry every 429 immediately with no backoff until it succeeds",
          "Raise the number of retrieved chunks so fewer follow-up questions are asked",
        ],
        answer:
          "Cut tokens per request with prompt caching and a smaller context, route easy queries to a smaller model, and request a quota increase",
      },
    ],
    explanation:
      "30 × 60 × 6,000 = 10.8M input tokens per minute, which exceeds the quota, so the provider throttles. The fix lowers token demand and raises supply; immediate retries amplify the overload, and more chunks add tokens.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-genai-design-framework-fine-tune-myths",
    lectures: [35],
    tags: ["genai-design-framework"],
    type: "multiple",
    prompt: "Which statements about choosing between prompting, RAG, fine-tuning and agents are correct? Select all that apply.",
    options: [
      "Fine-tuning is best for format, tone or narrow skills, not for adding facts that change",
      "An agent is justified only when the steps are not known in advance and tools are needed",
      "RAG lets you update knowledge by re-indexing documents instead of retraining weights",
      "Fine-tuning on your documents removes the need for retrieval and citations",
      "A multi-agent system is the safest default because each agent has a narrow role",
    ],
    answers: [
      "Fine-tuning is best for format, tone or narrow skills, not for adding facts that change",
      "An agent is justified only when the steps are not known in advance and tools are needed",
      "RAG lets you update knowledge by re-indexing documents instead of retraining weights",
    ],
    explanation:
      "Fine-tuning shapes behaviour but does not reliably store or cite changing facts, so it does not replace retrieval. Multi-agent designs multiply cost and compounding errors; start with the simplest approach that meets the quality bar.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-genai-design-framework-order",
    lectures: [35],
    tags: ["genai-design-framework"],
    type: "order",
    prompt: "Put the steps of a GenAI design answer in the order you would present them.",
    steps: [
      "Requirements, including quality bar, TTFT, cost per request and safety rules",
      "Choose the AI approach: prompt, RAG, fine-tune, workflow or agent",
      "Estimate tokens, cost per month and peak tokens per minute or GPUs",
      "Draw the indexing pipeline and the online request pipeline with guardrails",
      "Give the evaluation plan: golden set, CI gates and online signals",
      "Cover failure modes, the degradation ladder and scaling",
    ],
    explanation:
      "Requirements set the quality and cost bar, which decide the approach. The approach decides the token math and pipelines, and the evaluation plan, failure modes and scaling check the whole design.",
    lessonAnchor: "what-it-means",
  },
];
