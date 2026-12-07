import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-transformer-architecture-param-estimate",
    lectures: [2],
    tags: ["transformer-architecture"],
    type: "number",
    prompt:
      "Estimate the parameters in the transformer blocks of a dense model with 32 blocks and hidden size d = 4,096, using params ≈ 12 · L · d². Ignore embeddings and norms. Answer in billions, rounded to one decimal place.",
    answer: 6.4,
    unit: "billion parameters",
    explanation:
      "12 × 32 × 4,096² = 384 × 16,777,216 ≈ 6.44B, which rounds to 6.4. Adding Llama-2-7B's untied embedding and output matrices (about 0.26B) gives its 6.7B total.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-transformer-architecture-moe-memory",
    lectures: [2],
    tags: ["transformer-architecture"],
    type: "mcq",
    prompt:
      "You must serve a model on one 80 GB GPU in bf16 with no quantization. The candidates are Mixtral 8x7B (about 47B total, 13B active per token) and a dense 13B model. Which one can you deploy, and why?",
    answer: "The dense 13B model, because Mixtral needs about 94 GB just to hold all expert weights",
    options: [
      "The dense 13B model, because Mixtral needs about 94 GB just to hold all expert weights",
      "Mixtral, because only 13B parameters are active, so it needs about 26 GB",
      "Mixtral, because the router loads only the two chosen experts from disk for each token",
      "Either one, because both run about 13B parameters of compute per token",
    ],
    explanation:
      "MoE saves compute, not memory: every expert must be resident because any token may route to it. 47B × 2 bytes ≈ 94 GB exceeds 80 GB, while 13B × 2 bytes ≈ 26 GB fits with room for the KV cache.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-transformer-architecture-ttft-debug",
    lectures: [2],
    tags: ["transformer-architecture"],
    type: "scenario",
    prompt:
      "After you start including a 40,000-token policy document in every request, time to first token rises from 0.3 s to 3 s. Time per output token is unchanged.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Prefill must run every block over all 40,000 prompt tokens before the first output token",
          "Each output token now runs a separate forward pass over the whole document",
          "The model weights are reloaded for each longer request",
        ],
        answer: "Prefill must run every block over all 40,000 prompt tokens before the first output token",
      },
      {
        label: "Best next step",
        options: [
          "Send only the relevant sections, or cache the static document prefix",
          "Lower max_tokens for the reply",
          "Switch to a model with a larger vocabulary",
        ],
        answer: "Send only the relevant sections, or cache the static document prefix",
      },
    ],
    explanation:
      "Prompt length drives prefill work and time to first token. Decode speed stays the same because each output step reuses cached keys and values. Shrinking or caching the prefix attacks the prefill cost directly.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-transformer-architecture-where-params-live",
    lectures: [2],
    tags: ["transformer-architecture"],
    type: "mcq",
    prompt: "In a standard dense decoder block with hidden size d and a 4d FFN, which statement about parameters is correct?",
    answer: "The FFN holds about 8d² and attention about 4d², so the FFN has about two thirds",
    options: [
      "The FFN holds about 8d² and attention about 4d², so the FFN has about two thirds",
      "Attention holds most parameters because it builds an n × n score matrix",
      "Parameters per block grow with the context length the model supports",
      "Each attention head has its own d × d matrices, so attention has h × 4d² parameters",
    ],
    explanation:
      "Attention uses four d×d projections in total, split across heads. The n × n scores are activations, not parameters. The FFN's two d×4d matrices make it the larger part.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-transformer-architecture-block-order",
    lectures: [2],
    tags: ["transformer-architecture"],
    type: "order",
    prompt: "An interviewer asks you to trace one position through a Llama-style pre-norm block. Put the operations in order.",
    steps: [
      "Normalize the residual stream with RMSNorm",
      "Run causal multi-head attention and add its output to the residual stream",
      "Normalize the updated residual stream with RMSNorm",
      "Run the SwiGLU FFN and add its output to the residual stream",
    ],
    explanation:
      "Pre-norm applies the norm before each sublayer, and each sublayer's output is added back to the residual stream: h = x + Attn(Norm(x)), then y = h + FFN(Norm(h)).",
    lessonAnchor: "under-the-hood",
  },
];
