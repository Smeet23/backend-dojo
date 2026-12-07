import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-idempotent-apis-key-storage",
    lectures: [18],
    tags: ["idempotent-apis-and-optimistic-concurrency"],
    type: "number",
    prompt:
      "Your payments API receives 1,500 keyed POSTs per second around the clock. Each idempotency record (key, request hash, stored response) takes 600 bytes, and records are kept for 48 hours. How much storage do the live records need at steady state? Use 1 GB = 10^9 bytes and round to the nearest whole GB.",
    answer: 156,
    unit: "GB",
    explanation:
      "48 hours = 172,800 s. 1,500 × 172,800 = 259.2 million records. × 600 bytes = 155.52 × 10^9 bytes ≈ 156 GB. Halving the TTL to 24 hours halves it.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-idempotent-apis-wiki-edits",
    lectures: [18],
    tags: ["idempotent-apis-and-optimistic-concurrency"],
    type: "mcq",
    prompt:
      "A knowledge-base editor lets users open an article, edit for several minutes and save. Two people rarely edit the same article at once, but when they do, neither edit may be silently lost. Which approach fits?",
    options: [
      "Return a version as an ETag, require If-Match on save, and return 412 when the version is stale",
      "Take SELECT ... FOR UPDATE when the user opens the editor and release it on save",
      "Accept every save and keep whichever arrives last",
      "Require an Idempotency-Key header on every save",
    ],
    answer: "Return a version as an ETag, require If-Match on save, and return 412 when the version is stale",
    explanation:
      "Optimistic concurrency suits low contention and long human think time, and it detects the conflict instead of losing an edit. A row lock held across minutes of editing blocks others and dies with the connection. Last write wins loses updates, and idempotency keys stop duplicate requests, not conflicting ones.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-idempotent-apis-double-click",
    lectures: [18],
    tags: ["idempotent-apis-and-optimistic-concurrency"],
    type: "scenario",
    prompt:
      "Your API requires Idempotency-Key and your logs show the same key on both requests, yet some customers are still charged twice. Every duplicate pair arrived within 5 ms of each other. The handler runs SELECT on the key table, and if no row exists it charges the card and then INSERTs the key.",
    fields: [
      {
        label: "Cause",
        options: [
          "A check-then-act race: both requests saw no row before either inserted it",
          "The key TTL is too short, so the second request found an expired key",
          "The client generated a new key for each retry",
        ],
        answer: "A check-then-act race: both requests saw no row before either inserted it",
      },
      {
        label: "Fix",
        options: [
          "Claim the key first with INSERT ... ON CONFLICT DO NOTHING on a unique key, and return 409 to the loser",
          "Raise the key TTL from 24 hours to 7 days",
          "Add a short sleep before the SELECT to let the first request finish",
        ],
        answer: "Claim the key first with INSERT ... ON CONFLICT DO NOTHING on a unique key, and return 409 to the loser",
      },
    ],
    explanation:
      "The logs show the same key, so the client is fine, and 5 ms is far inside any TTL. A unique constraint makes the claim atomic so exactly one request owns the key; a sleep only narrows the race.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-idempotent-apis-exactly-once",
    lectures: [18],
    tags: ["idempotent-apis-and-optimistic-concurrency"],
    type: "mcq",
    prompt: "An interviewer asks how your system makes sure a payment webhook is applied exactly once. Which answer is correct?",
    options: [
      "Accept at-least-once delivery and dedupe by event ID in the same transaction as the effect, giving an exactly-once effect",
      "Use a broker that guarantees exactly-once delivery over the network, so no dedupe is needed",
      "Acknowledge the webhook before processing it so the sender never resends",
      "Process the webhook only if no other webhook arrived in the last second",
    ],
    answer: "Accept at-least-once delivery and dedupe by event ID in the same transaction as the effect, giving an exactly-once effect",
    explanation:
      "Exactly-once delivery is impossible over a lossy network because acknowledgments can be lost. Acking before processing turns a crash into a lost event, and time-based filters drop legitimate events.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-idempotent-apis-key-responses",
    lectures: [18],
    tags: ["idempotent-apis-and-optimistic-concurrency"],
    type: "scenario",
    prompt:
      "An interviewer probes your idempotency-key design with two follow-ups. Pick the right server behaviour for each.",
    fields: [
      {
        label: "Same key arrives while the first request is still running",
        options: [
          "Return 409 Conflict so the client retries shortly",
          "Process it too, since the first request has not finished",
          "Return 422 Unprocessable Content",
        ],
        answer: "Return 409 Conflict so the client retries shortly",
      },
      {
        label: "Same key arrives later with a different amount in the body",
        options: [
          "Reject it with 422 because the request hash does not match",
          "Replay the stored response from the first request",
          "Treat it as a new payment and process it",
        ],
        answer: "Reject it with 422 because the request hash does not match",
      },
    ],
    explanation:
      "An in-progress key must not be processed twice, so the loser gets 409. A key reused with a different body is a client bug; replaying would report the wrong payment, and processing would break the key's meaning.",
    lessonAnchor: "under-the-hood",
  },
];
