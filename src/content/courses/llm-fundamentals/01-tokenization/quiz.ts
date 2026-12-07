import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-tokenization-count-from-ids",
    lectures: [1],
    tags: ["tokenization"],
    type: "number",
    prompt: "Your tokenizer returns this list of IDs for a message with a parcel tracking code.\n\n[100, 221, 107, 391, 107, 12, 104]\n\nHow many tokens does the input contain? Count each occurrence.",
    answer: 7,
    unit: "tokens",
    explanation: "There are seven positions. ID 107 occurs twice, and each occurrence is a separate token.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-tokenization-text-round-trip",
    lectures: [1],
    tags: ["tokenization"],
    type: "order",
    prompt: "Trace one call from the text entered in a chat box to the text shown in the reply.",
    steps: [
      "Split the request text into token pieces",
      "Map the pieces to vocabulary IDs",
      "Use those IDs as model input and generate reply IDs",
      "Decode the reply IDs into text",
    ],
    explanation: "The tokenizer encodes the input and decodes the output. The model generates IDs in between.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-tokenization-4",
    lectures: [1],
    tags: ["tokenization"],
    type: "scenario",
    prompt: "A customer pastes a short-looking stack trace into a long chat. Your app estimates length by splitting the message on spaces, yet the model rejects the request for exceeding its limit.",
    fields: [
      {
        label: "What could explain the mismatch?",
        options: [
          "The model charges each sentence a fixed number of tokens",
          "The model uses the on-screen pixel width",
          "Punctuation and code fragments can split into multiple tokens",
        ],
        answer: "Punctuation and code fragments can split into multiple tokens",
      },
      {
        label: "What should your app measure?",
        options: [
          "The largest single user message",
          "The full request using the target tokenizer",
          "Just the pasted trace using a character count",
        ],
        answer: "The full request using the target tokenizer",
      },
    ],
    explanation: "Space-separated words are only a rough estimate. Count the whole input with the tokenizer for the target model and allow room for the answer.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-tokenization-choose-what-to-recount",
    lectures: [1],
    tags: ["tokenization"],
    type: "multiple",
    prompt: "Your app is close to its token budget. Which changes are reasons to measure the actual request again?",
    answers: [
      "Switching to a model with a different tokenizer",
      "Adding more chat history to the request",
    ],
    options: [
      "Changing the font of the chat interface",
      "Saving unused messages in a database",
      "Adding more chat history to the request",
      "Switching to a model with a different tokenizer",
    ],
    explanation: "Count with the target model’s tokenizer and include everything actually sent. Font and unsent data do not change the model input.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-tokenization-different-pieces-same-text",
    lectures: [1],
    tags: ["tokenization"],
    type: "mcq",
    prompt: "Two models split “prepayment” differently. Both tokenizers can decode their own sequences back to the same text. How can both be right?",
    answer: "Each tokenizer has its own vocabulary and piece boundaries",
    options: [
      "Both use the same pieces but apply different context limits",
      "One tokenizer is reporting the output cap instead of encoding the input",
      "The two models have the same vocabulary, so the IDs must refer to identical pieces",
      "Each tokenizer has its own vocabulary and piece boundaries",
    ],
    explanation: "A text string can have different valid encodings under different vocabularies. Use the tokenizer for the model you will call.",
    lessonAnchor: "example",
  },
];
