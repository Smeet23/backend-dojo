import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-multi-agent-patterns-monthly-cost",
    lectures: [10],
    tags: ["multi-agent-patterns"],
    type: "number",
    prompt:
      "A plain chat answer to your typical research question uses 2,000 tokens. Using the rule of thumb that multi-agent systems use about 15× the tokens of chat, estimate the monthly token cost of a multi-agent version handling 10,000 queries a day for 30 days at a blended $4 per million tokens. Answer in US dollars, whole number.",
    answer: 36000,
    unit: "USD/month",
    explanation:
      "Tokens per query: 2,000 × 15 = 30,000. Monthly tokens: 30,000 × 10,000 × 30 = 9 × 10⁹. Cost: 9,000 million × $4 per million = $36,000. A single agent at about 4× would be about $9,600, so the multi-agent gain has to be worth roughly $26,000 a month.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-multi-agent-patterns-handoff-vs-tool",
    lectures: [10],
    tags: ["multi-agent-patterns"],
    type: "mcq",
    prompt:
      "A bank chatbot must answer questions that often need both a card specialist and a loans specialist, and compliance requires one agent to apply the same disclosure guardrails to every final answer. Which pattern fits?",
    answer: "A manager agent that calls the card and loan agents as tools and writes the final answer itself",
    options: [
      "A manager agent that calls the card and loan agents as tools and writes the final answer itself",
      "A triage agent that hands off to the card or loans agent, which then answers the user directly",
      "A group chat where the card and loan agents take turns replying to the user",
      "Two independent agents that each answer and the user picks one",
    ],
    explanation:
      "Agents as tools keep one manager in control, so it can combine both specialists' results and enforce guardrails in one place. A handoff gives the turn to a single specialist, which fits pure routing but not combined answers. Group chat and parallel independent answers spread ownership and make the guardrail hard to enforce.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "agents-multi-agent-patterns-conflicting-workers",
    lectures: [10],
    tags: ["multi-agent-patterns"],
    type: "scenario",
    prompt:
      "A coding system splits a feature into 'backend agent' and 'frontend agent', running in parallel. In 40% of runs the parts do not integrate: field names, error formats and pagination styles differ. Each agent's own output passes its unit tests.",
    fields: [
      {
        label: "Cause",
        options: [
          "The subtasks are tightly coupled, and each worker made implicit decisions the other never saw",
          "The worker models are too small to write correct code",
          "The orchestrator's context window overflowed while merging the outputs",
        ],
        answer: "The subtasks are tightly coupled, and each worker made implicit decisions the other never saw",
      },
      {
        label: "Next step",
        options: [
          "Use one agent with shared context, or fix the API contract first and give it to both workers",
          "Add a third critic agent to review both outputs after they finish",
          "Run more workers in parallel so at least one combination fits",
        ],
        answer: "Use one agent with shared context, or fix the API contract first and give it to both workers",
      },
    ],
    explanation:
      "Each part is correct alone, so the problem is decisions made without shared context, the classic multi-agent failure on coupled work. Sharing context, or deciding the interface before splitting, removes the conflict. A critic after the fact and more parallel workers add cost without fixing the missing shared decisions.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-multi-agent-patterns-why-it-wins",
    lectures: [10],
    tags: ["multi-agent-patterns"],
    type: "mcq",
    prompt:
      "Anthropic's multi-agent research system beat a single agent by 90.2% on its internal research eval. Which explanation matches what they reported?",
    answer:
      "Parallel subagents with clean contexts let the system spend far more tokens on breadth-first queries, and token usage explained most of the performance variance",
    options: [
      "Parallel subagents with clean contexts let the system spend far more tokens on breadth-first queries, and token usage explained most of the performance variance",
      "Splitting work across agents makes each answer cheaper, so the system could afford more queries",
      "Subagents shared one large context window, so they never duplicated work",
      "Multi-agent systems are better on every task type, including most coding",
    ],
    explanation:
      "On BrowseComp, token usage alone explained 80% of variance, and multi-agent spends about 15× chat tokens across separate windows. It is more expensive, not cheaper; subagents have separate contexts, which is why duplication needed explicit delegation; and Anthropic says most coding is a poor fit.",
    lessonAnchor: "example",
  },
  {
    id: "agents-multi-agent-patterns-good-fit",
    lectures: [10],
    tags: ["multi-agent-patterns"],
    type: "multiple",
    prompt: "An interviewer asks which tasks justify an orchestrator-worker design over a single agent. Select every good fit.",
    answers: [
      "Comparing pricing and features of 25 competitors from their public websites",
      "A due-diligence report that needs independent searches across filings, news and patents",
      "Researching market size, regulation and competitors for a product launch in 8 countries",
    ],
    options: [
      "Comparing pricing and features of 25 competitors from their public websites",
      "A due-diligence report that needs independent searches across filings, news and patents",
      "Researching market size, regulation and competitors for a product launch in 8 countries",
      "Refactoring a module where every change affects the same three files",
      "Answering a single FAQ question from one help article",
      "A live voice agent that must coordinate turn by turn with another agent",
    ],
    explanation:
      "Good fits are valuable, breadth-first and split into independent parts that can run in parallel. Tightly coupled edits, single-lookup questions and real-time coordination are the cases Anthropic lists as poor fits, because of shared context, low value or coordination overhead.",
    lessonAnchor: "likely-follow-ups",
  },
];
