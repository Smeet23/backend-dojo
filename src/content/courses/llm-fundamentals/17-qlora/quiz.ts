import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-qlora-estimate-raw-base-weight-size",
    lectures: [17],
    tags: ["qlora"],
    type: "number",
    prompt: "A frozen base has 4 billion weights. Each weight uses 4 bits. Estimate raw weight storage in decimal GB, ignoring metadata and everything else in GPU memory. Eight bits make a byte. One GB is 1 billion bytes.",
    answer: 2,
    unit: "GB",
    explanation: "Four billion weights × 4 bits is 16 billion bits. Dividing by eight gives 2 billion bytes, or 2 GB.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-qlora-identify-a-qlora-training-run",
    lectures: [17],
    tags: ["qlora"],
    type: "multiple",
    prompt: "Which settings describe the key pieces of a QLoRA training run?",
    answers: [
      "Freeze the original weights in a low-bit representation",
      "Train LoRA adapter weights on task examples",
    ],
    options: [
      "Update every quantized base weight as the optimizer’s main target",
      "Run the quantized model only to generate answers",
      "Freeze the original weights in a low-bit representation",
      "Train LoRA adapter weights on task examples",
    ],
    explanation: "QLoRA lowers memory for the frozen base while training the adapters. Running a low-bit model by itself is quantized inference.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-qlora-trace-the-training-setup",
    lectures: [17],
    tags: ["qlora"],
    type: "order",
    prompt: "Arrange the steps for a QLoRA run that loads a quantized model, sets up an adapter, trains, and checks it.",
    steps: [
      "Load the compatible quantized base model",
      "Attach trainable LoRA adapters to the frozen base",
      "Run training on the task examples",
      "Evaluate the resulting adapted model on held-out cases",
    ],
    explanation: "The adapter is attached to a base model before it can be trained. Evaluate the trained result against independent examples.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-qlora-4",
    lectures: [17],
    tags: ["qlora"],
    type: "scenario",
    prompt: "A LoRA training run fails because the frozen base weights occupy most of the available GPU memory. The team wants to continue training the adapters.",
    fields: [
      {
        label: "Which change is characteristic of QLoRA?",
        options: [
          "Skip training and serve the pretrained model",
          "Store the frozen base in a supported low-bit format and train the adapters",
          "Update every low-bit base weight directly",
        ],
        answer: "Store the frozen base in a supported low-bit format and train the adapters",
      },
      {
        label: "What would tell you the new setup succeeded for the product?",
        options: [
          "Training fits and the adapted model passes its held-out evaluation",
          "The weights are smaller on disk, regardless of task quality",
          "The training script ran once, regardless of memory or accuracy",
        ],
        answer: "Training fits and the adapted model passes its held-out evaluation",
      },
    ],
    explanation: "A low-bit base addresses weight memory. Successful adaptation also depends on the quality measured after training.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-qlora-diagnose-memory-after-load",
    lectures: [17],
    tags: ["qlora"],
    type: "mcq",
    prompt: "The 4-bit base loads successfully, but a long training batch still causes a memory error. What does this suggest?",
    answer: "Total training memory includes temporary computations and training state as well as the stored base weights",
    options: [
      "Quantization must have changed the training labels",
      "A successful model load proves any training batch fits",
      "The optimizer must be updating the base model because memory increased",
      "Total training memory includes temporary computations and training state as well as the stored base weights",
    ],
    explanation: "A lower-bit base saves weight memory. Batch and sequence size still affect the rest of the training workload.",
    lessonAnchor: "where-it-shows-up",
  },
];
