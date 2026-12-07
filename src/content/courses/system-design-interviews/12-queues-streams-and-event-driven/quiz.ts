import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-queues-streams-and-event-driven-drain-time",
    lectures: [12],
    tags: ["queues-streams-and-event-driven"],
    type: "number",
    prompt:
      "After an outage, an `orders` topic has a backlog of 2,160,000 messages. Producers keep writing 3,000 messages/s. You run 8 consumers, each processing 600 messages/s, and the topic has enough partitions for all of them. How many minutes until the backlog is gone? Answer as a whole number of minutes.",
    answer: 20,
    unit: "minutes",
    explanation:
      "Consume rate is 8 × 600 = 4,800/s, so the backlog shrinks by 4,800 − 3,000 = 1,800/s. 2,160,000 ÷ 1,800 = 1,200 s = 20 minutes. Drain time depends on the net rate, not the consume rate alone.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-queues-streams-and-event-driven-pick-broker",
    lectures: [12],
    tags: ["queues-streams-and-event-driven"],
    type: "mcq",
    prompt:
      "Order events must be read by payments, fulfilment, analytics and a fraud team, each at its own pace. Analytics wants to reprocess the last 3 days after fixing a bug. Events for one order must be processed in order. Which broker setup fits best?",
    answer: "A Kafka topic keyed by order ID, with one consumer group per team",
    options: [
      "A Kafka topic keyed by order ID, with one consumer group per team",
      "One SQS standard queue that all four teams' workers poll",
      "A RabbitMQ queue with competing consumers from all four teams",
      "Synchronous HTTP calls from checkout to each team's service",
    ],
    explanation:
      "A log keeps events for the retention period, so each group reads independently and analytics can reset its offsets to replay. Keying by order ID gives per-order ordering. A single shared queue hands each message to only one consumer and deletes it on ack, so the teams would split events instead of each seeing all of them.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-queues-streams-and-event-driven-one-partition-lag",
    lectures: [12],
    tags: ["queues-streams-and-event-driven"],
    type: "scenario",
    prompt:
      "Consumer lag on partition 5 of the `payments` topic has grown for 40 minutes. The other 11 partitions have near-zero lag. The consumer that owns partition 5 logs the same exception for the same offset every few seconds.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "A poison message that fails every time, so the consumer keeps retrying it and cannot move past that offset",
          "Too few consumers in the group for the total message rate",
          "A hot key sending most traffic to partition 5",
        ],
        answer: "A poison message that fails every time, so the consumer keeps retrying it and cannot move past that offset",
      },
      {
        label: "Best next step",
        options: [
          "Cap retries, move the failing message to a dead-letter topic with its error, alert, and let the partition continue",
          "Add more consumers to the group so partition 5 is shared",
          "Increase the partition count so new messages avoid partition 5",
        ],
        answer: "Cap retries, move the failing message to a dead-letter topic with its error, alert, and let the partition continue",
      },
    ],
    explanation:
      "One partition stuck on one offset with a repeating error points to a message that will never succeed. A hot key would show high but moving throughput, not a fixed offset. A partition has one owner per group, so more consumers cannot help, and adding partitions remaps keys and breaks ordering without unblocking the stuck message.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-queues-streams-and-event-driven-exactly-once",
    lectures: [12],
    tags: ["queues-streams-and-event-driven"],
    type: "mcq",
    prompt:
      "A consumer reads `PaymentRequested` from Kafka and calls a payment provider. The team enabled Kafka transactions and says duplicates are now impossible. What is the accurate correction?",
    answer: "Kafka transactions cover Kafka-to-Kafka writes and offsets; the external charge still needs an idempotency key or a dedup record",
    options: [
      "Kafka transactions cover Kafka-to-Kafka writes and offsets; the external charge still needs an idempotency key or a dedup record",
      "They are right: transactions make delivery to any consumer exactly once",
      "Duplicates are only possible with acks=1, so setting acks=all removes them",
      "Committing the offset before calling the provider makes the charge exactly once",
    ],
    explanation:
      "Exactly-once in Kafka means atomic writes of output messages and offsets inside Kafka. A crash after the external charge and before the commit still redelivers the message. acks controls write durability, not consumer duplicates, and committing first turns the flow into at-most-once, which can lose charges.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-queues-streams-and-event-driven-scale-consumers",
    lectures: [12],
    tags: ["queues-streams-and-event-driven"],
    type: "multiple",
    prompt:
      "Interviewer: \"Your consumer group has 12 consumers on a 12-partition topic, and lag keeps growing at peak. What do you consider?\" Select all that are sound.",
    answers: [
      "Check whether a downstream dependency is the bottleneck before adding any consumers",
      "Increase the partition count for future peaks, knowing it remaps keys and affects per-key order across the change",
      "Process messages within a consumer in parallel, sharded by key so per-key order holds",
    ],
    options: [
      "Check whether a downstream dependency is the bottleneck before adding any consumers",
      "Increase the partition count for future peaks, knowing it remaps keys and affects per-key order across the change",
      "Process messages within a consumer in parallel, sharded by key so per-key order holds",
      "Add 12 more consumers to the group so each partition has two readers",
      "Switch to auto-commit so offsets advance faster",
    ],
    explanation:
      "Within one group a partition has at most one consumer, so consumers beyond 12 sit idle. Auto-commit only changes when offsets are recorded and can skip messages on a crash. Real gains come from more partitions, key-sharded parallelism inside a consumer, or relieving the downstream bottleneck.",
    lessonAnchor: "likely-follow-ups",
  },
];
