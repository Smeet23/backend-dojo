import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-distillation-recognize-teacher-signals",
    lectures: [19],
    tags: ["distillation"],
    type: "multiple",
    prompt: "Which kinds of teacher outputs can give a student model a task-specific training signal?",
    answers: [
      "A distribution of probabilities across the ticket labels",
      "Teacher-written sample answers paired with their prompts",
    ],
    options: [
      "A distribution of probabilities across the ticket labels",
      "Teacher-written sample answers paired with their prompts",
      "The teacher’s usage bill with all prompt and answer information removed",
      "The maximum number of generated tokens without any outputs",
    ],
    explanation: "Probabilities and sample answers can show how the teacher handles the task. Configuration and billing records alone do not provide that behavior.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-distillation-read-the-teachers-uncertainty",
    lectures: [19],
    tags: ["distillation"],
    type: "mcq",
    prompt: "For one ticket, the teacher scores Account at 52% and Billing at 46%. For another, it scores Account at 99% and Billing at 1%. Both top labels are Account. What additional information could the student learn from the scores?",
    answer: "Billing is a much stronger competing category for the first ticket",
    options: [
      "Billing is a much stronger competing category for the first ticket",
      "Both tickets are equally clear because their labels match",
      "The teacher was trained on the first ticket",
      "The student must choose Billing for the first ticket",
    ],
    explanation: "The distributions distinguish an ambiguous choice from a confident one. A single winning label loses that information.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-distillation-4",
    lectures: [19],
    tags: ["distillation"],
    type: "scenario",
    prompt: "A large ticket classifier is costly to serve. You plan to train a smaller student using teacher predictions, and the teacher sometimes misroutes password problems.",
    fields: [
      {
        label: "How can you use the teacher in training?",
        options: [
          "Copy its full weights directly into the smaller architecture",
          "Ask it to run within every student prediction",
          "Use its probabilities or generated outputs as learning targets",
        ],
        answer: "Use its probabilities or generated outputs as learning targets",
      },
      {
        label: "What should be included in independent evaluation?",
        options: [
          "Only the examples used to train the student",
          "Password cases and other representative tickets reviewed by humans",
          "Only tickets the teacher confidently got right",
        ],
        answer: "Password cases and other representative tickets reviewed by humans",
      },
    ],
    explanation: "The student can learn the teacher’s strengths and errors. Independent labels tell you whether it performs the job well enough.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-distillation-distill-and-check",
    lectures: [19],
    tags: ["distillation"],
    type: "order",
    prompt: "The training and independent evaluation sets are already prepared. Trace how the team would prepare and test the student.",
    steps: [
      "Run the teacher on training examples to obtain targets",
      "Train the student on those inputs and teacher targets",
      "Measure the trained student on independent reviewed examples",
      "Decide whether its quality and serving cost meet the goal",
    ],
    explanation: "The teacher’s outputs support training. The held-out review establishes whether the student is ready for the target job.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-distillation-check-serving-dependencies",
    lectures: [19],
    tags: ["distillation"],
    type: "mcq",
    prompt: "A team trained a student to reduce its serving bill. In its prototype, every production ticket still calls the teacher before asking the student for a label. Which comparison would test the intended serving benefit?",
    answer: "Run the trained student directly on the same test tickets and compare quality and serving cost",
    options: [
      "Use the teacher’s predictions as the sole proof of the student’s production accuracy",
      "Run the trained student directly on the same test tickets and compare quality and serving cost",
      "Measure only training time with the teacher running",
      "Count the student’s stored weights and assume that captures the two-model cost",
    ],
    explanation: "The trained student can be evaluated as the model serving each request. That is the relevant cost comparison when replacing the teacher on a bounded task.",
    lessonAnchor: "where-it-shows-up",
  },
];
