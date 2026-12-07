/** The 16-week AI engineer study plan: ~10 h/week on the primary course, ~5 h/week on DSA and drills. */

export type PlanLink = { label: string; href: string };
export type PlanBlock = {
  weeks: string;
  primary: string;
  links: PlanLink[];
  dsa: string;
  milestone: string;
  milestoneLinks: PlanLink[];
};

const course = (id: string, label: string): PlanLink => ({ label, href: `/courses/${id}` });

export const PLAN: PlanBlock[] = [
  {
    weeks: "1–2",
    primary: "Finish the remaining backend lessons.",
    links: [course("backend", "Backend")],
    dsa: "Arrays and hashing, two pointers",
    milestone: "Backend done; one API design mock.",
    milestoneLinks: [{ label: "API design round", href: "/mocks" }],
  },
  {
    weeks: "3–5",
    primary: "LLM Fundamentals, then RAG Fundamentals. Use Explain-it on every lesson.",
    links: [course("llm-fundamentals", "LLM Fundamentals"), course("rag-fundamentals", "RAG Fundamentals")],
    dsa: "Sliding window, stack, binary search",
    milestone: "LLM fundamentals screen mock (20 min).",
    milestoneLinks: [{ label: "LLM screen", href: "/mocks" }],
  },
  {
    weeks: "6–7",
    primary: "Shipping LLM Apps, modules 1–2 (the LLM backend and evals). Start the RAG take-home.",
    links: [course("shipping-llm-apps", "Shipping LLM Apps")],
    dsa: "Linked lists, trees; two AI coding drills a week from now on",
    milestone: "Evals round mock.",
    milestoneLinks: [{ label: "Evals round", href: "/mocks" }, { label: "AI coding drills", href: "/drills" }],
  },
  {
    weeks: "8–9",
    primary: "Agents, MCP and Guardrails.",
    links: [course("agents-mcp", "Agents, MCP & Guardrails")],
    dsa: "Trees, heaps",
    milestone: "Agents and MCP mock; build the MCP agent project.",
    milestoneLinks: [{ label: "Agents & MCP round", href: "/mocks" }],
  },
  {
    weeks: "10",
    primary: "Shipping LLM Apps, module 3 (LLMOps), and finish the capstone.",
    links: [course("shipping-llm-apps", "Shipping LLM Apps")],
    dsa: "Graphs",
    milestone: "First full AI loop of mocks. Start applying.",
    milestoneLinks: [{ label: "All rounds", href: "/mocks" }],
  },
  {
    weeks: "11–13",
    primary: "System Design: foundations, patterns, then the must-do problems. One timed guided problem every other day.",
    links: [course("system-design-interviews", "System Design"), { label: "Guided practice", href: "/guided" }],
    dsa: "Graphs, 1-D DP",
    milestone: "Classic system design mocks.",
    milestoneLinks: [{ label: "Classic design round", href: "/mocks" }],
  },
  {
    weeks: "14",
    primary: "System Design: the GenAI design module.",
    links: [course("system-design-interviews", "System Design"), { label: "Guided practice", href: "/guided" }],
    dsa: "DP",
    milestone: "GenAI design mocks.",
    milestoneLinks: [{ label: "RAG / GenAI design round", href: "/mocks" }],
  },
  {
    weeks: "15",
    primary: "DevOps & Cloud. Deploy the capstone to AWS.",
    links: [course("devops-cloud", "DevOps & Cloud")],
    dsa: "Review",
    milestone: "A deployed, linkable project.",
    milestoneLinks: [],
  },
  {
    weeks: "16",
    primary: "Full loops, behavioral stories, the review queue and weak spots.",
    links: [{ label: "Story bank", href: "/stories" }, { label: "Review queue", href: "/review" }],
    dsa: "Timed mixed sets",
    milestone: "Readiness check: every round mock at 70+.",
    milestoneLinks: [{ label: "All rounds", href: "/mocks" }],
  },
];
