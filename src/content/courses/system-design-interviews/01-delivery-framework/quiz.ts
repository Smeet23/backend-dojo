import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-delivery-framework-deep-dive-minutes",
    lectures: [1],
    tags: ["delivery-framework"],
    type: "number",
    prompt:
      "Your round is 45 minutes. Introductions take 3 minutes and you reserve 5 minutes at the end for your questions. You plan 5 minutes for requirements, 2 for core entities, 5 for the API and 15 for the high-level design. How many minutes are left for deep dives? Answer as a whole number.",
    answer: 10,
    unit: "minutes",
    explanation:
      "45 − 3 − 5 − 5 − 2 − 5 − 15 = 10. That matches the framework's budget of about ten minutes of deep dives, which is why requirements and API must stay short.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-delivery-framework-when-to-estimate",
    lectures: [1],
    tags: ["delivery-framework"],
    type: "mcq",
    prompt:
      "Prompt: design an internal tool where 2,000 employees book meeting rooms. You have finished requirements. You are tempted to spend five minutes on QPS and storage estimates before the API. What is the strongest move?",
    answer: "Skip detailed estimates, note that the load fits one relational database, and move to entities and the API",
    options: [
      "Skip detailed estimates, note that the load fits one relational database, and move to entities and the API",
      "Do the full QPS, storage and bandwidth estimate because interviewers always grade it",
      "Estimate peak QPS and plan a sharded database so the design is ready for growth",
      "Ask the interviewer to supply the numbers and wait before continuing",
    ],
    explanation:
      "Estimation earns points only when the result changes a decision. At 2,000 users the answer is obviously one database, so one sentence covers it and the time goes to the API and design. Sharding here would be an unjustified component.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-delivery-framework-stuck-at-minute-30",
    lectures: [1],
    tags: ["delivery-framework"],
    type: "scenario",
    prompt:
      "In a mock round, at minute 30 you are still drawing the first request path. Your notes show 9 functional requirements, and the first 14 minutes went on requirements and a full capacity estimate. The interviewer has not been able to ask any probes.",
    fields: [
      {
        label: "Root cause",
        options: [
          "Requirements sprawl and upfront estimation consumed the time meant for design and deep dives",
          "The high-level design was too simple and needed more components earlier",
          "The interviewer should have given the numbers so estimation was faster",
        ],
        answer: "Requirements sprawl and upfront estimation consumed the time meant for design and deep dives",
      },
      {
        label: "Fix for the next round",
        options: [
          "Cap functional requirements at about three, call the rest out of scope, and estimate only when a number changes a decision",
          "Skip requirements entirely and start with the architecture diagram",
          "Spend the same time on requirements but talk faster through the design",
        ],
        answer:
          "Cap functional requirements at about three, call the rest out of scope, and estimate only when a number changes a decision",
      },
    ],
    explanation:
      "The framework budgets about 5 minutes for requirements and treats estimation as on-demand. Skipping requirements breaks the design's grounding, so the fix is to scope down, not to drop the step.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-delivery-framework-level-signals",
    lectures: [1],
    tags: ["delivery-framework"],
    type: "multiple",
    prompt: "Which behaviours signal a senior (E5) rather than a mid-level answer? Select all that apply.",
    answers: [
      "Moving through requirements, API and the basic design quickly to leave time for depth",
      "Going deep in about two areas with concrete keys, indexes and numbers",
      "Pointing out a weakness in their own design and proposing an alternative before being asked",
    ],
    options: [
      "Moving through requirements, API and the basic design quickly to leave time for depth",
      "Going deep in about two areas with concrete keys, indexes and numbers",
      "Pointing out a weakness in their own design and proposing an alternative before being asked",
      "Covering more components, such as adding Kafka, a service mesh and a CDN to every design",
      "Waiting for the interviewer to choose every deep dive",
    ],
    explanation:
      "Hello Interview's level guide says breadth matters less with level while depth and proactiveness matter more. Adding more boxes is breadth, and waiting to be steered is mid-level behaviour.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-delivery-framework-order",
    lectures: [1],
    tags: ["delivery-framework"],
    type: "order",
    prompt: "Put the phases of a standard 45-minute design round in order.",
    steps: [
      "Functional and non-functional requirements with numbers",
      "Core entities",
      "API, one endpoint per functional requirement",
      "High-level design, built endpoint by endpoint",
      "Deep dives tied to the non-functional requirements",
    ],
    explanation:
      "Each phase feeds the next: requirements define entities and endpoints, endpoints define the request paths in the design, and non-functional requirements decide which deep dives matter.",
    lessonAnchor: "what-it-means",
  },
];
