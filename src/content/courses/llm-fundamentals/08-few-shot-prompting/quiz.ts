import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-few-shot-prompting-estimate-demo-cost",
    lectures: [8],
    tags: ["few-shot-prompting"],
    type: "number",
    prompt: "Your classifier prompt includes 6 demonstrations of about 180 tokens each. It runs 3 million times per month with no prompt caching. Input costs an illustrative $0.50 per million tokens. What do the demonstrations alone cost per month? Answer in whole US dollars.",
    answer: 1620,
    unit: "US dollars",
    explanation: "6 × 180 = 1,080 extra tokens per call. 1,080 × 3,000,000 = 3.24 billion tokens, or 3,240 million. 3,240 × $0.50 = $1,620 per month.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "llmf-few-shot-prompting-compare-fewshot-vs-finetune",
    lectures: [8],
    tags: ["few-shot-prompting"],
    type: "scenario",
    prompt: "Two teams ask whether to use few-shot prompting or fine-tuning. Team A routes tickets into 40 stable categories, has 8,000 reviewed tickets and runs 2 million calls a day. Team B tags sales notes with a label set that product managers change every week and has about 50 labeled examples.",
    fields: [
      {
        label: "What do you recommend for Team A?",
        options: [
          "Fine-tune a smaller model on the reviewed tickets",
          "Static few-shot with one demonstration per category",
          "Zero-shot with the 40 category names listed",
        ],
        answer: "Fine-tune a smaller model on the reviewed tickets",
      },
      {
        label: "What do you recommend for Team B?",
        options: [
          "Dynamic few-shot from the labeled pool, updated when labels change",
          "Fine-tune weekly on the 50 examples",
          "Fine-tune once and ignore label changes",
        ],
        answer: "Dynamic few-shot from the labeled pool, updated when labels change",
      },
    ],
    explanation: "Team A has plenty of data, stable labels and high volume, so 40 demos on every call would dominate cost and still under-cover categories. Team B's labels change weekly and data is scarce, so editing demonstrations is faster and cheaper than retraining.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-few-shot-prompting-debug-label-skew",
    lectures: [8],
    tags: ["few-shot-prompting"],
    type: "scenario",
    prompt: "Billing is 25% of real tickets, but your few-shot classifier labels 48% of tickets as Billing. The prompt has 8 demonstrations: 5 are Billing, and the last 3 in the list are all Billing.",
    fields: [
      {
        label: "What is the most likely cause?",
        options: [
          "Majority-label and recency bias from the demonstration set",
          "The model was pretrained on more billing text than account text",
          "Temperature is too high, so labels are sampled at random",
        ],
        answer: "Majority-label and recency bias from the demonstration set",
      },
      {
        label: "What is the next experiment?",
        options: [
          "Balance labels across demos, interleave their order, and re-run the same eval set",
          "Add three more Billing demos that cover edge cases",
          "Move the instruction to the end of the prompt and keep the demos as they are",
        ],
        answer: "Balance labels across demos, interleave their order, and re-run the same eval set",
      },
    ],
    explanation: "The skew matches the demo mix and the run of Billing labels at the end. Zhao et al. documented both biases. Fix the balance and order, then measure on unchanged eval tickets to confirm.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-few-shot-prompting-explain-icl",
    lectures: [8],
    tags: ["few-shot-prompting"],
    type: "multiple",
    prompt: "Which statements about in-context learning are correct?",
    answers: [
      "The weights do not change; demonstrations only condition the current forward pass",
      "Reordering the same demonstrations can change accuracy noticeably",
      "The format and label set shown in the demonstrations strongly shape the output",
    ],
    options: [
      "The weights do not change; demonstrations only condition the current forward pass",
      "Reordering the same demonstrations can change accuracy noticeably",
      "The format and label set shown in the demonstrations strongly shape the output",
      "The model briefly fine-tunes on the demonstrations for the rest of the session",
      "Order does not matter because attention sees every token at once",
      "Adding more demonstrations improves accuracy monotonically",
    ],
    explanation: "ICL is conditioning, not training, so nothing persists between calls. Attention sees all tokens, but models still show recency bias, so order matters. Gains plateau and can reverse as demos are added.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-few-shot-prompting-design-dynamic-pipeline",
    lectures: [8],
    tags: ["few-shot-prompting"],
    type: "order",
    prompt: "Design a dynamic few-shot pipeline that still benefits from prefix caching. Put the steps in order.",
    steps: [
      "Embed every example in the labeled pool offline",
      "Embed the incoming ticket at request time",
      "Retrieve the nearest examples and enforce label balance",
      "Build the prompt with static instructions first and the retrieved demos after them",
      "Call the model and parse the label",
    ],
    explanation: "The pool is embedded once. Each request embeds its input, retrieves neighbors and balances labels. Static instructions go first so that prefix can be cached, and the changing demos come after it.",
    lessonAnchor: "under-the-hood",
  },
];
