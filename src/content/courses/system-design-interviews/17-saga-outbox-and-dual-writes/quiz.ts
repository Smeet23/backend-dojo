import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-saga-outbox-wal-retained",
    lectures: [17],
    tags: ["saga-outbox-and-dual-writes"],
    type: "number",
    prompt:
      "Your Postgres primary generates 5 MB of WAL per second. The Debezium connector reading its replication slot is down for 6 hours, and nothing caps retained WAL. How much WAL does the slot pin on disk by the time the connector returns? Use 1 GB = 1,000 MB and answer in whole GB.",
    answer: 108,
    unit: "GB",
    explanation:
      "6 hours = 21,600 s. 5 MB/s × 21,600 s = 108,000 MB = 108 GB. The slot keeps WAL until the consumer confirms it, which is why you alert on slot lag and set max_slot_wal_keep_size.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-saga-outbox-orchestrate-checkout",
    lectures: [17],
    tags: ["saga-outbox-and-dual-writes"],
    type: "mcq",
    prompt:
      "Checkout spans order, inventory, payment, shipping and notification services. It has a 15-minute deadline for the courier step, and support often asks where a given order is stuck. Which coordination approach fits best?",
    options: [
      "An orchestrated saga on a workflow engine, with analytics consuming its events by choreography",
      "A fully choreographed saga where each service reacts to the previous service's event",
      "A two-phase commit across all five services' databases",
      "One synchronous API call chain from the order service, rolling back by deleting rows on failure",
    ],
    answer: "An orchestrated saga on a workflow engine, with analytics consuming its events by choreography",
    explanation:
      "Many steps, money, timers and a need to answer 'where is order 42' favour orchestration, which keeps the flow and its state in one place. Choreography hides the flow across handlers, 2PC blocks and is unsupported by most participants, and deleting rows is not a compensation.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-saga-outbox-missing-events",
    lectures: [17],
    tags: ["saga-outbox-and-dual-writes"],
    type: "scenario",
    prompt:
      "A reconciliation query finds 37 orders in Postgres with no matching OrderPlaced event in Kafka. All 37 were created within seconds of a rolling deploy. The code commits the order, then calls producer.send(). No errors were logged.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Pods were killed after the database commit but before the Kafka send: a dual write",
          "Kafka dropped the messages because the topic's retention period expired",
          "The consumer group rebalanced during the deploy and skipped the messages",
        ],
        answer: "Pods were killed after the database commit but before the Kafka send: a dual write",
      },
      {
        label: "Best fix",
        options: [
          "Write the event to an outbox table in the same transaction and relay it with a poller or Debezium",
          "Move producer.send() inside the database transaction block",
          "Publish to Kafka first, then insert the order row",
        ],
        answer: "Write the event to an outbox table in the same transaction and relay it with a poller or Debezium",
      },
    ],
    explanation:
      "The events were never sent, so nothing in Kafka or the consumers can explain the gap. Sending inside the transaction or reversing the order still leaves two independent writes; only the outbox makes the event part of the same commit.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-saga-outbox-delivery-guarantee",
    lectures: [17],
    tags: ["saga-outbox-and-dual-writes"],
    type: "multiple",
    prompt: "Which statements about the transactional outbox and CDC are correct? Select all that apply.",
    options: [
      "A relay crash after publishing but before marking the row sent republishes the event",
      "Consumers must deduplicate, ideally in the same transaction as their side effect",
      "CDC reads only committed changes, so it never publishes a rolled-back write",
      "The outbox gives exactly-once delivery, so consumers can skip deduplication",
      "Recording processed event IDs in Redis while applying the effect in Postgres is fully safe",
    ],
    answers: [
      "A relay crash after publishing but before marking the row sent republishes the event",
      "Consumers must deduplicate, ideally in the same transaction as their side effect",
      "CDC reads only committed changes, so it never publishes a rolled-back write",
    ],
    explanation:
      "The outbox and CDC are at-least-once, so duplicates are normal and consumers dedupe. Keeping the dedupe record in a different store from the effect recreates a dual write.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-saga-outbox-step-order",
    lectures: [17],
    tags: ["saga-outbox-and-dual-writes"],
    type: "order",
    prompt:
      "An interviewer asks you to order the steps of a checkout saga so it never has to undo something irreversible. Put them in order.",
    steps: [
      "Create the order as PENDING",
      "Authorize the card (hold only, can be voided)",
      "Capture the payment (pivot)",
      "Send the confirmation email",
    ],
    explanation:
      "The order row and the card hold are compensatable, so they come first; a hold is voided cheaply, unlike a refund. Capture is the pivot: after it the saga must finish. The email cannot be unsent, so it is a retryable step after the pivot.",
    lessonAnchor: "under-the-hood",
  },
];
