import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-scaling-laws-and-training-memory-training-flops",
    lectures: [25],
    tags: ["scaling-laws-and-training-memory"],
    type: "number",
    prompt: "Estimate the training compute for a 7B-parameter model trained on 2 trillion tokens using C ≈ 6·N·D. Answer in units of 10^22 FLOPs, to one decimal place.",
    answer: 8.4,
    unit: "×10^22 FLOPs",
    explanation: "6 × 7×10^9 × 2×10^12 = 84×10^21 = 8.4×10^22 FLOPs.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-scaling-laws-and-training-memory-overtrain",
    lectures: [25],
    tags: ["scaling-laws-and-training-memory"],
    type: "mcq",
    prompt: "Your company will pretrain one model and then serve it to millions of users for a year. With a fixed training budget, the Chinchilla-optimal choice is a 30B model on 600B tokens. Which plan is usually better for total cost?",
    answer: "A smaller model, such as 8B, trained on far more tokens than 20 per parameter",
    options: [
      "A smaller model, such as 8B, trained on far more tokens than 20 per parameter",
      "The 30B model on 600B tokens, since compute-optimal minimizes total cost",
      "A 120B model on 150B tokens, since bigger models learn more per token",
      "Two 15B models on 300B tokens each, ensembled at inference",
    ],
    explanation: "Chinchilla minimizes training compute only. Inference cost scales with parameter count on every request, so overtraining a smaller model to similar quality lowers lifetime cost. That is why Llama 3 8B saw over 15T tokens.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-scaling-laws-and-training-memory-oom",
    lectures: [25],
    tags: ["scaling-laws-and-training-memory"],
    type: "scenario",
    prompt: "A full fine-tune of a 7B model with AdamW in mixed precision runs out of memory on a single 80 GB GPU before the first optimizer step. Batch size is already 1. The engineer had budgeted 14 GB for the BF16 weights.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Gradients, an FP32 master copy and two Adam moments bring the total to about 16 bytes per parameter, roughly 112 GB before activations",
          "BF16 weights actually take 4 bytes per parameter on this GPU",
          "The tokenizer vocabulary is too large to fit alongside the model",
        ],
        answer: "Gradients, an FP32 master copy and two Adam moments bring the total to about 16 bytes per parameter, roughly 112 GB before activations",
      },
      {
        label: "Best next step",
        options: [
          "Shard with FSDP or ZeRO-3 across several GPUs and enable gradient checkpointing, or switch to LoRA or QLoRA",
          "Reduce the learning rate so optimizer state stays small",
          "Use plain data parallelism across 4 GPUs",
        ],
        answer: "Shard with FSDP or ZeRO-3 across several GPUs and enable gradient checkpointing, or switch to LoRA or QLoRA",
      },
    ],
    explanation: "Mixed-precision Adam needs 2 + 2 + 4 + 4 + 4 = 16 bytes per parameter. Sharding divides that across GPUs, and LoRA removes most gradients and optimizer state. Plain data parallelism copies everything to every GPU.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-scaling-laws-and-training-memory-moe-memory",
    lectures: [25],
    tags: ["scaling-laws-and-training-memory"],
    type: "mcq",
    prompt: "A mixture-of-experts model has about 47B total parameters and about 13B active per token (top-2 of 8 experts). What does that imply for serving?",
    answer: "Compute per token is close to a 13B dense model, but GPU memory must hold all 47B parameters",
    options: [
      "Compute per token is close to a 13B dense model, but GPU memory must hold all 47B parameters",
      "It needs the memory and compute of a 13B dense model, since unused experts stay on disk",
      "It needs the compute of a 47B dense model, since every expert runs and the router averages them",
      "It needs about 13B × 8 parameters of memory, one copy of the active set per expert",
    ],
    explanation: "The router sends each token to only 2 experts, so FLOPs follow active parameters. Any token may need any expert, so all experts must be resident in memory.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-scaling-laws-and-training-memory-parallelism",
    lectures: [25],
    tags: ["scaling-laws-and-training-memory"],
    type: "scenario",
    prompt: "You are planning to train a 70B model on 64 nodes of 8 GPUs each, with fast NVLink inside each node and slower networking between nodes. An interviewer asks how you would lay out parallelism.",
    fields: [
      {
        label: "Where should tensor parallelism go?",
        options: [
          "Inside each node, across its 8 NVLink-connected GPUs",
          "Across nodes, because the per-layer communication is light",
          "Nowhere; pipeline parallelism alone handles 70B",
        ],
        answer: "Inside each node, across its 8 NVLink-connected GPUs",
      },
      {
        label: "How should the remaining scale be used?",
        options: [
          "Pipeline stages across a few nodes, and data parallelism with ZeRO/FSDP sharding across the rest",
          "Plain data parallelism with full model replicas on every GPU",
          "Tensor parallelism across all 512 GPUs",
        ],
        answer: "Pipeline stages across a few nodes, and data parallelism with ZeRO/FSDP sharding across the rest",
      },
    ],
    explanation: "Tensor parallelism needs an all-reduce every layer, so it belongs on NVLink. Pipeline parallelism passes only activations between stages, which suits slower links. Sharded data parallelism scales the rest without replicating optimizer state.",
    lessonAnchor: "under-the-hood",
  },
];
