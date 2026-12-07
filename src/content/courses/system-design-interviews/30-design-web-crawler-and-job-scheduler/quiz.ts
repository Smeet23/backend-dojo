import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-web-crawler-and-job-scheduler-pages-per-second",
    lectures: [30],
    tags: ["design-web-crawler-and-job-scheduler"],
    type: "number",
    prompt:
      "A crawler must fetch 10 billion pages in 5 days, at an even rate around the clock. How many pages per second must it sustain? Round to the nearest whole number.",
    answer: 23148,
    unit: "pages/s",
    explanation:
      "5 days = 432,000 seconds. 10,000,000,000 ÷ 432,000 ≈ 23,148.1, so about 23,148 pages per second. At 100 KB a page that is roughly 18.5 Gbps.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-web-crawler-and-job-scheduler-dispatch",
    lectures: [30],
    tags: ["design-web-crawler-and-job-scheduler"],
    type: "mcq",
    prompt:
      "Your scheduler runs 100M executions a day, many clustered at the top of the hour, and each must start within 2 seconds of its time. Executions are stored in a table partitioned by hour. How do you dispatch them?",
    options: [
      "Every minute, read executions due in the next few minutes and push each onto a delay queue that releases it at its scheduled second",
      "Have every worker query the executions table once per second for rows where scheduled_at is at or before now",
      "Run one cron daemon on a dedicated machine that triggers each job at its time",
      "Push every execution onto the queue when the job is created, even if it is due months from now",
    ],
    answer:
      "Every minute, read executions due in the next few minutes and push each onto a delay queue that releases it at its scheduled second",
    explanation:
      "The coarse read is one cheap range query per bucket, and the delay queue gives second-level precision. Per-second polling by every worker is a constant heavy scan. A single cron host is a single point of failure, and queues cap delays (SQS at 15 minutes) and are not a long-term store.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-web-crawler-and-job-scheduler-banned",
    lectures: [30],
    tags: ["design-web-crawler-and-job-scheduler"],
    type: "scenario",
    prompt:
      "After scaling fetchers from 20 to 200 hosts, the fetch success rate for several large news sites drops to near zero. Their responses are 429 and then connection refusals from your IP ranges. The frontier is one shared queue, and workers take the next URL regardless of host.",
    fields: [
      {
        label: "Cause",
        options: [
          "Many workers fetch the same hosts in parallel with no per-host rate limit, so the sites throttled and then blocked the crawler",
          "The robots.txt cache expired, so the crawler fetched disallowed paths",
          "DNS resolution is failing under the higher request rate",
        ],
        answer:
          "Many workers fetch the same hosts in parallel with no per-host rate limit, so the sites throttled and then blocked the crawler",
      },
      {
        label: "Fix",
        options: [
          "Split the frontier into per-host queues sharded by host hash, with a next-allowed time per host and backoff on 429",
          "Retry the failed URLs immediately from more IP addresses",
          "Add more fetcher hosts so each site's requests spread over more IPs",
        ],
        answer:
          "Split the frontier into per-host queues sharded by host hash, with a next-allowed time per host and backoff on 429",
      },
    ],
    explanation:
      "Scaling workers without per-host politeness multiplies the load on each popular site. A host-sharded frontier gives each host one owner and a single rate limit. Retrying faster or from more IPs is exactly the behaviour sites block.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-web-crawler-and-job-scheduler-exactly-once",
    lectures: [30],
    tags: ["design-web-crawler-and-job-scheduler"],
    type: "mcq",
    prompt: "An interviewer asks whether your job scheduler guarantees each execution runs exactly once. What is the correct position?",
    options: [
      "It guarantees at-least-once; a worker can crash after the side effect but before acknowledging, so the task deduplicates using the execution ID as an idempotency key",
      "It guarantees exactly-once because the queue's visibility timeout hides the message from other workers",
      "It guarantees exactly-once as long as the executions table uses SERIALIZABLE isolation",
      "It guarantees at-most-once, because retries are disabled to avoid duplicates",
    ],
    answer:
      "It guarantees at-least-once; a worker can crash after the side effect but before acknowledging, so the task deduplicates using the execution ID as an idempotency key",
    explanation:
      "Visibility timeouts and database isolation cannot cover the gap between doing the work and recording it. Redelivery after a crash is what makes the system reliable, so duplicates are expected and made harmless downstream. Dropping retries trades duplicates for silent loss.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-web-crawler-and-job-scheduler-link-path",
    lectures: [30],
    tags: ["design-web-crawler-and-job-scheduler"],
    type: "order",
    prompt: "A parser has just extracted a link from a fetched page. Put the steps that take it to its next fetch in order.",
    steps: [
      "Normalize the URL: lowercase the host, drop the fragment and tracking parameters, resolve relative paths",
      "Check the URL hash against the seen set (Bloom filter, then the exact store)",
      "Apply trap limits: maximum depth, URL length and pages per host",
      "Add it to the frontier's priority queue, then route it to its host's back queue",
      "Fetch it once the host's next-allowed time arrives and its robots.txt rules permit the path",
    ],
    explanation:
      "Normalization must come first, or the seen-set check misses variants of the same URL. Dedup and trap filters keep the frontier bounded. Politeness and robots rules are enforced at fetch time per host.",
    lessonAnchor: "high-level-design",
  },
];
