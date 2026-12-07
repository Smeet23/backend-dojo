import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-long-running-worker-count",
    lectures: [21],
    tags: ["long-running-tasks-and-workflows"],
    type: "number",
    prompt:
      "A document-ingestion service receives 1,800 jobs per minute. Each job takes 45 seconds of worker time, and each worker process handles 5 jobs concurrently. How many worker processes do you need at steady state, with no headroom? Whole number.",
    answer: 270,
    unit: "workers",
    explanation:
      "1,800/min = 30 jobs/s. Little's Law: 30 × 45 s = 1,350 jobs in flight. 1,350 ÷ 5 = 270 workers. Add headroom and autoscale on queue depth and age.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-long-running-queue-or-engine",
    lectures: [21],
    tags: ["long-running-tasks-and-workflows"],
    type: "mcq",
    prompt:
      "A loan application runs a credit check, waits up to 5 days for an underwriter's decision, disburses funds through a payments service, and must reverse the disbursement if account setup then fails. Support needs to see where each application is. What do you build it on?",
    options: [
      "A durable workflow engine such as Temporal or Step Functions Standard, with each step as an idempotent activity",
      "One SQS queue and a worker that sleeps for up to 5 days waiting for the decision",
      "A synchronous API call chain with a 5-day request timeout",
      "A cron job that scans a status column every minute and advances applications",
    ],
    answer: "A durable workflow engine such as Temporal or Step Functions Standard, with each step as an idempotent activity",
    explanation:
      "Multi-step work with a long human wait, compensation and visibility needs is what workflow engines are built for: durable timers and signals hold no threads. A sleeping worker exceeds queue lease limits and dies on deploy, and a cron-driven status column is a hand-built workflow engine without retries or history.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-long-running-duplicate-runs",
    lectures: [21],
    tags: ["long-running-tasks-and-workflows"],
    type: "scenario",
    prompt:
      "Video transcoding jobs take 2 to 5 minutes. Users sometimes get two copies of the 'your video is ready' email. Logs show two different workers processing the same job ID, the second starting about 30 seconds after the first. The SQS queue uses default settings.",
    fields: [
      {
        label: "Cause",
        options: [
          "The default 30-second visibility timeout expires mid-job, so SQS redelivers the message to another worker",
          "SQS FIFO deduplication is turned off, so the producer's message was stored twice",
          "Users clicked upload twice and created two jobs with the same ID",
        ],
        answer: "The default 30-second visibility timeout expires mid-job, so SQS redelivers the message to another worker",
      },
      {
        label: "Next step",
        options: [
          "Extend visibility with heartbeats while the job runs, and make the email step idempotent per job ID",
          "Set the visibility timeout to the 12-hour maximum and leave the worker unchanged",
          "Delete the message as soon as the worker receives it, before processing",
        ],
        answer: "Extend visibility with heartbeats while the job runs, and make the email step idempotent per job ID",
      },
    ],
    explanation:
      "A redelivery exactly one default visibility timeout after the first claim points at the lease. A 12-hour timeout hides crashed jobs for hours, and deleting on receive turns a crash into a lost job.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-long-running-replay",
    lectures: [21],
    tags: ["long-running-tasks-and-workflows"],
    type: "multiple",
    prompt: "Which statements about Temporal-style durable execution are correct? Select all that apply.",
    options: [
      "After a crash, the workflow code is replayed against its event history, and completed activities return their recorded results",
      "Workflow code must be deterministic, so LLM calls and clock reads belong in activities",
      "An activity can still run more than once, so it needs idempotency",
      "Durable execution guarantees every activity runs exactly once, so idempotency is unnecessary",
      "A workflow waiting 3 days for a signal holds a worker thread for the whole wait",
    ],
    answers: [
      "After a crash, the workflow code is replayed against its event history, and completed activities return their recorded results",
      "Workflow code must be deterministic, so LLM calls and clock reads belong in activities",
      "An activity can still run more than once, so it needs idempotency",
    ],
    explanation:
      "Replay reuses recorded results, which is why workflow code must be deterministic. Activities are retried after failures mid-execution, so they are at-least-once. Waits are durable timers or signals in the history, not held threads.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-long-running-notify-channel",
    lectures: [21],
    tags: ["long-running-tasks-and-workflows"],
    type: "scenario",
    prompt:
      "An interviewer asks how clients learn that an async export finished. Pick the channel for each client.",
    fields: [
      {
        label: "A partner's backend that integrates with your API",
        options: [
          "A signed webhook to their registered URL, retried until acknowledged",
          "An SSE stream the partner keeps open for hours",
          "Hold the original POST open until the export finishes",
        ],
        answer: "A signed webhook to their registered URL, retried until acknowledged",
      },
      {
        label: "Your own web UI showing a live progress bar",
        options: [
          "An SSE progress stream, with polling of the status endpoint as fallback",
          "A webhook to the user's browser",
          "Email the user when it finishes and show nothing in the UI",
        ],
        answer: "An SSE progress stream, with polling of the status endpoint as fallback",
      },
    ],
    explanation:
      "Webhooks suit server-to-server integrations because the receiver has a reachable URL. Browsers cannot receive webhooks, so a UI uses SSE for live progress, with polling as the channel that always works.",
    lessonAnchor: "likely-follow-ups",
  },
];
