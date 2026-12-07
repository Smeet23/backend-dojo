import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-chatgpt-gpu-count",
    lectures: [36],
    tags: ["design-chatgpt"],
    type: "number",
    prompt:
      "A chat service peaks at 12,000 prompts per second with an average of 400 output tokens per reply. Your benchmark shows 2,000 output tokens per second per GPU at the latency SLO. You plan 30% headroom. How many GPUs do you provision? Give a whole number.",
    answer: 3120,
    unit: "GPUs",
    explanation:
      "Output tokens per second = 12,000 × 400 = 4.8M. 4.8M ÷ 2,000 = 2,400 GPUs, and 2,400 × 1.3 = 3,120.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-chatgpt-routing",
    lectures: [36],
    tags: ["design-chatgpt"],
    type: "mcq",
    prompt:
      "Most traffic is multi-turn chat with a 1,500-token system prompt, and TTFT is above target because of prefill. GPU load is uneven at peak. Which routing policy do you pick?",
    options: [
      "Route to the worker holding the conversation's prefix cache, with a load ceiling that falls back to the least-loaded worker",
      "Pure round robin across all workers so load is spread evenly",
      "Always route to the least-loaded worker and ignore cache locality",
      "Pin each user permanently to one worker for the lifetime of their account",
    ],
    answer:
      "Route to the worker holding the conversation's prefix cache, with a load ceiling that falls back to the least-loaded worker",
    explanation:
      "Affinity reuses the KV cache for the shared history, which cuts prefill and TTFT, and the load ceiling stops hot spots. Least-loaded or round robin forces a full prefill each turn, and permanent pinning creates hot workers with no escape.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-chatgpt-queue-blowup",
    lectures: [36],
    tags: ["design-chatgpt"],
    type: "scenario",
    prompt:
      "During an evening peak, p95 TTFT rises from 0.9 s to 18 s. The scheduler queue depth grows tenfold. GPU utilisation dashboards stay flat at about 90% all day, and the autoscaler, keyed on utilisation above 95%, never adds nodes.",
    fields: [
      {
        label: "Cause",
        options: [
          "Utilisation is a poor scaling signal because KV memory is preallocated, so the autoscaler never sees the overload",
          "The Redis stream buffer is full and blocks token writes",
          "The model's context window is too small for peak prompts",
        ],
        answer:
          "Utilisation is a poor scaling signal because KV memory is preallocated, so the autoscaler never sees the overload",
      },
      {
        label: "Next step",
        options: [
          "Scale on queue depth and TTFT, keep warm headroom, and degrade free tier to a smaller model during the surge",
          "Lower the utilisation threshold to 50% and keep it as the only signal",
          "Raise max output tokens so each request finishes in fewer steps",
        ],
        answer:
          "Scale on queue depth and TTFT, keep warm headroom, and degrade free tier to a smaller model during the surge",
      },
    ],
    explanation:
      "Engines preallocate KV memory, so utilisation looks busy whether or not requests are queuing. Queue depth and TTFT measure what users feel; because new nodes take minutes to load weights, headroom and a degradation path cover the gap.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-chatgpt-resumable",
    lectures: [36],
    tags: ["design-chatgpt"],
    type: "mcq",
    prompt: "Why does the design write tokens to a per-message stream buffer instead of piping the GPU output straight into the HTTP response?",
    options: [
      "Generation is decoupled from the connection, so a client can reconnect with Last-Event-ID and any pod can replay and tail the stream",
      "The buffer makes the model generate tokens faster by batching writes",
      "SSE cannot send more than one event per connection without a buffer",
      "The buffer replaces the conversation database, so no other storage is needed",
    ],
    answer:
      "Generation is decoupled from the connection, so a client can reconnect with Last-Event-ID and any pod can replay and tail the stream",
    explanation:
      "Without a buffer, a network switch or deploy kills the answer. Numbered events in a short-lived buffer let reconnects resume, while the durable conversation store still holds final messages; the buffer does not change decode speed.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-chatgpt-fairness",
    lectures: [36],
    tags: ["design-chatgpt"],
    type: "multiple",
    prompt:
      "A small group of free users sends 30,000-token prompts in a loop, and paid users miss their TTFT SLO. Which changes belong in your answer? Select all that apply.",
    options: [
      "Per-user token buckets counted in tokens, not requests",
      "Weighted fair queuing across tier queues so paid traffic gets a larger share without starving free traffic",
      "Preempt low-priority sequences under KV-memory pressure",
      "Limit every user to 10 requests per minute regardless of prompt size",
      "Disable streaming for free users so their requests finish faster",
    ],
    answers: [
      "Per-user token buckets counted in tokens, not requests",
      "Weighted fair queuing across tier queues so paid traffic gets a larger share without starving free traffic",
      "Preempt low-priority sequences under KV-memory pressure",
    ],
    explanation:
      "Cost scales with tokens, so limits must count tokens, and tiered fair queues plus preemption protect paid SLOs. A request-count limit still lets one huge prompt through, and streaming does not change GPU work.",
    lessonAnchor: "deep-dives",
  },
];
