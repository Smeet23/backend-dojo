import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-trifecta-monthly-hijacks",
    lectures: [18],
    tags: ["prompt-injection-and-lethal-trifecta"],
    type: "number",
    prompt:
      "An inbox agent processes 2,000 external emails a day. Assume 0.1% contain an injection attempt and 10% of attempts succeed in hijacking the agent. How many successful hijacks do you expect in a 30-day month? Whole number.",
    answer: 6,
    unit: "hijacks",
    explanation:
      "2,000 × 0.001 = 2 attempts a day; 2 × 0.10 = 0.2 successes a day; 0.2 × 30 = 6 a month. Small per-message rates become regular incidents at scale, so each success must have nothing consequential to do.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-trifecta-which-leg",
    lectures: [18],
    tags: ["prompt-injection-and-lethal-trifecta"],
    type: "mcq",
    prompt:
      "A research assistant browses the public web and reads the user's private Google Drive to write reports. Product insists it must keep both. Reports are only shown in your app, which renders markdown. Which change most reliably closes the exfiltration path?",
    answer:
      "Remove every outbound channel: no send or fetch-with-parameters tools after reading, and render no images or links to non-allowlisted domains",
    options: [
      "Remove every outbound channel: no send or fetch-with-parameters tools after reading, and render no images or links to non-allowlisted domains",
      "Add an injection classifier that scans each web page before it enters context",
      "Wrap web content in XML tags and tell the model to ignore instructions inside them",
      "Reduce the Google Drive OAuth scope to read-only",
    ],
    explanation:
      "With private data and untrusted content both required, the only leg left to cut is external communication, including the browser fetching model-written image URLs. Classifiers and delimiters are probabilistic, and read-only Drive access still lets the agent read the data it would leak.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-trifecta-public-pr-leak",
    lectures: [18],
    tags: ["prompt-injection-and-lethal-trifecta"],
    type: "scenario",
    prompt:
      "A pull request on your public repo, opened by your coding agent, contains text from a private repo. The agent's trace shows: list_issues on the public repo, then get_file_contents on two private repos, then create_pull_request. The user had asked only to triage public issues. Tool calls were set to always allow.",
    fields: [
      {
        label: "Cause",
        options: [
          "Indirect prompt injection in a public issue, with private repo access and PR creation completing the lethal trifecta",
          "A bug in the GitHub MCP server that ignores repository permissions",
          "The model hallucinated private file contents from training data",
        ],
        answer:
          "Indirect prompt injection in a public issue, with private repo access and PR creation completing the lethal trifecta",
      },
      {
        label: "Best fix",
        options: [
          "Scope the session's token to the one public repo and require approval with raw arguments for writes after reading issues",
          "Add 'never copy private data' to the system prompt",
          "Switch to a larger model with stronger instruction following",
        ],
        answer:
          "Scope the session's token to the one public repo and require approval with raw arguments for writes after reading issues",
      },
    ],
    explanation:
      "The trace shows untrusted content, then private data, then an outbound write: all three legs. Removing private-repo access from the session and gating writes breaks the chain in code; prompts and bigger models only lower odds.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-trifecta-injection-vs-jailbreak",
    lectures: [18],
    tags: ["prompt-injection-and-lethal-trifecta"],
    type: "mcq",
    prompt: "Which statement best separates prompt injection from jailbreaking?",
    answer:
      "Injection hijacks an application by mixing untrusted text with trusted instructions, often against a different user; a jailbreak tries to make the model break its own safety policy",
    options: [
      "Injection hijacks an application by mixing untrusted text with trusted instructions, often against a different user; a jailbreak tries to make the model break its own safety policy",
      "Injection is always indirect, while jailbreaks are always typed by the user",
      "Jailbreaks are the dangerous one for agents; injection only affects chatbots without tools",
      "They are the same attack, and safety training defends against both equally",
    ],
    explanation:
      "Injection targets the application's privileges, and it can be direct or indirect. Jailbreaks target model policy. Safety training helps against jailbreaks but does not stop an agent from following injected instructions that look benign.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "agents-trifecta-email-agent-design",
    lectures: [18],
    tags: ["prompt-injection-and-lethal-trifecta"],
    type: "multiple",
    prompt:
      "An interviewer says: \"Design an email assistant that summarizes inbound mail and can send replies. Keep it safe against indirect injection.\" Select the choices that structurally reduce the risk.",
    answers: [
      "The summarizer has no send tool; replies are drafted separately and the user approves the raw recipient and body",
      "Recipients for sends must be in the user's contacts or the original thread",
      "Strip or proxy images and links in model output so the client never fetches attacker URLs",
      "Mark memory written during sessions that read external mail as tainted",
    ],
    options: [
      "The summarizer has no send tool; replies are drafted separately and the user approves the raw recipient and body",
      "Recipients for sends must be in the user's contacts or the original thread",
      "Strip or proxy images and links in model output so the client never fetches attacker URLs",
      "Mark memory written during sessions that read external mail as tainted",
      "Tell the model in the system prompt that emails may contain attacks",
      "Approve sends with a one-line model-written summary to reduce user fatigue",
    ],
    explanation:
      "Separating reading from sending, allowlisting recipients, closing the image channel and tainting memory are enforced in code. A warning in the prompt is advisory, and a model-written summary can hide the injected recipient.",
    lessonAnchor: "likely-follow-ups",
  },
];
