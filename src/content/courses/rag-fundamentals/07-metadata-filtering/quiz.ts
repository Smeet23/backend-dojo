import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-metadata-filtering-select-eligible-metadata",
    lectures: [7],
    tags: ["metadata-filtering"],
    type: "multiple",
    prompt: "A public search is scoped to English docs for product version 3. Which candidate records are eligible under those rules?",
    options: [
      "Public English FAQ for version 3",
      "Public French guide for version 3",
      "Public English guide for archived version 1",
      "Partner-only English guide for version 3",
      "Public English guide for version 3",
    ],
    answers: [
      "Public English guide for version 3",
      "Public English FAQ for version 3",
    ],
    explanation: "Eligibility requires all three constraints. Similarity can rank the candidates after they qualify.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-metadata-filtering-enforce-workspace-access",
    lectures: [7],
    tags: ["metadata-filtering"],
    type: "scenario",
    prompt: "A search endpoint takes a workspace ID from the request. Passages include private material and may only be shared with authorized members.",
    fields: [
      {
        label: "Where does workspace eligibility come from?",
        options: [
          "The workspace ID string alone",
          "A workspace name guessed by the answer model",
          "The authenticated identity and the application’s access rules",
        ],
        answer: "The authenticated identity and the application’s access rules",
      },
      {
        label: "What reaches the model?",
        options: [
          "All candidates, with a note about which ones are private",
          "Any passage above a cosine cutoff",
          "Only passages the requester is allowed to see",
        ],
        answer: "Only passages the requester is allowed to see",
      },
    ],
    explanation: "A trusted access decision determines evidence eligibility. The model should only see permissible passages.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-metadata-filtering-diagnose-metadata-drift",
    lectures: [7],
    tags: ["metadata-filtering"],
    type: "mcq",
    prompt: "A known version 3 guide appears in unfiltered search and disappears with the version 3 constraint. Its stored version field is missing. What should you fix?",
    options: [
      "The answer model’s response length",
      "The ingestion metadata for that guide",
      "The wording of every question about the guide",
      "The default order of citations in the final answer",
    ],
    answer: "The ingestion metadata for that guide",
    explanation: "A missing field can make the right source ineligible. Update the indexed metadata and test the filtered query.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-metadata-filtering-prepare-permitted-evidence",
    lectures: [7],
    tags: ["metadata-filtering"],
    type: "order",
    prompt: "Trace which passages reach the model when searching private workspace docs.",
    steps: [
      "Determine the requester’s authorized scope",
      "Search within that scope and rank eligible passages",
      "Confirm the returned evidence is eligible before passing it to the model",
    ],
    explanation: "Filter and verify using trusted scope before sending any evidence to the generator.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-metadata-filtering-investigate-results-after-filter",
    lectures: [7],
    tags: ["metadata-filtering"],
    type: "mcq",
    prompt: "An approximate query returns two current guides. An exact query with the same filter finds six. What is the strongest next diagnostic?",
    options: [
      "Infer that there are only two current guides",
      "Inspect how the approximate search applies the filter and selects candidates",
      "Increase the model’s output length",
      "Measure only the total number of unfiltered rows",
    ],
    answer: "Inspect how the approximate search applies the filter and selects candidates",
    explanation: "The exact query already demonstrates that eligible rows exist. Check when the filter runs and how many candidates are explored.",
    lessonAnchor: "where-it-shows-up",
  },
];
