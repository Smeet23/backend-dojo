import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-few-shot-prompting-choose-useful-demonstrations",
    lectures: [8],
    tags: ["few-shot-prompting"],
    type: "multiple",
    prompt: "Your routing policy labels the main blocker. The prompt already shows two straightforward billing tickets. Which additions clarify boundaries the current examples miss?",
    answers: [
      "“I need my receipt but my login link expired” → Account",
      "“The export button stays stuck after I sign in” → Technical",
    ],
    options: [
      "“I cannot log in” → Billing",
      "“The export button stays stuck after I sign in” → Technical",
      "“I need my receipt but my login link expired” → Account",
      "“I was billed twice” → Billing",
    ],
    explanation: "The two useful examples represent distinct blockers. Another routine billing item does little to teach the missing boundaries, and the mislabeled example teaches the wrong rule.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-few-shot-prompting-transfer-a-demonstration",
    lectures: [8],
    tags: ["few-shot-prompting"],
    type: "mcq",
    prompt: "The prompt demonstrates “I need my invoice but I am locked out” → Account and “My renewal was charged twice” → Billing. A new message says “I can log in, but today’s renewal charged me two times.” What label best follows the demonstrated policy?",
    answer: "Billing",
    options: [
      "Account",
      "Technical",
      "Unknown",
      "Billing",
    ],
    explanation: "The customer can already access the account. The duplicate charge is the blocker that determines the label.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-few-shot-prompting-4",
    lectures: [8],
    tags: ["few-shot-prompting"],
    type: "scenario",
    prompt: "A ticket classifier sends account lockouts to Billing whenever the customer mentions an invoice. The team’s policy routes by the issue currently blocking the customer.",
    fields: [
      {
        label: "Which demonstration teaches the intended boundary?",
        options: [
          "“What are your prices?” → Billing",
          "“I’m locked out and need my invoice” → Account",
          "“I was charged twice” → Billing",
        ],
        answer: "“I’m locked out and need my invoice” → Account",
      },
      {
        label: "How should you check whether the change helped?",
        options: [
          "Test on new tickets with similar and different blockers",
          "Score only the demonstration you just added",
          "Count how many tokens the demonstrations use",
        ],
        answer: "Test on new tickets with similar and different blockers",
      },
    ],
    explanation: "A useful example shows how to choose between competing labels. Held-out tickets tell you whether the pattern transfers.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-few-shot-prompting-run-a-prompt-comparison",
    lectures: [8],
    tags: ["few-shot-prompting"],
    type: "order",
    prompt: "You want to compare a prompt-only baseline with a prompt that uses demonstrations on a fixed evaluation set. Put the evaluation steps in order.",
    steps: [
      "Set aside reviewed tickets for evaluation",
      "Pick demonstrations from the remaining tickets",
      "Run both prompts on the held-out tickets",
      "Compare which routing errors the demonstrations changed",
    ],
    explanation: "Setting the evaluation tickets aside first keeps demonstrations out of the test set. The shared test cases make the two prompts comparable.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-few-shot-prompting-decide-which-example-to-keep",
    lectures: [8],
    tags: ["few-shot-prompting"],
    type: "mcq",
    prompt: "Your prompt is near its token budget. It contains four nearly identical duplicate-charge examples and one example that clarifies a frequent Account-versus-Billing confusion. What is the first thing to try?",
    answer: "Trim the redundant charge examples and retest the same new tickets",
    options: [
      "Trim the redundant charge examples and retest the same new tickets",
      "Remove the one example about the confusing boundary first",
      "Keep every example and drop the task instructions",
      "Use the held-out evaluation tickets as additional demonstrations",
    ],
    explanation: "Keep the examples that explain useful distinctions. Evaluate the shorter prompt separately on unseen tickets.",
    lessonAnchor: "where-it-shows-up",
  },
];
