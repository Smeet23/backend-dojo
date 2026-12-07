import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-tokenization-embedding-params",
    lectures: [1],
    tags: ["tokenization"],
    type: "number",
    prompt:
      "A model uses a 128,256-token vocabulary and a hidden size (d_model) of 4,096. How many parameters are in its input embedding matrix? Answer in millions, rounded to the nearest whole million.",
    answer: 525,
    unit: "million parameters",
    explanation:
      "Embedding params = V × d_model = 128,256 × 4,096 = 525,336,576, which is about 525 million. An untied output layer adds the same amount again.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-tokenization-vocab-choice",
    lectures: [1],
    tags: ["tokenization"],
    type: "mcq",
    prompt:
      "You are pretraining a 70B-parameter model. Most traffic will be Japanese text and source code, and serving cost per request matters more than anything else. Which vocabulary choice fits best?",
    answer: "A large byte-level BPE vocabulary (about 128k–200k) trained on Japanese and code",
    options: [
      "A large byte-level BPE vocabulary (about 128k–200k) trained on Japanese and code",
      "A 32k vocabulary, because a smaller output softmax makes every request cheaper",
      "A character-level vocabulary, because it never produces unknown tokens",
      "A 32k WordPiece vocabulary copied from an English BERT model to save training time",
    ],
    explanation:
      "A larger vocabulary trained on the target data packs Japanese and code into fewer tokens, cutting per-request tokens and attention cost. At 70B, the extra embedding parameters are a small share of the model.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-tokenization-template-debug",
    lectures: [1],
    tags: ["tokenization"],
    type: "scenario",
    prompt:
      "You fine-tuned Llama 3 Instruct and serve it yourself. Your server concatenates messages as \"User: ...\\nAssistant: ...\". Outputs ramble, sometimes write the next user turn themselves, and rarely stop before max_tokens.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The prompt is missing the model's chat-template special tokens, including the end-of-turn token",
          "The vocabulary is too small for conversational text",
          "Temperature is too high, so the model ignores the stop sequence",
        ],
        answer: "The prompt is missing the model's chat-template special tokens, including the end-of-turn token",
      },
      {
        label: "Next step",
        options: [
          "Build prompts with the tokenizer's apply_chat_template and set the end-of-turn ID as a stop token",
          "Lower temperature to 0 and raise max_tokens",
          "Retrain the tokenizer on chat transcripts",
        ],
        answer: "Build prompts with the tokenizer's apply_chat_template and set the end-of-turn ID as a stop token",
      },
    ],
    explanation:
      "Chat models learn turn boundaries from special tokens like <|start_header_id|> and <|eot_id|>. Plain-text role labels never produce the end-of-turn ID, so generation does not stop cleanly.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-tokenization-strawberry",
    lectures: [1],
    tags: ["tokenization"],
    type: "multiple",
    prompt: "A model says \"strawberry\" has two r's. Which statements correctly explain or address this?",
    answers: [
      "The model receives a few subword IDs, not ten letters, so it must recall each token's spelling",
      "Asking it to spell the word letter by letter first usually helps, because each letter becomes its own token",
    ],
    options: [
      "The model receives a few subword IDs, not ten letters, so it must recall each token's spelling",
      "Asking it to spell the word letter by letter first usually helps, because each letter becomes its own token",
      "The tokenizer drops repeated letters to save space, so one r is lost",
      "The word was out of vocabulary, so it was replaced with an unknown token",
      "Raising the context window would let the model see each letter",
    ],
    explanation:
      "Subword tokens hide letters from the model. Byte-level BPE never drops characters or uses an unknown token, and the window size does not change how a word is split.",
    lessonAnchor: "likely-follow-ups",
  },
  {
    id: "llmf-tokenization-bpe-loop",
    lectures: [1],
    tags: ["tokenization"],
    type: "order",
    prompt: "An interviewer asks you to walk through training a byte-level BPE tokenizer. Put the steps in order.",
    steps: [
      "Start the vocabulary with all 256 byte values",
      "Count every adjacent pair of tokens in the training corpus",
      "Add the most frequent pair as a new merged token and record the merge rule",
      "Replace that pair everywhere in the corpus and repeat until the target vocabulary size",
    ],
    explanation:
      "BPE grows the vocabulary greedily from bytes by merging the most frequent adjacent pair. The ordered merge rules are later replayed to encode new text.",
    lessonAnchor: "under-the-hood",
  },
];
