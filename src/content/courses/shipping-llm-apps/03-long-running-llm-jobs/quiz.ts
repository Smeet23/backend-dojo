import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-long-running-llm-jobs-worker-count",
    lectures: [3],
    tags: ["long-running-llm-jobs"],
    type: "number",
    prompt:
      "Your ingestion service receives 10,000 documents per hour at a steady rate. Each document keeps one worker busy for 90 seconds (parse, embed, summarize). Using Little's law, how many jobs are in flight on average, which is the minimum number of concurrent worker slots you need? Give a whole number.",
    answer: 250,
    unit: "workers",
    explanation:
      "Concurrency = arrival rate × time per job = (10,000 ÷ 3,600 per second) × 90 s = 250. Provision headroom above that, and check that 250 concurrent jobs also fit under the provider's TPM limit.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "shipping-long-running-llm-jobs-notify-channel",
    lectures: [3],
    tags: ["long-running-llm-jobs"],
    type: "mcq",
    prompt:
      "You expose a public document-ingestion API. Customers are backend services, some behind firewalls that block inbound traffic. Jobs take 1–10 minutes. Which way of reporting completion do you design as the source of truth?",
    answer: "A pollable operation resource with Retry-After, with signed webhooks offered as an optional extra",
    options: [
      "A pollable operation resource with Retry-After, with signed webhooks offered as an optional extra",
      "Webhooks only, since they avoid wasted polling requests",
      "An SSE stream per job that customers must keep open until it completes",
      "A synchronous endpoint with a 15-minute timeout so customers get the result in one call",
    ],
    explanation:
      "Polling works for every client, including ones that cannot receive inbound calls, and the operation stays readable if a webhook is lost. Webhooks are a good addition, not a replacement. Holding a stream or a request open for minutes breaks on proxies, deploys and network changes.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-long-running-llm-jobs-double-processing",
    lectures: [3],
    tags: ["long-running-llm-jobs"],
    type: "scenario",
    prompt:
      "After moving ingestion to SQS, large PDFs show duplicate chunks in the index and roughly double the embedding spend. Logs show two different workers processing the same message ID, the second one starting about 30 seconds after the first. Large PDFs take about 3 minutes.",
    fields: [
      {
        label: "Cause",
        options: [
          "The visibility timeout (30 s default) expires before processing ends, so SQS redelivers the message to another worker",
          "The client submitted the same document twice without an idempotency key",
          "SQS standard queues duplicate every message by design",
        ],
        answer: "The visibility timeout (30 s default) expires before processing ends, so SQS redelivers the message to another worker",
      },
      {
        label: "Fix",
        options: [
          "Heartbeat to extend visibility while working, and make chunk writes idempotent upserts keyed by document and chunk index",
          "Switch to a FIFO queue so messages are delivered exactly once to the application",
          "Set the visibility timeout to 12 hours so no message is ever redelivered",
        ],
        answer: "Heartbeat to extend visibility while working, and make chunk writes idempotent upserts keyed by document and chunk index",
      },
    ],
    explanation:
      "Same message ID and a 30 s gap point at the visibility timeout. Heartbeats keep healthy jobs from being redelivered, and idempotent writes make any remaining redelivery harmless. A 12-hour timeout would delay recovery of crashed jobs by hours, and FIFO deduplication does not stop redelivery after a timeout.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-long-running-llm-jobs-status-code",
    lectures: [3],
    tags: ["long-running-llm-jobs"],
    type: "mcq",
    prompt:
      "Which statement about the submit response in the async request-reply pattern is correct?",
    answer: "202 Accepted means the request was accepted for processing that has not finished; the response points to a resource the client can check",
    options: [
      "202 Accepted means the request was accepted for processing that has not finished; the response points to a resource the client can check",
      "202 Accepted guarantees the work will complete successfully, so clients can skip checking the result",
      "The server should return 200 OK with an empty body and send the result later on the same connection",
      "202 Accepted requires the client to resend the request until it receives a 200",
    ],
    explanation:
      "202 only says the work was accepted, not that it will succeed, so clients must check the operation for a result or an error. The pattern exists precisely so the connection does not stay open, and resending would create duplicate jobs.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "shipping-long-running-llm-jobs-job-design",
    lectures: [3],
    tags: ["long-running-llm-jobs"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"A worker crashes halfway through embedding a 1,200-chunk document. What in your design makes that safe?\" Select all that apply.",
    answers: [
      "A lease or visibility timeout that expires so another worker can claim the job",
      "A per-chunk checkpoint so the new worker resumes instead of starting over",
      "Idempotent upserts keyed by document and chunk index",
    ],
    options: [
      "A lease or visibility timeout that expires so another worker can claim the job",
      "A per-chunk checkpoint so the new worker resumes instead of starting over",
      "Idempotent upserts keyed by document and chunk index",
      "Returning 201 Created instead of 202 Accepted from the submit endpoint",
      "Holding the client's HTTP connection open until the worker confirms success",
    ],
    explanation:
      "Leases recover the job, checkpoints avoid redoing paid work, and idempotent writes make any repeated step harmless. The submit status code and the client connection have no effect on how a crashed worker is recovered.",
    lessonAnchor: "under-the-hood",
  },
];
