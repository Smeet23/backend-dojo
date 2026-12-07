import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-ai-coding-agent-peak-sandboxes",
    lectures: [39],
    tags: ["design-ai-coding-agent"],
    type: "number",
    prompt:
      "A coding agent service runs 72,000 background tasks a day. Each task holds a sandbox for 20 minutes. Peak concurrency is 3× the daily average. How many concurrent sandboxes do you need at peak? Give a whole number.",
    answer: 3000,
    unit: "sandboxes",
    explanation:
      "Average concurrency = 72,000 × 1,200 s ÷ 86,400 s = 1,000 sandboxes. Peak = 3 × 1,000 = 3,000.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-ai-coding-agent-isolation",
    lectures: [39],
    tags: ["design-ai-coding-agent"],
    type: "mcq",
    prompt:
      "Background tasks from thousands of companies run model-chosen shell commands on shared hardware. Repos and issues may contain injected instructions. Which execution environment do you choose?",
    options: [
      "One microVM (or gVisor sandbox) per task, destroyed afterwards, with egress denied except an allowlist",
      "Shared Docker containers per company with open network access for package installs",
      "Run commands directly on long-lived worker VMs, with a denylist of dangerous commands",
      "Run commands on the developer's laptop through a remote shell",
    ],
    answer: "One microVM (or gVisor sandbox) per task, destroyed afterwards, with egress denied except an allowlist",
    explanation:
      "Multi-tenant untrusted code needs a stronger boundary than a shared kernel, a clean state per task and blocked exfiltration. Denylists miss novel commands, open egress lets injected prompts send data out, and a remote shell to laptops does not fit background mode.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-ai-coding-agent-restarts",
    lectures: [39],
    tags: ["design-ai-coding-agent"],
    type: "scenario",
    prompt:
      "After moving sandbox nodes to spot instances, token spend per merged PR rises 70%. Traces show many tasks with two or three runs of steps 1 to N for the same task id, each starting with a fresh clone. Task success rate is unchanged.",
    fields: [
      {
        label: "Cause",
        options: [
          "Reclaimed spot nodes kill sandboxes and tasks restart from step 0 because no checkpoint is saved",
          "The model became less capable after a provider update",
          "Prompt caching was turned off for background tasks",
        ],
        answer: "Reclaimed spot nodes kill sandboxes and tasks restart from step 0 because no checkpoint is saved",
      },
      {
        label: "Fix",
        options: [
          "Checkpoint the working tree to a hidden Git ref and save compacted state every few steps, then resume on a new sandbox",
          "Move back to on-demand nodes and accept the higher compute bill as the only option",
          "Raise the per-task turn budget so restarted tasks have room to finish",
        ],
        answer:
          "Checkpoint the working tree to a hidden Git ref and save compacted state every few steps, then resume on a new sandbox",
      },
    ],
    explanation:
      "Repeated step sequences with fresh clones show work is lost on each interruption. Durable checkpoints let a new sandbox resume from the last saved step, so cheap preemptible capacity stays usable; a larger budget only pays for more repeats.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-ai-coding-agent-why-cost",
    lectures: [39],
    tags: ["design-ai-coding-agent"],
    type: "mcq",
    prompt: "Why does a 20-turn coding task send about 870,000 input tokens when its prompt and outputs are far smaller?",
    options: [
      "Each turn re-sends the fixed prefix plus the whole history so far, so input grows with every turn and the total grows roughly with the square of the turn count",
      "The model stores the conversation between calls, but providers bill the full window size on every call",
      "Tool outputs are counted twice, once as input and once as output",
      "Output tokens are converted to input tokens at a 4:1 ratio for billing",
    ],
    answer:
      "Each turn re-sends the fixed prefix plus the whole history so far, so input grows with every turn and the total grows roughly with the square of the turn count",
    explanation:
      "Model APIs are stateless, so every call carries the system prompt, tools and all prior turns. Billing is on tokens actually sent, not the window size, which is why prompt caching and compaction cut cost so much.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-ai-coding-agent-credentials",
    lectures: [39],
    tags: ["design-ai-coding-agent"],
    type: "multiple",
    prompt:
      "The interviewer asks how the background agent gets access to Git and the network. Which choices belong in a strong answer? Select all that apply.",
    options: [
      "A short-lived token that can read the repo and push only to agent branches",
      "Branch protection so only a human can merge the agent's PR",
      "An egress proxy that allows package registries and the Git host and denies everything else",
      "The developer's personal access token, so the agent has the same rights as the developer",
      "Production database credentials in the sandbox so integration tests can run against real data",
    ],
    answers: [
      "A short-lived token that can read the repo and push only to agent branches",
      "Branch protection so only a human can merge the agent's PR",
      "An egress proxy that allows package registries and the Git host and denies everything else",
    ],
    explanation:
      "Least-privilege, short-lived credentials, human merges and allowlisted egress limit what an injected instruction can do. A personal token or production secrets give a compromised session far more reach than the task needs.",
    lessonAnchor: "deep-dives",
  },
];
