import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-durable-execution-restart-waste",
    lectures: [8],
    tags: ["durable-execution"],
    type: "number",
    prompt:
      "An agent platform runs 25,000 runs a day. 2% of runs crash, on average after completing 15 steps, and each step costs $0.05 in LLM and tool spend. Without checkpoints every crashed run restarts from step 1. How many dollars a day are spent re-doing already completed steps? Whole number.",
    answer: 375,
    unit: "USD/day",
    explanation:
      "Crashed runs: 25,000 × 0.02 = 500. Re-done steps: 500 × 15 = 7,500. Cost: 7,500 × $0.05 = $375 a day. Resuming from the last checkpoint removes almost all of it, and also avoids repeating side effects.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-durable-execution-engine-choice",
    lectures: [8],
    tags: ["durable-execution"],
    type: "mcq",
    prompt:
      "A loan-processing flow runs for up to 10 days. It waits on document uploads with 72-hour timers, calls five internal services with retries, and uses an LLM agent for one review step. Compliance wants a full history of every run. Your team already operates Temporal. Which design fits best?",
    answer:
      "Model the process as a Temporal workflow and run the agent review as an activity with its own checkpointed loop",
    options: [
      "Model the process as a Temporal workflow and run the agent review as an activity with its own checkpointed loop",
      "Build the whole process as one LangGraph agent with an in-memory checkpointer",
      "Run it as a single long-lived worker process that sleeps between steps",
      "Put each step on a queue and restart the full process from step 1 on any failure",
    ],
    explanation:
      "Multi-day timers, cross-service retries and an audit history are what durable execution engines are built for, and the team already runs one. An in-memory checkpointer dies with the process, a sleeping process does not survive deploys, and restarting from step 1 repeats work and side effects.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-durable-execution-double-email",
    lectures: [8],
    tags: ["durable-execution"],
    type: "scenario",
    prompt:
      "After a node pool upgrade, about 30 customers report receiving the same 'your claim is approved' email twice. Logs show their runs were resumed from checkpoints by new workers, and the send_email step ran on both the old and new worker. All earlier steps ran only once.",
    fields: [
      {
        label: "Cause",
        options: [
          "The step in progress at the crash re-runs from its start on resume, and the email send has no idempotency key",
          "The checkpointer failed to save earlier steps, so the whole run restarted",
          "Two workers resumed the run because the thread IDs collided",
        ],
        answer:
          "The step in progress at the crash re-runs from its start on resume, and the email send has no idempotency key",
      },
      {
        label: "Fix",
        options: [
          "Derive a key from run ID and step, and record or pass it so a repeated send is skipped",
          "Switch the durability mode to exit so checkpoints are written only at the end",
          "Disable resume and mark interrupted runs as failed",
        ],
        answer: "Derive a key from run ID and step, and record or pass it so a repeated send is skipped",
      },
    ],
    explanation:
      "Earlier steps ran once, so checkpoints worked; the step that was in progress ran again, as resume always does. An idempotency key makes the repeat harmless. Exit-only durability would lose all progress on a crash, and disabling resume trades duplicates for failed claims.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-durable-execution-what-reruns",
    lectures: [8],
    tags: ["durable-execution"],
    type: "mcq",
    prompt: "A checkpointed agent crashes halfway through step 7 of 10. What happens when a worker resumes the thread?",
    answer: "Steps 1 to 6 are skipped using saved state, and step 7 runs again from its first line",
    options: [
      "Steps 1 to 6 are skipped using saved state, and step 7 runs again from its first line",
      "Step 7 continues from the exact line where it crashed, because the checkpoint captured the stack",
      "All 10 steps run again, but LLM calls are served from the provider's cache",
      "Step 7 is skipped and the run continues at step 8, since it was already started",
    ],
    explanation:
      "Checkpoints sit between steps, not inside them, so the interrupted step restarts from the top while completed steps are not repeated. No checkpointer captures a Python stack, provider caches do not make reruns free or side-effect-safe, and skipping a half-done step would lose its output.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-durable-execution-deploy-order",
    lectures: [8],
    tags: ["durable-execution"],
    type: "order",
    prompt:
      "You must ship a release that renames a graph node and adds a required state field, while 2,000 runs are paused waiting for approvals. Put the safe rollout in order.",
    steps: [
      "Stamp each run's state with the graph version it started on",
      "Deploy the new version alongside the old one, with new runs routed to it",
      "Keep resuming paused runs on the old version until they finish",
      "Shift traffic fully once old runs drain, then retire the old version",
    ],
    explanation:
      "Paused runs hold state written by the old code, so they must resume on compatible code. Versioning the state lets you route correctly, running both versions side by side is the rainbow deploy, and you retire the old version only after its runs drain.",
    lessonAnchor: "under-the-hood",
  },
];
