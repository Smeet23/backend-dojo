import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-kv-cache-gb-estimate",
    lectures: [5],
    tags: ["kv-cache"],
    type: "number",
    prompt:
      "You serve Llama-3-8B (32 layers, 8 KV heads, head dimension 128) with an fp16 KV cache. How much KV cache memory do 32 concurrent sequences of 8,192 tokens each need? Answer in GB, using 1 GB = 1,024³ bytes, as a whole number.",
    answer: 32,
    unit: "GB",
    explanation:
      "Per token: 2 × 32 × 8 × 128 × 2 bytes = 131,072 bytes (128 KiB). Total tokens: 32 × 8,192 = 262,144. 131,072 × 262,144 = 2^35 bytes = 32 GB. That is twice the model's 16 GB of fp16 weights.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-kv-cache-raise-concurrency",
    lectures: [5],
    tags: ["kv-cache"],
    type: "mcq",
    prompt:
      "Your self-hosted Llama-2-7B server reserves a contiguous 4,096-token KV cache for every request. The median request uses about 600 tokens, and the GPU fits only 8 concurrent requests. You need more concurrency with no change in output quality. Which change helps most?",
    answer: "Move to a server with paged KV allocation, such as vLLM, so blocks are allocated as tokens arrive",
    options: [
      "Move to a server with paged KV allocation, such as vLLM, so blocks are allocated as tokens arrive",
      "Quantize the weights to 4-bit to free memory for more reservations",
      "Store the KV cache in fp8 instead of fp16",
      "Lower the temperature so replies are shorter on average",
    ],
    explanation:
      "Most of each 4,096-token reservation sits empty, so paged allocation can fit several times more requests with identical outputs. Weight and KV quantization free less memory here and both carry some accuracy risk. Temperature does not reliably shorten replies and does not change the reservation.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-kv-cache-4",
    lectures: [5],
    tags: ["kv-cache"],
    type: "scenario",
    prompt:
      "A self-hosted model handles any single long request. At peak, many concurrent long requests cause GPU out-of-memory errors. Memory used by weights is constant, and total memory climbs with the number of active sequences times their length.",
    fields: [
      {
        label: "What is filling memory?",
        options: [
          "The KV cache for all active sequences, which grows with tokens × concurrency",
          "A separate copy of the model weights for each concurrent request",
          "FFN activations, which grow with the vocabulary size",
        ],
        answer: "The KV cache for all active sequences, which grows with tokens × concurrency",
      },
      {
        label: "Best next step",
        options: [
          "Compute KV bytes per token, then cap max sequence length and max concurrent sequences to fit free memory",
          "Disable the KV cache so no per-sequence state is stored",
          "Raise the batch size so requests finish faster and free memory sooner",
        ],
        answer: "Compute KV bytes per token, then cap max sequence length and max concurrent sequences to fit free memory",
      },
    ],
    explanation:
      "KV memory = bytes per token × total tokens in flight, so sizing limits from the formula prevents OOM. Disabling the cache would make decode recompute the whole prefix every step, and a bigger batch adds more cached tokens.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-kv-cache-warm-state-and-new-work",
    lectures: [5],
    tags: ["kv-cache"],
    type: "mcq",
    prompt:
      "With the KV cache enabled, decode is still slow per token, and profiling shows the GPU's compute units are mostly idle during decode. Which explanation is correct?",
    answer: "Each step does about 2 FLOPs per weight for one token per sequence but must stream every weight and the KV cache from GPU memory",
    options: [
      "Each step does about 2 FLOPs per weight for one token per sequence but must stream every weight and the KV cache from GPU memory",
      "The server reloads all model weights from disk for every output token",
      "Each step recomputes keys and values for the whole prompt in every layer",
      "Sampling from the softmax over the vocabulary takes most of the step time",
    ],
    explanation:
      "Decode is memory-bandwidth bound: very little arithmetic per byte read from HBM, so compute sits idle. Weights stay resident in GPU memory, the cache removes prefix recomputation, and sampling is a tiny part of each step.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-kv-cache-what-shrinks-per-token",
    lectures: [5],
    tags: ["kv-cache"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"Which of these reduce KV cache bytes per token?\" Select all that apply.",
    answers: [
      "Using grouped-query attention with fewer KV heads",
      "Storing the KV cache in fp8 instead of fp16",
      "Using a model with fewer layers at the same head configuration",
    ],
    options: [
      "Using grouped-query attention with fewer KV heads",
      "Storing the KV cache in fp8 instead of fp16",
      "Using a model with fewer layers at the same head configuration",
      "Quantizing the model weights to 4-bit",
      "Switching to PagedAttention",
    ],
    explanation:
      "Bytes per token = 2 × L × n_kv_heads × d_head × bytes_per_elem, so fewer KV heads, fewer bytes per element or fewer layers shrink it. Weight quantization leaves KV precision unchanged, and PagedAttention removes wasted reservations without changing bytes per token.",
    lessonAnchor: "under-the-hood",
  },
];
