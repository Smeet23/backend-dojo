import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-notification-system-campaign-rate",
    lectures: [31],
    tags: ["design-notification-system"],
    type: "number",
    prompt:
      "A campaign targets 30 million users. On average each user has 2 channels enabled for marketing. The campaign must finish within 15 minutes. What sustained send rate does the system need, in sends per second? Round to the nearest whole number.",
    answer: 66667,
    unit: "sends/s",
    explanation:
      "30M × 2 = 60M sends. 15 minutes is 900 s. 60,000,000 / 900 ≈ 66,666.7, so about 66,667 sends per second. Provider quotas, not worker count, usually decide whether this is possible.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-notification-system-isolation",
    lectures: [31],
    tags: ["design-notification-system"],
    type: "mcq",
    prompt:
      "OTPs and marketing pushes currently share one Kafka topic. During a 50M-user sale campaign, OTP delivery p99 rises from 2 s to 6 minutes. What is the best fix?",
    options: [
      "Separate topics and worker pools for transactional and marketing traffic, with reserved provider quota for OTPs",
      "Add a priority field to each message so consumers process OTPs first within the shared topic",
      "Double the number of consumers on the shared topic for the duration of campaigns",
      "Send OTPs synchronously from the API and skip Kafka for them entirely",
    ],
    answer:
      "Separate topics and worker pools for transactional and marketing traffic, with reserved provider quota for OTPs",
    explanation:
      "Kafka delivers in order within a partition, so a priority field cannot jump the queue. More consumers do not help if the provider quota is the limit. Separate topics, pools and quota keep OTPs isolated while staying durable.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-notification-system-token-errors",
    lectures: [31],
    tags: ["design-notification-system"],
    type: "scenario",
    prompt:
      "Push success rate on iOS has slowly fallen from 97% to 81% over three months. Logs show most failures are APNs responses saying the device token is no longer registered, and the same tokens fail again on every campaign.",
    fields: [
      {
        label: "Cause",
        options: [
          "Tokens for uninstalled apps are never removed, so every send retries dead tokens",
          "APNs is rate-limiting the account because campaigns are too large",
          "The HTTP/2 connection pool to APNs is too small",
        ],
        answer: "Tokens for uninstalled apps are never removed, so every send retries dead tokens",
      },
      {
        label: "Next step",
        options: [
          "Treat the unregistered response as permanent: delete the token and do not retry",
          "Retry unregistered failures with exponential backoff and jitter",
          "Move iOS users to SMS until the success rate recovers",
        ],
        answer: "Treat the unregistered response as permanent: delete the token and do not retry",
      },
    ],
    explanation:
      "An unregistered token is a permanent error, usually from an uninstalled app. Retrying it wastes sends and drags down success rates. Deleting it on that response and refreshing tokens on app start fixes the trend.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-notification-system-exactly-once",
    lectures: [31],
    tags: ["design-notification-system"],
    type: "mcq",
    prompt: "Why can't the notification system promise exactly-once delivery of an SMS?",
    options: [
      "If the vendor call times out, the system cannot know whether the SMS was sent, so it must choose between a possible duplicate and a possible loss",
      "Kafka cannot provide exactly-once semantics in any configuration",
      "SMS messages are limited to 160 characters, so long messages are split and may arrive twice",
      "Idempotency keys only work for HTTP GET requests, not for sends",
    ],
    answer:
      "If the vendor call times out, the system cannot know whether the SMS was sent, so it must choose between a possible duplicate and a possible loss",
    explanation:
      "The side effect happens at a third party you cannot roll back or query in a transaction. Kafka transactions only cover Kafka-to-Kafka processing. So you choose at-least-once plus dedup, or at-most-once, per message category.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-notification-system-campaign-steps",
    lectures: [31],
    tags: ["design-notification-system"],
    type: "order",
    prompt: "Put the steps of sending one marketing campaign in order.",
    steps: [
      "Scheduler fires the campaign and the expander pages through the segment in batches",
      "Router workers check preferences, frequency caps and quiet hours for each user",
      "Router renders the template and writes one delivery per channel to per-channel queues",
      "Channel workers send to providers through a token bucket sized to the vendor quota",
      "Provider responses and callbacks update the delivery status store",
    ],
    explanation:
      "The segment must be expanded before per-user checks can run. Rendering follows filtering so you do not render messages you will drop. Sends are throttled to provider quota, and status arrives last from responses and callbacks.",
    lessonAnchor: "high-level-design",
  },
];
