import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-fine-tuning-with-lora-count-params",
    lectures: [16],
    tags: ["fine-tuning-with-lora"],
    type: "number",
    prompt: "A 32-layer model has 4096 × 4096 query and value projections in every layer. You apply LoRA with rank r = 16 to only those two matrices in all 32 layers. How many trainable LoRA parameters is that? Give the exact count.",
    answer: 8388608,
    unit: "parameters",
    explanation: "Per matrix, r(d + k) = 16 × (4096 + 4096) = 131,072. Two matrices per layer across 32 layers gives 131,072 × 64 = 8,388,608, about 8.4M.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-fine-tuning-with-lora-pick-training-or-context",
    lectures: [16],
    tags: ["fine-tuning-with-lora"],
    type: "scenario",
    prompt: "A support team has two goals. It wants its classifier to follow a stable 40-label internal taxonomy, and it wants answers to reflect a refund policy that changes weekly. It has 20,000 reviewed tickets and a 24 GB GPU.",
    fields: [
      {
        label: "How should it handle the taxonomy?",
        options: [
          "Train a LoRA adapter on the reviewed tickets",
          "Retrieve similar tickets and their labels at request time with no training",
          "Run full fine-tuning of the 7B model on the 24 GB GPU",
        ],
        answer: "Train a LoRA adapter on the reviewed tickets",
      },
      {
        label: "How should it handle the refund policy?",
        options: [
          "Retrieve the current policy at request time",
          "Retrain the adapter each week on the new policy text",
          "Merge the policy into the base weights with a higher LoRA rank",
        ],
        answer: "Retrieve the current policy at request time",
      },
    ],
    explanation: "A stable taxonomy is behavior with plenty of labels, which is what LoRA is good at, and full fine-tuning a 7B model needs about 112 GB. Policy text is changing knowledge, so retrieval keeps it current without retraining.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-fine-tuning-with-lora-debug-forgetting",
    lectures: [16],
    tags: ["fine-tuning-with-lora"],
    type: "scenario",
    prompt: "After 5 epochs of LoRA training (r = 64, learning rate 1e-3) on 3,000 classification examples, task accuracy rose from 81% to 93%. Users now report the model ignores general instructions such as \"answer in Spanish\" and often replies with only a label.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Catastrophic forgetting from an aggressive training setup on narrow data",
          "The adapter was merged into the base weights, which changes the model's behavior",
          "The B matrix was initialized to zero, so the update never trained",
        ],
        answer: "Catastrophic forgetting from an aggressive training setup on narrow data",
      },
      {
        label: "Next step",
        options: [
          "Lower the learning rate and epochs, mix in general instruction data, and add a general-prompt regression suite",
          "Unmerge the adapter and serve it separately to restore general behavior",
          "Raise the rank to 256 so the adapter has room for both behaviors",
        ],
        answer: "Lower the learning rate and epochs, mix in general instruction data, and add a general-prompt regression suite",
      },
    ],
    explanation: "A high learning rate, many epochs and narrow data overwrite general behavior even with LoRA. Merging is mathematically identical to unmerged serving, and a zero-initialized B still trains because A is random.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-fine-tuning-with-lora-merge-latency",
    lectures: [16],
    tags: ["fine-tuning-with-lora"],
    type: "mcq",
    prompt: "An interviewer asks how LoRA affects inference latency compared with the base model. Which answer is correct?",
    answer: "After merging BA into W, the model has the original shape, so latency is unchanged",
    options: [
      "After merging BA into W, the model has the original shape, so latency is unchanged",
      "LoRA inserts bottleneck adapter layers in sequence, so every token pays a small extra delay",
      "LoRA makes inference faster because the model now uses low-rank matrices",
      "LoRA always roughly doubles latency because each layer computes both W and BA",
    ],
    explanation: "LoRA's update runs in parallel and W0 + (α / r)·BA is a plain matrix of the original size. Sequential bottleneck layers are Houlsby adapters, and the frozen W stays full-rank, so nothing gets faster.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-fine-tuning-with-lora-multi-tenant-serving",
    lectures: [16],
    tags: ["fine-tuning-with-lora"],
    type: "multiple",
    prompt: "You serve 50 enterprise customers, each with its own LoRA adapter on the same 8B base model. Which design choices are sound?",
    answers: [
      "Keep one base model in GPU memory and select the customer's adapter per request",
      "Store each adapter with the exact base model revision and chat template it was trained with",
      "Keep adapters unmerged in serving so different requests can use different adapters in one batch",
    ],
    options: [
      "Keep one base model in GPU memory and select the customer's adapter per request",
      "Store each adapter with the exact base model revision and chat template it was trained with",
      "Keep adapters unmerged in serving so different requests can use different adapters in one batch",
      "Merge all 50 adapters into the base weights once so no request pays adapter overhead",
      "Load adapters onto any newer base model release to pick up its improvements automatically",
    ],
    explanation: "Multi-LoRA serving keeps one base in memory and applies a small per-request update, which needs unmerged adapters. Merging all adapters together mixes every customer's update into one model, and an adapter trained on one base revision is not valid on another.",
    lessonAnchor: "likely-follow-ups",
  },
];
