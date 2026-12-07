import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-reasoning-models-choose-the-triage-task",
    lectures: [10],
    tags: ["reasoning-models"],
    type: "mcq",
    prompt: "Which task makes the best first test for spending extra inference effort in a release assistant?",
    answer: "Compare an incident timeline against several configuration changes and propose what to inspect",
    options: [
      "Convert a known release time to a specified display format",
      "Return the owner listed in a release record",
      "Compare an incident timeline against several configuration changes and propose what to inspect",
      "Read a version string from a structured field",
    ],
    explanation: "The investigation needs several facts reconciled. The other tasks can be handled directly with data or simple code.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-reasoning-models-4",
    lectures: [10],
    tags: ["reasoning-models"],
    type: "scenario",
    prompt: "A support engineering assistant handles timestamp formatting and difficult alerts where retries, timeouts, and database writes interact. Only a few alerts need investigation.",
    fields: [
      {
        label: "Which tasks are the best candidates for testing extra reasoning effort?",
        options: [
          "Every timestamp conversion",
          "All requests that happen to contain long IDs",
          "Alerts that require reconciling several events",
        ],
        answer: "Alerts that require reconciling several events",
      },
      {
        label: "What should decide whether the extra effort is worthwhile?",
        options: [
          "The number of model settings exposed in the API",
          "Correct diagnoses, latency, and cost on representative alerts",
          "The length of the final explanation alone",
        ],
        answer: "Correct diagnoses, latency, and cost on representative alerts",
      },
    ],
    explanation: "Route extra work to tasks where it helps. Compare measured diagnosis quality with the time and cost needed to get it.",
    lessonAnchor: "example",
  },
  {
    id: "llmf-reasoning-models-measure-the-tradeoff",
    lectures: [10],
    tags: ["reasoning-models"],
    type: "multiple",
    prompt: "A team is testing low and high reasoning effort on the same incident reports. Which measurements would help decide where to use the higher setting?",
    answers: [
      "The share of diagnoses supported by the logs",
      "Response time and per-request cost",
    ],
    options: [
      "How many paragraphs it returns regardless of the result",
      "The share of diagnoses supported by the logs",
      "Response time and per-request cost",
      "How often the final answer sounds certain",
    ],
    explanation: "Higher effort earns its place when it improves correct diagnosis at an acceptable speed and price.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-reasoning-models-test-effort-before-routing",
    lectures: [10],
    tags: ["reasoning-models"],
    type: "order",
    prompt: "Put the steps in order for testing whether to route complex incidents to a higher reasoning effort.",
    steps: [
      "Choose representative incidents with verified diagnoses",
      "Run both effort levels on those same incidents",
      "Compare correctness, latency, and cost against the criteria",
      "Set a routing rule based on the measured results",
    ],
    explanation: "Shared cases make the comparison useful. Evaluate the results before deciding which requests should use the extra effort.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "llmf-reasoning-models-verify-an-incident-hypothesis",
    lectures: [10],
    tags: ["reasoning-models"],
    type: "mcq",
    prompt: "The model predicts that a retried event created a duplicate invoice. Which observation would give the best next evidence for that claim?",
    answer: "Both writes can be traced to the same event ID, with the second occurring on retry",
    options: [
      "The higher-effort model wrote a longer answer",
      "Most unrelated invoice requests completed successfully",
      "Both writes can be traced to the same event ID, with the second occurring on retry",
      "The final explanation repeats the word retry several times",
    ],
    explanation: "The shared event ID and timing connect the predicted mechanism to the actual duplicate.",
    lessonAnchor: "example",
  },
];
