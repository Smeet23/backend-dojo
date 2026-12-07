import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-quantization-decode-ceiling",
    lectures: [18],
    tags: ["quantization"],
    type: "number",
    prompt: "An 8B-parameter model is quantized to 4 bits per weight (ignore scale overhead). It runs at batch size 1 on a GPU with 2,000 GB/s of memory bandwidth (1 GB = 1 billion bytes). Assume decode is purely memory-bound and each token reads every weight once; ignore KV cache reads. What is the upper bound on decode speed, in tokens per second? Give a whole number.",
    answer: 500,
    unit: "tokens/s",
    explanation: "8 × 10⁹ weights × 0.5 bytes = 4 GB read per token. 4 GB / 2,000 GB/s = 2 ms per token, so at most 500 tokens/s. The same model in fp16 (16 GB) would cap at 125 tokens/s.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-quantization-pick-format-for-throughput",
    lectures: [18],
    tags: ["quantization"],
    type: "scenario",
    prompt: "You serve a 70B model on H100 GPUs for a document-summarization API. Prompts average 6,000 tokens, outputs average 200 tokens, and you run at high concurrency. The team wants lower cost per request with minimal quality loss.",
    fields: [
      {
        label: "Which quantization scheme fits best?",
        options: [
          "FP8 weights and activations (W8A8)",
          "4-bit weight-only (W4A16) with AWQ",
          "GGUF Q4_K_M running through llama.cpp",
        ],
        answer: "FP8 weights and activations (W8A8)",
      },
      {
        label: "Why?",
        options: [
          "The workload is prefill-heavy and high-batch, so it is compute-bound and needs low-precision matmuls",
          "Weight-only 4-bit roughly halves prefill FLOPs, but FP8 halves them again",
          "FP8 shrinks the KV cache by 4× compared with fp16",
        ],
        answer: "The workload is prefill-heavy and high-batch, so it is compute-bound and needs low-precision matmuls",
      },
    ],
    explanation: "Long prompts at high concurrency make the work compute-bound. W4A16 dequantizes to fp16 and does the same FLOPs, while FP8 runs tensor cores at about 2× bf16 throughput with small accuracy loss on H100. FP8 KV is 2× smaller than fp16, not 4×.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-quantization-debug-slow-4bit",
    lectures: [18],
    tags: ["quantization"],
    type: "scenario",
    prompt: "You swap a bf16 8B model for a W4A16 AWQ version in your serving stack. At batch 1, tokens/s rises from 90 to 210. At the production load of 64 concurrent requests, throughput is 5% lower than bf16, and time to first token on 4,000-token prompts is slightly worse.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "At high batch and in prefill the work is compute-bound, and W4A16 still computes in fp16 after dequantizing",
          "AWQ removed salient weight channels, so the model does more work per token",
          "The 4-bit model has a smaller KV cache, which forces more recomputation at high batch",
        ],
        answer: "At high batch and in prefill the work is compute-bound, and W4A16 still computes in fp16 after dequantizing",
      },
      {
        label: "Next step",
        options: [
          "Benchmark FP8 or int8 W8A8 at the production concurrency, and keep W4A16 only if memory is the constraint",
          "Re-run AWQ with a larger calibration set to recover the lost throughput",
          "Switch to per-tensor scales so dequantization is cheaper",
        ],
        answer: "Benchmark FP8 or int8 W8A8 at the production concurrency, and keep W4A16 only if memory is the constraint",
      },
    ],
    explanation: "Weight-only quantization helps memory-bound decode, which is why batch 1 improved. Under high concurrency and long prefills, the bottleneck is FLOPs, and dequantization adds overhead. AWQ scales salient channels rather than removing them, and weight format does not change KV cache size.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-quantization-why-group-scales",
    lectures: [18],
    tags: ["quantization"],
    type: "mcq",
    prompt: "Why do 4-bit methods like GPTQ and AWQ use a separate scale for every group of 128 weights instead of one scale per tensor?",
    answer: "A single large value would stretch one shared grid, so most weights would round onto very few of the 16 levels",
    options: [
      "A single large value would stretch one shared grid, so most weights would round onto very few of the 16 levels",
      "GPU tensor cores can only multiply blocks of exactly 128 values",
      "Group scales let the model skip groups whose weights are all near zero",
      "Per-tensor scales require activations to be quantized too, while group scales do not",
    ],
    explanation: "The scale is set by the largest magnitude it covers. With 16 levels, one outlier per tensor leaves almost no resolution for typical weights, and smaller groups contain the damage at about 0.125 extra bits per weight. Scale granularity is independent of activation quantization and does not skip computation.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-quantization-fit-on-24gb",
    lectures: [18],
    tags: ["quantization"],
    type: "multiple",
    prompt: "You must serve a 13B chat model on one 24 GB GPU with 8 concurrent users at up to 8,000 tokens of context. The bf16 weights alone are 26 GB. Which changes are sound?",
    answers: [
      "Quantize weights to 4-bit with AWQ or GPTQ, bringing weights to about 7 GB",
      "Quantize the KV cache to FP8 or int8 to double how many tokens fit",
      "Re-check accuracy on exact-match cases such as codes and numbers after quantizing",
    ],
    options: [
      "Quantize weights to 4-bit with AWQ or GPTQ, bringing weights to about 7 GB",
      "Quantize the KV cache to FP8 or int8 to double how many tokens fit",
      "Re-check accuracy on exact-match cases such as codes and numbers after quantizing",
      "Use per-tensor int8 activation quantization without outlier handling to save more memory",
      "Size the deployment from weight memory alone, since the KV cache is small at 4-bit",
    ],
    explanation: "4-bit weights free most of the GPU, and the KV cache for 8 × 8,000 tokens needs the rest, so quantizing it helps. Naive per-tensor int8 activations break on outlier features, and KV size depends on layers, heads, context and batch, not on weight precision.",
    lessonAnchor: "numbers-to-know",
  },
];
