import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-fine-tuning-with-lora-pick-training-or-context",
    lectures: [16],
    tags: ["fine-tuning-with-lora"],
    type: "mcq",
    prompt: "A support team wants its classifier to follow a stable set of internal categories. It also wants customers to see daily changes to the refund policy. Which need is a better fit for testing a LoRA adapter?",
    answer: "Adapting classification behavior to the stable internal categories",
    options: [
      "Adapting classification behavior to the stable internal categories",
      "Refreshing the latest refund policy as it changes every day",
      "Looking up the signed-in customer’s order number",
      "Counting the current prompt before it reaches the model",
    ],
    explanation: "The adapter can learn a repeatable task from examples. Supply current policy or customer facts at request time.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-fine-tuning-with-lora-decide-what-to-keep-for-deployment",
    lectures: [16],
    tags: ["fine-tuning-with-lora"],
    type: "multiple",
    prompt: "A team saves the LoRA adapter as a separate artifact after evaluation. Which artifacts does it need to reproduce the same adapted setup?",
    answers: [
      "The trained adapter",
      "The compatible base model revision",
    ],
    options: [
      "The trained adapter",
      "The compatible base model revision",
      "Any model with the same context window",
      "A newly initialized adapter of the same size",
    ],
    explanation: "A separately saved adapter needs compatible base weights. Context length and adapter size alone do not establish compatibility.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-fine-tuning-with-lora-4",
    lectures: [16],
    tags: ["fine-tuning-with-lora"],
    type: "scenario",
    prompt: "Prompt examples helped your company categorize tickets, but accuracy on several stable internal labels is still low. A reviewed set of labeled tickets is available.",
    fields: [
      {
        label: "What would you train with LoRA?",
        options: [
          "Every weight in the pretrained model",
          "A new tokenizer from the list of label names",
          "Small adapters attached to a frozen pretrained model",
        ],
        answer: "Small adapters attached to a frozen pretrained model",
      },
      {
        label: "How should you measure the gain?",
        options: [
          "Compare the number of digits in each model’s parameter count",
          "Compare against the prompt baseline on held-out reviewed tickets",
          "Evaluate only the tickets used for training",
        ],
        answer: "Compare against the prompt baseline on held-out reviewed tickets",
      },
    ],
    explanation: "LoRA learns an adaptation from examples. A consistent held-out evaluation shows whether it improves the actual task.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-fine-tuning-with-lora-evaluate-an-adapter",
    lectures: [16],
    tags: ["fine-tuning-with-lora"],
    type: "order",
    prompt: "The team wants to measure its existing prompt before paying for an adapter training run. Put the steps for assessing the adapter’s effect in order.",
    steps: [
      "Hold out a reviewed set of tickets",
      "Measure the prompt baseline on those held-out tickets",
      "Train the adapter on other tickets",
      "Evaluate the adapted model on the held-out set and compare with the baseline",
    ],
    explanation: "Use a consistent evaluation set and keep those examples outside training. Here you record the baseline before training the candidate you will compare against.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-fine-tuning-with-lora-debug-the-labels-first",
    lectures: [16],
    tags: ["fine-tuning-with-lora"],
    type: "mcq",
    prompt: "Two reviewers consistently label the same kind of invoice-export failure differently. The adapted classifier also varies on those tickets. Which change should you try before tuning the adapter settings?",
    answer: "Agree on a labeling rule and resolve conflicting training examples",
    options: [
      "Agree on a labeling rule and resolve conflicting training examples",
      "Measure only the easiest examples",
      "Treat the newest label as correct without checking why reviewers differ",
      "Add more duplicate tickets with the same conflicting labels",
    ],
    explanation: "The adapter learns from the labels it sees. A consistent policy gives training and evaluation a clearer target.",
    lessonAnchor: "example",
  },
];
