import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-api-design-offset-rows-read",
    lectures: [4],
    tags: ["api-design-in-system-design"],
    type: "number",
    prompt:
      "A search endpoint uses offset pagination with 20 results per page. A client requests page 5,000 (pages start at 1). The query is ORDER BY id LIMIT 20 OFFSET (page − 1) × 20, served by an index on id. How many index entries does the database walk to return that page? Answer as a whole number.",
    answer: 100000,
    unit: "rows",
    explanation:
      "OFFSET is (5,000 − 1) × 20 = 99,980 rows skipped, plus 20 returned, so 100,000 entries walked. A keyset cursor (WHERE id > last_id LIMIT 20) reads about 20 at any depth.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-api-design-style-choice",
    lectures: [4],
    tags: ["api-design-in-system-design"],
    type: "mcq",
    prompt:
      "Your booking service calls an internal inventory service about 30,000 times a second. Both are owned by your team, latency budgets are tight, and you want typed contracts and a server-streaming endpoint for seat updates. Browsers never call inventory directly. Which style fits best?",
    answer: "gRPC with Protobuf over HTTP/2",
    options: [
      "gRPC with Protobuf over HTTP/2",
      "GraphQL with a single schema shared by both services",
      "REST with JSON and polling for seat updates",
      "SOAP with WSDL-generated clients",
    ],
    explanation:
      "Internal, high-volume, typed calls with streaming are gRPC's home ground, and the lack of native browser support does not matter here. GraphQL targets client-shaped queries, REST polling wastes calls for streaming updates, and SOAP is heavy with no advantage.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-api-design-duplicate-bookings",
    lectures: [4],
    tags: ["api-design-in-system-design"],
    type: "scenario",
    prompt:
      "Support reports some users charged twice for the same tickets. Logs show pairs of POST /v1/bookings requests with identical bodies from the same user 8–10 seconds apart. The first request in each pair returned a gateway timeout to the client, but its booking row was committed.",
    fields: [
      {
        label: "Cause",
        options: [
          "The mobile client retried after a timeout, and POST is not idempotent, so the retry created a second booking",
          "The database lost the first commit and the retry wrote it again",
          "The load balancer duplicated the request to two app servers",
        ],
        answer: "The mobile client retried after a timeout, and POST is not idempotent, so the retry created a second booking",
      },
      {
        label: "Fix",
        options: [
          "Require an Idempotency-Key per booking attempt, store it under a unique constraint, and replay the stored result on retries",
          "Disable client retries for all POST requests",
          "Raise the gateway timeout to 60 seconds",
        ],
        answer:
          "Require an Idempotency-Key per booking attempt, store it under a unique constraint, and replay the stored result on retries",
      },
    ],
    explanation:
      "A timeout tells the client nothing about whether the server committed. Idempotency keys make retries safe; disabling retries loses legitimate bookings, and a longer timeout only makes the race rarer.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-api-design-graphql-n-plus-one",
    lectures: [4],
    tags: ["api-design-in-system-design"],
    type: "mcq",
    prompt:
      "A GraphQL query lists 50 events with each event's venue name. The database log shows 51 queries per request. What is happening, and what is the standard fix?",
    answer: "The venue resolver runs once per event; batch the lookups with a DataLoader so the 50 IDs become one IN query",
    options: [
      "The venue resolver runs once per event; batch the lookups with a DataLoader so the 50 IDs become one IN query",
      "GraphQL always sends one SQL query per field; switch the venue field to REST",
      "The client sent 51 separate HTTP requests; combine them into one POST",
      "The schema is missing an index; add an index on events.venue_id",
    ],
    explanation:
      "This is the N+1 problem: one query for the list, then one per item for a nested field. GraphQL does not inherently issue one query per field, the client sent a single request, and an index speeds each query but does not reduce their number.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-api-design-safe-changes",
    lectures: [4],
    tags: ["api-design-in-system-design"],
    type: "multiple",
    prompt:
      "Mobile apps stay on old versions for months. Which changes can you ship inside /v1 without breaking existing clients? Select all that apply.",
    answers: [
      "Adding a new optional field to a response",
      "Adding a new endpoint",
      "Accepting a new optional request parameter with a default",
    ],
    options: [
      "Adding a new optional field to a response",
      "Adding a new endpoint",
      "Accepting a new optional request parameter with a default",
      "Renaming a response field to a clearer name",
      "Changing a price field from integer cents to a decimal string",
    ],
    explanation:
      "Additive changes are backward compatible because old clients ignore what they do not know. Renames and type changes break parsers in clients already in the field, so they need a new version.",
    lessonAnchor: "under-the-hood",
  },
];
