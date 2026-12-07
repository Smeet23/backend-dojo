import type { Course, Lecture } from "@/lib/types";

export const course: Course = {
  id: "llm-fundamentals",
  title: "LLM Fundamentals",
  summary: "Twenty short lessons on how language models process text, follow prompts, generate answers, and get adapted for different tasks.",
};

export const lectures: Lecture[] = [
  { id: 1, slug: "tokenization", title: "Tokenization", summary: "How a model turns text into pieces it can count and process.", minutes: 2, available: true },
  { id: 2, slug: "transformer-architecture", title: "Transformer architecture", summary: "Follow a text prompt from token embeddings to the next-token prediction.", minutes: 3, available: true },
  { id: 3, slug: "self-attention", title: "Self-attention", summary: "How tokens in the same sequence share information.", minutes: 2, available: true },
  { id: 4, slug: "context-windows", title: "Context windows", summary: "What fits in a single model request and why room for the answer matters.", minutes: 2, available: true },
  { id: 5, slug: "kv-cache", title: "KV cache", summary: "Why generating the next token is faster when earlier attention work is reused.", minutes: 2, available: true },
  { id: 6, slug: "temperature-and-top-p", title: "Temperature and top-p", summary: "Two controls that change how the next token is sampled.", minutes: 2, available: true },
  { id: 7, slug: "system-prompts", title: "System prompts", summary: "How an application sets standing instructions for the model.", minutes: 2, available: true },
  { id: 8, slug: "few-shot-prompting", title: "Few-shot prompting", summary: "Teach an output pattern by putting a few examples in the prompt.", minutes: 2, available: true },
  { id: 9, slug: "chain-of-thought", title: "Chain of thought", summary: "How intermediate steps can help on some multi-step problems.", minutes: 2, available: true },
  { id: 10, slug: "reasoning-models", title: "Reasoning models", summary: "Why some models spend extra computation before producing a final answer.", minutes: 2, available: true },
  { id: 11, slug: "structured-outputs", title: "Structured outputs", summary: "How a schema makes model output easier for software to consume.", minutes: 2, available: true },
  { id: 12, slug: "prompt-caching", title: "Prompt caching", summary: "How repeated prompt prefixes can save input processing across requests.", minutes: 2, available: true },
  { id: 13, slug: "token-pricing", title: "Token pricing", summary: "Estimate the cost of a request from input, cached input, and output.", minutes: 2, available: true },
  { id: 14, slug: "hallucinations", title: "Hallucinations", summary: "Recognize unsupported claims and know when to verify them.", minutes: 2, available: true },
  { id: 15, slug: "multimodal-inputs", title: "Multimodal inputs", summary: "How models use text together with images or other supported inputs.", minutes: 2, available: true },
  { id: 16, slug: "fine-tuning-with-lora", title: "Fine-tuning with LoRA", summary: "Adapt a model by training a small set of additional weights.", minutes: 2, available: true },
  { id: 17, slug: "qlora", title: "QLoRA", summary: "Use a quantized base model to lower the memory needed for adapter training.", minutes: 2, available: true },
  { id: 18, slug: "quantization", title: "Quantization", summary: "Represent model numbers with fewer bits to reduce memory use.", minutes: 2, available: true },
  { id: 19, slug: "distillation", title: "Distillation", summary: "Train a student model using signals from a teacher model.", minutes: 2, available: true },
  { id: 20, slug: "open-vs-closed-models", title: "Open vs closed models", summary: "Compare hosted access, downloadable weights, and open-source releases.", minutes: 2, available: true },
];
