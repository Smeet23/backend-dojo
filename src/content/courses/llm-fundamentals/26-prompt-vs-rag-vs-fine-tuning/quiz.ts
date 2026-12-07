import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-prompt-vs-rag-vs-fine-tuning-daily-savings",
    lectures: [26],
    tags: ["prompt-vs-rag-vs-fine-tuning"],
    type: "number",
    prompt:
      "An intent router handles 1,000,000 messages a day. The prompted version sends 2,500 input tokens per message to a model priced at $0.40 per million input tokens. A fine-tuned small model needs only 250 input tokens per message but is priced at $0.80 per million input tokens. Ignoring output tokens and training cost, how many dollars a day does the fine-tuned model save? Whole number.",
    answer: 800,
    unit: "$/day",
    explanation:
      "Prompted: 2,500 × 1,000,000 = 2.5B tokens × $0.40/M = $1,000 a day. Fine-tuned: 250 × 1,000,000 = 0.25B tokens × $0.80/M = $200 a day. The saving is $800 a day, before training and re-evaluation costs.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-prompt-vs-rag-vs-fine-tuning-policy-bot",
    lectures: [26],
    tags: ["prompt-vs-rag-vs-fine-tuning"],
    type: "mcq",
    prompt:
      "An internal assistant must answer from HR policies that change several times a month. Answers must cite the policy section, and contractors must not see employee-only policies. Which approach fits best?",
    answer: "RAG over the policies with per-user access filters and citations, plus a system prompt for tone",
    options: [
      "RAG over the policies with per-user access filters and citations, plus a system prompt for tone",
      "LoRA fine-tune a model on the policies each month, with a system prompt asking it to cite sections",
      "Put every policy in a long system prompt and ask the model to skip employee-only sections for contractors",
      "Fully fine-tune a larger model on the policies so it memorizes them more reliably than LoRA would",
    ],
    explanation:
      "Changing facts, citations and access control all point to retrieval: it updates in minutes, returns sources and can filter per user. Facts in weights can't be cited or filtered, and asking the model to hide sections in a shared prompt is not access control.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-prompt-vs-rag-vs-fine-tuning-stale-tune",
    lectures: [26],
    tags: ["prompt-vs-rag-vs-fine-tuning"],
    type: "scenario",
    prompt:
      "In March a team LoRA-tuned a model on their product docs. In June, users report that the bot uses the right tone but quotes old prices and sometimes describes features that never existed. Retrieval is not used anywhere.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Facts were put into the weights: they went stale after March, and fine-tuning on new facts tends to raise hallucination",
          "The LoRA rank was too low to store all the product facts, so a higher rank would fix it",
          "The temperature is too high, so the model samples wrong prices",
        ],
        answer:
          "Facts were put into the weights: they went stale after March, and fine-tuning on new facts tends to raise hallucination",
      },
      {
        label: "Best next step",
        options: [
          "Move product facts into a RAG index with citations and keep the tuned model only for tone and format",
          "Retrain the LoRA adapter every week on the latest docs",
          "Add 'only state current prices' to the system prompt",
        ],
        answer: "Move product facts into a RAG index with citations and keep the tuned model only for tone and format",
      },
    ],
    explanation:
      "Fine-tuning taught the behavior (tone) well but is a poor, static fact store. Weekly retraining is slow and still can't cite, and a prompt instruction can't supply facts the model doesn't have. Retrieval fixes freshness and grounding.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-prompt-vs-rag-vs-fine-tuning-why-not-facts",
    lectures: [26],
    tags: ["prompt-vs-rag-vs-fine-tuning"],
    type: "multiple",
    prompt:
      "An interviewer asks why fine-tuning is a weak way to give a model your company's knowledge. Select all the correct reasons.",
    answers: [
      "Models learn new facts through fine-tuning slowly, and learning them can increase hallucination",
      "Facts stored in weights have no source to cite and can't be filtered per user",
      "Updating a fact needs a new training, evaluation and deployment cycle",
    ],
    options: [
      "Models learn new facts through fine-tuning slowly, and learning them can increase hallucination",
      "Facts stored in weights have no source to cite and can't be filtered per user",
      "Updating a fact needs a new training, evaluation and deployment cycle",
      "LoRA adapters can only change output style and cannot change any facts the model states",
      "Fine-tuned models ignore anything placed in their context window",
    ],
    explanation:
      "Research shows slow learning of new facts and more hallucination, and weights give no citations, no ACLs and slow updates. LoRA can shift factual outputs, just unreliably, and fine-tuned models still read their context, which is why RAG plus fine-tuning works.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-prompt-vs-rag-vs-fine-tuning-order",
    lectures: [26],
    tags: ["prompt-vs-rag-vs-fine-tuning"],
    type: "order",
    prompt:
      "You're asked how you'd approach a new LLM feature where nobody knows yet whether it needs RAG or fine-tuning. Put the steps in the order you'd do them.",
    steps: [
      "Build an eval set from real cases and a prompted baseline",
      "Label each failure as a knowledge, format, style, skill or cost problem",
      "Add RAG for missing or stale knowledge and re-run the evals",
      "Fine-tune (for example LoRA) for the behavior failures that remain",
      "Distill or move to a smaller tuned model if cost or latency is still too high",
    ],
    explanation:
      "Evals come first so every change is measured. Failures decide the lever: retrieval for knowledge, fine-tuning for remaining behavior gaps, then a smaller model to cut cost once quality is locked in.",
    lessonAnchor: "under-the-hood",
  },
];
