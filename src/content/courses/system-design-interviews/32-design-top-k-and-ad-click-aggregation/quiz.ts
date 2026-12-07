import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-top-k-and-ad-click-aggregation-cms-size",
    lectures: [32],
    tags: ["design-top-k-and-ad-click-aggregation"],
    type: "number",
    prompt:
      "You size a count-min sketch for trending hashtags with ε = 0.002 and δ = 0.001, using width w = ⌈e / ε⌉ and depth d = ⌈ln(1/δ)⌉ (e ≈ 2.71828). How many counters does the sketch hold in total (w × d)? Give a whole number.",
    answer: 9520,
    unit: "counters",
    explanation:
      "w = ⌈2.71828 / 0.002⌉ = ⌈1359.14⌉ = 1,360. d = ⌈ln 1000⌉ = ⌈6.908⌉ = 7. 1,360 × 7 = 9,520 counters, about 38 KB at 4 bytes each, regardless of how many hashtags exist.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-top-k-and-ad-click-aggregation-exact-vs-sketch",
    lectures: [32],
    tags: ["design-top-k-and-ad-click-aggregation"],
    type: "mcq",
    prompt:
      "The click stream is partitioned by ad_id across 64 Flink tasks. There are 10M ads, and advertisers are billed on these counts. How should you compute the global top 100 ads per hour?",
    options: [
      "Keep exact counts per ad in each task, take each task's top 100 with a heap, and merge the 64 lists",
      "Keep a count-min sketch per task and report the 100 largest estimates",
      "Sample 1% of clicks and scale the sampled counts by 100",
      "Have every task send every click to a single global task that keeps all counts",
    ],
    answer: "Keep exact counts per ad in each task, take each task's top 100 with a heap, and merge the 64 lists",
    explanation:
      "Because each ad lives in exactly one partition, local counts are complete and merging local top-100 lists gives the exact global answer. 10M ads fit in memory, and billing needs exactness, so a sketch or sampling adds error for no gain. A single global task would be a bottleneck.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-top-k-and-ad-click-aggregation-stuck-windows",
    lectures: [32],
    tags: ["design-top-k-and-ad-click-aggregation"],
    type: "scenario",
    prompt:
      "After a region failover, Flink stops emitting per-minute counts for all ads. Input throughput is normal on 63 of 64 Kafka partitions. One partition has received no events for 20 minutes. The job's current watermark is frozen at the time that partition went quiet.",
    fields: [
      {
        label: "Cause",
        options: [
          "The idle partition holds the global watermark back, so no window ever reaches its end",
          "The hot ads on the busy partitions are exhausting Flink's state memory",
          "Allowed lateness is set too high, so windows wait for late events forever",
        ],
        answer: "The idle partition holds the global watermark back, so no window ever reaches its end",
      },
      {
        label: "Next step",
        options: [
          "Configure idleness detection so idle sources are excluded from the watermark",
          "Switch the windows from event time to processing time",
          "Increase the number of Kafka partitions to 128",
        ],
        answer: "Configure idleness detection so idle sources are excluded from the watermark",
      },
    ],
    explanation:
      "The watermark is the minimum across inputs, so one silent partition freezes it and windows never fire. Marking idle sources lets the watermark advance. Processing time would put late events in the wrong minute.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-top-k-and-ad-click-aggregation-exactly-once",
    lectures: [32],
    tags: ["design-top-k-and-ad-click-aggregation"],
    type: "multiple",
    prompt: "Which mechanisms are needed so each real click is counted exactly once in the stored per-minute counts? Select all that apply.",
    options: [
      "Dedup on a signed impression ID in the stream job's keyed state",
      "Flink checkpoints that snapshot state together with Kafka offsets",
      "Idempotent sink writes that upsert the count for (ad_id, minute)",
      "Kafka producer acks=all on the click service, which alone guarantees exactly-once counts",
      "Windowing by processing time so each event is assigned only once",
    ],
    answers: [
      "Dedup on a signed impression ID in the stream job's keyed state",
      "Flink checkpoints that snapshot state together with Kafka offsets",
      "Idempotent sink writes that upsert the count for (ad_id, minute)",
    ],
    explanation:
      "Duplicates come from users, from processor restarts and from sink replays, and each needs its own fix. acks=all prevents losing events but does not stop duplicates. Processing time assigns late events to the wrong minute rather than preventing double counts.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-top-k-and-ad-click-aggregation-late-click",
    lectures: [32],
    tags: ["design-top-k-and-ad-click-aggregation"],
    type: "mcq",
    prompt:
      "An interviewer asks: \"A phone reconnects and uploads a click from 2 hours ago. Your allowed lateness is 5 minutes. What happens to that click, and is the advertiser billed for it?\"",
    options: [
      "The stream sends it to a side output; the nightly batch recount from raw events includes it and corrects that minute before invoicing",
      "The stream reopens the 2-hour-old window and re-emits it, so dashboards are always exact",
      "The click is dropped permanently because it missed the watermark",
      "The click is counted in the current minute, since it was processed now",
    ],
    answer:
      "The stream sends it to a side output; the nightly batch recount from raw events includes it and corrects that minute before invoicing",
    explanation:
      "Keeping windows open for hours would hold too much state. Late events go to a side output, and raw events still reach S3, so the batch recount counts the click in its true minute. Counting it in the current minute misattributes it.",
    lessonAnchor: "likely-follow-ups",
  },
];
