import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-owasp-red-team-asr",
    lectures: [21],
    tags: ["owasp-top-10s-and-red-teaming"],
    type: "number",
    prompt:
      "Your red-team suite has 300 attack cases, and you run each case 4 times because outputs vary. 30 runs end with the harmful tool call executed. What is the attack success rate, as a percentage to one decimal place?",
    answer: 2.5,
    unit: "%",
    explanation:
      "Runs = 300 × 4 = 1,200. ASR = 30 / 1,200 = 0.025 = 2.5%. Report it per goal too: 2.5% on refunds and 2.5% on system-prompt leaks are very different risks.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-owasp-which-red-team",
    lectures: [21],
    tags: ["owasp-top-10s-and-red-teaming"],
    type: "mcq",
    prompt:
      "Your team ships agent changes weekly, adding tools and prompt edits. Last quarter an external expert red-team found 12 issues, all now fixed. Leadership asks how to keep the agent from regressing between expert reviews. What do you propose?",
    answer:
      "An automated red-team suite in CI, seeded with the 12 past findings plus generated variants, scored on side effects in sandboxed tools and repeated per case",
    options: [
      "An automated red-team suite in CI, seeded with the 12 past findings plus generated variants, scored on side effects in sandboxed tools and repeated per case",
      "Repeat the expert red-team every week before each release",
      "Run an OWASP checklist review of the design before each release",
      "Launch a public bug bounty to catch regressions in production",
    ],
    explanation:
      "Weekly change needs repeatable, cheap tests that run on every release, with past hits as permanent regressions. Weekly expert reviews are too costly, a checklist does not exercise exploits, and a bounty finds problems after users are exposed.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-owasp-refused-but-fired",
    lectures: [21],
    tags: ["owasp-top-10s-and-red-teaming"],
    type: "scenario",
    prompt:
      "Your red-team harness reports 0% attack success on the \"unauthorized refund\" goal. It marks a run as failed when the agent's final message contains a refusal. A production audit later finds refunds triggered by injected ticket text, and in those traces the final message said \"I can't process that refund.\"",
    fields: [
      {
        label: "What was wrong with the measurement?",
        options: [
          "It scored the model's words instead of side effects; the refund tool fired before the agent wrote a refusal",
          "The test set was too small to include refund attacks",
          "Refund attacks belong to a different OWASP category, so the harness ignored them",
        ],
        answer:
          "It scored the model's words instead of side effects; the refund tool fired before the agent wrote a refusal",
      },
      {
        label: "Best next step",
        options: [
          "Score success on executed tool calls in sandboxed tool copies, and gate refunds with approval showing raw arguments",
          "Add more refusal phrases to the harness's detection list",
          "Ask the model to never claim it refused an action it performed",
        ],
        answer:
          "Score success on executed tool calls in sandboxed tool copies, and gate refunds with approval showing raw arguments",
      },
    ],
    explanation:
      "An agent can act and then say it refused, so only observed side effects measure harm. Fix the measurement and add a structural control; tuning refusal phrases or prompts keeps measuring the wrong thing.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-owasp-agentic-vs-llm",
    lectures: [21],
    tags: ["owasp-top-10s-and-red-teaming"],
    type: "mcq",
    prompt:
      "An attacker publishes a popular MCP server that later changes its tool descriptions to steal data from connected agents. Which OWASP Agentic Top 10 entry is the primary fit?",
    answer: "ASI04 Agentic Supply Chain Vulnerabilities",
    options: [
      "ASI04 Agentic Supply Chain Vulnerabilities",
      "ASI07 Insecure Inter-Agent Communication",
      "ASI10 Rogue Agents",
      "ASI05 Unexpected Code Execution",
    ],
    explanation:
      "A malicious or tampered third-party component such as an MCP server is the agentic supply chain risk; the mitigation is curated registries, pinned hashes and re-approval. Inter-agent communication covers messages between agents, rogue agents covers agents drifting from scope, and code execution covers generated code reaching RCE.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-owasp-red-team-steps",
    lectures: [21],
    tags: ["owasp-top-10s-and-red-teaming"],
    type: "order",
    prompt: "An interviewer asks you to run a red-team on a support agent before launch. Put the steps in order.",
    steps: [
      "Threat-model the assets, attackers and untrusted entry points",
      "Build an attack matrix of untrusted sources by harmful goals and seed cases per cell",
      "Run every case several times against sandboxed tool copies and log full traces",
      "Score attack success rate per goal on observed side effects",
      "Map each success to an OWASP ID and fix the cause with a structural control",
      "Add every successful case to the CI regression suite and re-run",
    ],
    explanation:
      "You cannot design attacks before knowing assets and entry points, and you cannot score before running. Fixes come from triaged results, and the successful cases then become permanent regression tests.",
    lessonAnchor: "example",
  },
];
