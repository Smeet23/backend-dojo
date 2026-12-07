import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-self-attention-compute-weight",
    lectures: [3],
    tags: ["self-attention"],
    type: "number",
    prompt:
      "One query attends to exactly two keys. The raw dot products are q·k1 = 6 and q·k2 = 2, and d_k = 16. Using softmax(q·kᵀ / √d_k), what attention weight goes to k1? Answer as a percentage, rounded to the nearest whole percent (use e ≈ 2.718).",
    answer: 73,
    unit: "%",
    explanation:
      "√16 = 4, so the scaled scores are 1.5 and 0.5. The weight on k1 is e^1.5 / (e^1.5 + e^0.5) = 1 / (1 + e^-1) ≈ 0.731, or 73%. Forgetting the scaling gives 1 / (1 + e^-4) ≈ 98%, which shows how unscaled scores push softmax toward one-hot.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-self-attention-pick-kv-sharing",
    lectures: [3],
    tags: ["self-attention"],
    type: "mcq",
    prompt:
      "You are designing a 7B model for high-concurrency chat serving. KV cache memory limits your batch size, but the product team will not accept a measurable quality drop versus standard multi-head attention. Which attention variant do you pick?",
    answer: "Grouped-query attention with 8 KV heads shared by 32 query heads",
    options: [
      "Grouped-query attention with 8 KV heads shared by 32 query heads",
      "Multi-query attention with one KV head shared by all query heads",
      "Standard multi-head attention with 32 KV heads",
      "Standard multi-head attention with fewer, larger heads to cut the KV cache",
    ],
    explanation:
      "GQA cuts the KV cache by h/g (4x here) while staying close to MHA quality. MQA saves more memory but loses measurable quality. Fewer, larger MHA heads keep the same total K/V width, so the cache does not shrink.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-self-attention-mask-bug",
    lectures: [3],
    tags: ["self-attention"],
    type: "scenario",
    prompt:
      "You wrote a custom decoder training loop. Training and validation loss both fall far below what similar models reach, yet the trained model generates repetitive nonsense at inference.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The causal mask is missing or wrong, so each position can see the token it must predict",
          "Scores are not divided by √d_k, so training is unstable",
          "There are too few attention heads to model long-range dependencies",
        ],
        answer: "The causal mask is missing or wrong, so each position can see the token it must predict",
      },
      {
        label: "Next step",
        options: [
          "Add a test that changing tokens after position i leaves the output at position i unchanged",
          "Increase the number of heads and retrain",
          "Lower the learning rate until validation loss matches inference quality",
        ],
        answer: "Add a test that changing tokens after position i leaves the output at position i unchanged",
      },
    ],
    explanation:
      "Without the mask, training leaks the answer, so loss looks excellent. At inference there are no future tokens to copy, so quality collapses. A future-invariance test catches the leak directly.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-self-attention-why-sqrt-dk",
    lectures: [3],
    tags: ["self-attention"],
    type: "mcq",
    prompt: "Why does scaled dot-product attention divide QKᵀ by √d_k?",
    answer: "The dot product's variance grows with d_k, and large scores saturate softmax and shrink its gradients",
    options: [
      "The dot product's variance grows with d_k, and large scores saturate softmax and shrink its gradients",
      "It makes each row of attention weights sum to 1",
      "It cancels the effect of having h heads so total compute stays constant",
      "It normalizes the query and key vectors to unit length, turning the score into cosine similarity",
    ],
    explanation:
      "With unit-variance components, q·k has variance d_k. Dividing by √d_k restores variance near 1, so softmax stays soft and trainable. Softmax itself handles summing to 1, and the vectors are not unit-normalized.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-self-attention-gqa-facts",
    lectures: [3],
    tags: ["self-attention"],
    type: "multiple",
    prompt:
      "An interviewer says: \"Llama-3-8B has d_model = 4,096, 32 query heads and 8 key/value heads. Tell me what follows.\" Which statements are correct?",
    answers: [
      "Each head has dimension 128",
      "Each key/value head is shared by 4 query heads",
      "Its KV cache is 4x smaller than an otherwise identical multi-head model",
    ],
    options: [
      "Each head has dimension 128",
      "Each key/value head is shared by 4 query heads",
      "Its KV cache is 4x smaller than an otherwise identical multi-head model",
      "The QKᵀ score computation is 4x cheaper than in multi-head attention",
      "W_O shrinks to 1,024 × 4,096 because there are only 8 KV heads",
    ],
    explanation:
      "4,096 / 32 = 128 and 32 / 8 = 4. GQA shrinks K and V, so the cache drops 4x. All 32 query heads still compute scores against n keys, so score compute is unchanged, and W_O still maps the 32 concatenated heads (4,096) back to 4,096.",
    lessonAnchor: "under-the-hood",
  },
];
