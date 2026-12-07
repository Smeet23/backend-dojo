import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-transformer-architecture-generation-trace",
    lectures: [2],
    tags: ["transformer-architecture"],
    type: "mcq",
    prompt: "A reminder model has just added a colon to “Check-in is at 3”. What does it use to score what comes after the colon?",
    answer: "The prompt and the generated draft including the colon",
    options: [
      "Only the colon and its vocabulary ID",
      "The original prompt with the entire draft omitted",
      "The prompt and the generated draft including the colon",
      "The final reminder it intends to send",
    ],
    explanation: "Autoregressive generation uses the input and continuation so far when scoring the next piece.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-transformer-architecture-follow-the-next-token",
    lectures: [2],
    tags: ["transformer-architecture"],
    type: "order",
    prompt: "Start after tokenization. Put the simplified transformer pipeline for one next-token prediction in order.",
    steps: [
      "Turn the token IDs into vectors and incorporate position information",
      "Pass the vectors through the transformer blocks",
      "Score vocabulary tokens using the final representation",
      "Select a next token using the generation settings",
    ],
    explanation: "The vectors enter the blocks, the final representation produces scores, and selection turns the scores into a token.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-transformer-architecture-what-uses-the-prefix",
    lectures: [2],
    tags: ["transformer-architecture"],
    type: "multiple",
    prompt: "A model drafts a reply token by token. Which observations match that process?",
    answers: [
      "An earlier generated word can influence a later token",
      "A longer reply can require more generation steps",
    ],
    options: [
      "An earlier generated word can influence a later token",
      "Every additional reply token requires retraining the model",
      "A longer reply can require more generation steps",
      "Once the first token appears, the rest of the reply is already complete",
    ],
    explanation: "The server repeats generation for the growing sequence. More generated tokens usually mean more decode steps.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-transformer-architecture-4",
    lectures: [2],
    tags: ["transformer-architecture"],
    type: "scenario",
    prompt: "A scheduling assistant gets the correct event start time, but the interface feels slow when users ask for a detailed explanation. Short replies arrive quickly.",
    fields: [
      {
        label: "What work grows with the length of the reply?",
        options: [
          "Building the tokenizer vocabulary",
          "Repeated next-token generation",
          "Training the model weights",
        ],
        answer: "Repeated next-token generation",
      },
      {
        label: "What would you try first if users only need the start time?",
        options: [
          "Ask for a short answer and compare completion time",
          "Raise the maximum reply length",
          "Change how dates are stored in your database",
        ],
        answer: "Ask for a short answer and compare completion time",
      },
    ],
    explanation: "Text generation repeats a model step for each generated token. Asking for the brief result the user needs can reduce that work.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-transformer-architecture-find-the-missing-stage",
    lectures: [2],
    tags: ["transformer-architecture"],
    type: "mcq",
    prompt: "A teaching demo maps IDs to vectors and passes them through transformer blocks. It shows one vector at the last position but needs to display scores for candidate next tokens. What should it do next?",
    answer: "Map the final vector to a score for each vocabulary token",
    options: [
      "Return the attention weights as next-token probabilities",
      "Run the tokenizer again on the position information",
      "Map the final vector to a score for each vocabulary token",
      "Decode the vector itself into text",
    ],
    explanation: "The final vector is an internal representation. An output layer maps it to vocabulary scores.",
    lessonAnchor: "what-it-means",
  },
];
